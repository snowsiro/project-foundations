#!/usr/bin/env node
// Before a command, a file read or a file write: refuse what can't be undone or leaks secrets.
// A refusal goes back to the AI with the reason; a person can still run the command themselves.
// This is a seat belt, not a lock: it catches slips, not someone determined to get around it.
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { isAbsolute, join } from "node:path";
import { homedir } from "node:os";

// ---- Settings (from "My setup" in AGENTS.md) -------------------------------------------------
// false for the "light" level, where work is saved straight to main.
const PROTECT_MAIN = true;
// The project's own forbidden commands: [pattern, what to do instead].
const EXTRA = [
  [/^wrangler deploy\b/, "Deploy only with `cd server && npm run deploy` (tests, migrations, live check, rollback)."],
  [/^wrangler d1 execute\b.*--remote/, "Production migrations run only from `npm run deploy`."],
];
// ----------------------------------------------------------------------------------------------

const deny = (why) => {
  console.log(JSON.stringify({
    hookSpecificOutput: { hookEventName: "PreToolUse", permissionDecision: "deny", permissionDecisionReason: why },
  }));
  process.exit(0);
};

const SECRET = /(^|[\\/=@:])(\.env|\.dev\.vars)(\.[\w.*?-]+|[*?][\w.*?-]*)?$/i;
const SAMPLE = /\.(example|sample|template|dist)$/i;
const isSecret = (s) => SECRET.test(s) && !SAMPLE.test(s);

// Splits a command line into simple commands: [{ words, reads, writes }]. Quotes are respected, so
// text inside a commit message is one word and never mistaken for a command.
function parse(line) {
  const out = [];
  const nested = [];
  let cmd = { words: [], reads: [], writes: [] };
  let word = null;
  let into = "words";
  const endWord = () => { if (word !== null) { cmd[into].push(word); word = null; into = "words"; } };
  const endCmd = () => { endWord(); if (cmd.words.length || cmd.reads.length || cmd.writes.length) out.push(cmd); cmd = { words: [], reads: [], writes: [] }; };
  const subshell = (i) => { // text of $( … ) starting after the "("
    let depth = 1, j = i;
    for (; j < line.length && depth; j++) { if (line[j] === "(") depth++; else if (line[j] === ")") depth--; }
    nested.push(line.slice(i, j - 1));
    return j - 1;
  };
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (c === "\\" && line[i + 1] === "\n") { i++; continue; }
    if (c === "\\" && i + 1 < line.length) {
      // Keep Windows paths readable: only drop the backslash before a character the shell treats specially.
      if (/[\s"'\\$`;&|<>()*]/.test(line[i + 1])) { word = (word ?? "") + line[++i]; } else word = (word ?? "") + c;
      continue;
    }
    if (c === "'") { const e = line.indexOf("'", i + 1); const end = e < 0 ? line.length : e; word = (word ?? "") + line.slice(i + 1, end); i = end; continue; }
    if (c === '"') {
      word ??= "";
      for (i++; i < line.length && line[i] !== '"'; i++) {
        if (line[i] === "\\" && /["\\$`]/.test(line[i + 1] ?? "")) word += line[++i];
        else if (line[i] === "$" && line[i + 1] === "(") i = subshell(i + 2);
        else word += line[i];
      }
      continue;
    }
    if (c === "$" && line[i + 1] === "(") { word ??= ""; i = subshell(i + 2); continue; }
    if (c === "`") { const e = line.indexOf("`", i + 1); if (e > 0) { nested.push(line.slice(i + 1, e)); word ??= ""; i = e; continue; } }
    if (c === "#" && word === null) { while (i < line.length && line[i] !== "\n") i++; endCmd(); continue; }
    if (c === "<" || c === ">") {
      if (word !== null && /^\d$/.test(word)) word = null; else endWord();
      if (c === "<" && line[i + 1] === "<") { while (line[i + 1] === "<" || line[i + 1] === "-") i++; into = "words"; continue; }
      while (line[i + 1] === ">" || line[i + 1] === "|") i++;
      if (line[i + 1] === "&") { i += 2; continue; }
      into = c === "<" ? "reads" : "writes";
      continue;
    }
    if (";&|\n(){}".includes(c) && !(("{}").includes(c) && word !== null)) { endCmd(); continue; }
    if (/\s/.test(c)) { if (word !== null) endWord(); continue; }
    word = (word ?? "") + c;
  }
  endCmd();
  for (const n of nested) out.push(...parse(n));
  return out;
}

const WRAPPERS = new Set(["sudo", "env", "time", "nohup", "command", "exec", "builtin", "xargs", "npx", "bunx", "pnpx", "then", "do", "else", "if", "while", "!"]);
const SHELLS = new Set(["bash", "sh", "zsh", "dash", "powershell", "pwsh", "cmd"]);
const SHOWS_FILES = new Set(["cat", "less", "more", "head", "tail", "bat", "nl", "tac", "grep", "egrep", "fgrep", "rg", "ag", "sed", "awk", "cut",
  "sort", "uniq", "strings", "xxd", "od", "hexdump", "base64", "diff", "jq", "yq", "tee", "cp", "mv", "scp", "rsync", "curl", "wget", "zip", "tar",
  "type", "get-content", "gc", "copy-item", "select-string", "findstr", "code", "open", "vi", "vim", "nano"]);
const DB_CLIENTS = new Set(["psql", "mysql", "mariadb", "sqlite3", "sqlcmd", "wrangler", "supabase", "turso", "duckdb", "bq", "clickhouse-client", "neonctl", "pscale", "prisma"]);
const name = (w) => w.replace(/\\/g, "/").split("/").pop().replace(/\.(exe|cmd|bat)$/i, "").toLowerCase();

function currentBranch(cwd) {
  try { return execFileSync("git", ["branch", "--show-current"], { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim(); } catch { return ""; }
}

// An empty repository has no main to open a pull request against, so its very first push may create it.
function firstPush(remote = "origin", cwd) {
  try { return execFileSync("git", ["ls-remote", "--heads", remote], { cwd, encoding: "utf8", timeout: 6000, stdio: ["ignore", "pipe", "ignore"], env: { ...process.env, GIT_TERMINAL_PROMPT: "0" } }).trim() === ""; } catch { return false; }
}

function checkGit(args, cwd) {
  let i = 0;
  while (i < args.length && args[i].startsWith("-")) {
    if (args[i] === "-C") cwd = isAbsolute(args[i + 1] ?? "") ? args[i + 1] : join(cwd, args[i + 1] ?? ".");
    i += ["-C", "-c", "--git-dir", "--work-tree"].includes(args[i]) ? 2 : 1;
  }
  const sub = args[i];
  const rest = args.slice(i + 1);
  const flags = rest.filter((a) => a.startsWith("-"));
  const plain = rest.filter((a) => !a.startsWith("-"));
  const short = (letter) => flags.some((f) => /^-[a-z]+$/i.test(f) && f.includes(letter));
  if (sub === "push") {
    const refs = plain.slice(1);
    if (short("f") || flags.some((f) => /^--(force|mirror)/.test(f)) || refs.some((r) => r.startsWith("+")))
      deny("Force-push rewrites shared history. Add a new commit instead.");
    if (flags.some((f) => f === "--delete") || short("d") || refs.some((r) => r.startsWith(":")))
      deny("Deleting a branch on the server can't be undone from here. Ask the person to do it.");
    if (PROTECT_MAIN) {
      const isMain = (r) => /^(refs\/heads\/)?(main|master)$/.test(r);
      const targets = refs.map((r) => r.split(":").pop());
      const onMain = isMain(currentBranch(cwd));
      const toMain = targets.some(isMain) || flags.includes("--all") || (onMain && (!refs.length || targets.includes("HEAD")));
      if (toMain && !firstPush(plain[0], cwd))
        deny("Push a branch and open a pull request; main changes only by merge.");
    }
  }
  if (sub === "clean" && (short("x") || short("X"))) deny("git clean -x also deletes ignored files, including secret files.");
  if (sub === "add" && (short("f") || flags.includes("--force")) && (short("A") || flags.includes("--all") || !plain.length || plain.some((p) => /^(\.|\*|.*\/)$/.test(p))))
    deny("git add --force on a whole folder also adds ignored files, including secret files. Name the one file.");
  if (sub === "add" && plain.some(isSecret)) deny("Secret files never go into git. Put the names in .env.example instead.");
  if ((sub === "show" || sub === "diff") && plain.some(isSecret)) deny("Don't print secret files.");
}

function checkRemove(args) {
  if (args.some(isSecret)) deny("Secret files can't be brought back from git. A person deletes them.");
  const recursive = args.some((a) => /^-[a-z]*r/i.test(a) || a === "--recursive");
  if (!recursive) return;
  const home = homedir().replace(/\\/g, "/").replace(/\/+$/, "");
  for (const a of args.filter((x) => !x.startsWith("-"))) {
    let p = a.replace(/\\/g, "/").replace(/^~(?=\/|$)/, home).replace(/^\$\{?HOME\}?/, home).replace(/^\$env:USERPROFILE/i, home);
    p = p.replace(/\/\*+$/, "/").replace(/\/+$/, "");
    if (p === "" || p === home || /^[a-z]:$/i.test(p) || /^\/(home|Users|etc|usr|var|bin|System)$/.test(p))
      deny("Deleting a home or system folder is never right.");
  }
}

// The text of a here-document (<<EOF … EOF) is content, not commands, unless a shell reads it.
function withoutHeredocs(line, cwd, depth) {
  return line.replace(/^(.*?)<<-?\s*(["']?)(\w+)\2([^\n]*)\n([\s\S]*?)\n?[ \t]*\3(?=\s*(?:\n|$|\)))/gm, (_, before, _q, _end, after, body) => {
    if (depth < 3 && /(^|[\s;|&/])(ba|z|da)?sh\b[^|]*$/.test(before)) checkCommand(body, cwd, depth + 1);
    return before + after;
  });
}

function checkCommand(line, cwd, depth = 0) {
  const cmds = parse(withoutHeredocs(line, cwd, depth));
  const names = [];
  for (const { words, reads, writes } of cmds) {
    if (reads.some(isSecret)) deny("Don't read secret files. Their names are in .env.example.");
    if (writes.some(isSecret)) deny("Secret files are written by a person, not the AI. Put names in .env.example instead.");
    let i = 0;
    while (i < words.length && (/^\w+=/.test(words[i]) || WRAPPERS.has(name(words[i])) || (i > 0 && words[i].startsWith("-") && WRAPPERS.has(name(words[i - 1]))))) i++;
    if (i >= words.length) continue;
    const prog = name(words[i]);
    const args = words.slice(i + 1);
    names.push(prog);
    for (const [re, why] of EXTRA) if (re.test([prog, ...args].join(" "))) deny(why);
    if (SHELLS.has(prog) && depth < 3) {
      const c = args.findIndex((a) => /^(-[a-z]*c|-command|\/c)$/i.test(a));
      if (c >= 0) checkCommand(args.slice(c + 1).join(" "), cwd, depth + 1);
    }
    if (prog === "eval" && depth < 3) checkCommand(args.join(" "), cwd, depth + 1);
    if (prog === "git") checkGit(args, cwd);
    if (["rm", "del", "erase", "unlink", "shred", "remove-item"].includes(prog)) checkRemove(args);
    if (SHOWS_FILES.has(prog)) {
      const files = args.filter(isSecret);
      const startsEmpty = prog === "cp" && files.length === 1 && files[0] === args.at(-1) && !existsSync(join(cwd, files[0]));
      if (files.length && !startsEmpty) deny("Don't read, copy or change secret files. Their names are in .env.example; a person fills in the values.");
    }
  }
  if (names.some((n) => DB_CLIENTS.has(n)) && /\b(DROP\s+(TABLE|DATABASE|SCHEMA)|TRUNCATE\s+(TABLE\s+)?\w)/i.test(line))
    deny("Dropping data needs its own plan and the person's approval.");
}

let input;
try { input = JSON.parse(readFileSync(0, "utf8")); } catch { process.exit(0); }
const ti = input.tool_input ?? {};
if (typeof ti.command === "string") checkCommand(ti.command, input.cwd || process.env.CLAUDE_PROJECT_DIR || process.cwd());
else {
  const p = ti.file_path ?? ti.path ?? "";
  if (isSecret(p)) deny(input.tool_name === "Read" || input.tool_name === "Grep"
    ? "Don't read secret files. Their names are in .env.example."
    : "Secret files are written by a person, not the AI. Put names in .env.example instead.");
}
