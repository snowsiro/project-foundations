#!/usr/bin/env node
// Checks the files this skill wrote. Run: node <skill folder>/scripts/check-foundations.mjs <project folder>
// Exit code 1 if anything must be fixed. No dependencies; Node 20 or newer.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const root = process.argv[2] ?? process.cwd();
const problems = [];
const report = (file, line, msg) => problems.push(`${file}${line ? ":" + line : ""}  ${msg}`);
const read = (f) => (existsSync(join(root, f)) ? readFileSync(join(root, f), "utf8").replace(/\r\n/g, "\n") : null);
function walk(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((n) => {
    if (n === ".git" || n === "node_modules") return [];
    const p = join(dir, n);
    return statSync(p).isDirectory() ? walk(p) : [relative(root, p).split("\\").join("/")];
  });
}

const RULE_FOLDERS = [".claude/rules", "docs/rules"];
const MAIN = read("AGENTS.md") === null && read("CLAUDE.md") !== null ? "CLAUDE.md" : "AGENTS.md";
const agents = read(MAIN);
const design = read("DESIGN.md");
const ruleFiles = RULE_FOLDERS.flatMap((d) => walk(join(root, d))).filter((f) => f.endsWith(".md"));
const ours = ["AGENTS.md", "CLAUDE.md", "DESIGN.md", "FACTS.md", "open-items.md", ".env.example", ".github/pull_request_template.md",
  ...ruleFiles, ...walk(join(root, "docs/prd")), ...walk(join(root, ".claude/hooks")), ".claude/settings.json"].filter((f) => read(f) !== null);

// 1. Every placeholder is filled, and no secret value slipped in.
const SECRETS = /sk-[\w-]{20,}|sk_live_\w+|gh[pousr]_\w{30,}|github_pat_\w{30,}|AIza[\w-]{30,}|AKIA[0-9A-Z]{16}|-----BEGIN [A-Z ]*PRIVATE KEY-----/;
for (const f of ours) read(f).split("\n").forEach((text, i) => {
  if (text.includes("{{")) report(f, i + 1, "unfilled placeholder {{…}}: fill it or delete the line");
  if (SECRETS.test(text)) report(f, i + 1, "looks like a secret value: remove it and replace the secret");
});

// 2. AGENTS.md (or a CLAUDE.md that holds the rules itself): the setup is recorded, every rule has its reason, every rule file is listed and exists.
if (agents === null) report("AGENTS.md", 0, "missing");
else {
  const lines = agents.split("\n");
  // "My setup" is a section of "- Name: value" lines; its heading can be in any language.
  const hasSetup = agents.split(/^## /m).slice(1).some((s) => s.split("\n").filter((l) => /^- [^*`\s][^:：]{0,40}[:：]\s*\S/.test(l)).length >= 4);
  if (!hasSetup) report(MAIN, 0, 'no "My setup" section with what the person chose (references/choices.md)');
  if (lines.length > 170) report(MAIN, 0, `${lines.length} lines: move detail into rule files (about 150 is the limit)`);
  // A reason is the italic ending of a rule: *Why: …*. The word before the colon can be in any language.
  const REASON = /\*[^*:：]{1,30}[:：]\s?[^*]{4,}\*\s*$/;
  const bullets = [];
  let bullet = null;
  lines.forEach((text, i) => {
    // Rules start with a bold sentence. "- **Name**: role" is the people list, not a rule.
    if (/^- \*\*/.test(text) && !/^- \*\*[^*]+\*\*\s*(\([^)]*\)\s*)?[:：]/.test(text)) bullets.push((bullet = { line: i + 1, text }));
    else if (bullet && /^\s{2,}\S/.test(text)) bullet.text += " " + text.trim();
    else bullet = null;
  });
  for (const b of bullets) if (!REASON.test(b.text.trim())) report(MAIN, b.line, "rule without a reason at its end: *Why: …*");
  for (const f of ruleFiles) if (!agents.includes(f)) report(MAIN, 0, `doesn't list ${f}`);
  for (const [, f] of agents.matchAll(/`((?:\.claude|docs)\/rules\/[^`*{}<>]+\.md)`/g)) if (read(f) === null) report(MAIN, 0, `lists ${f}, which doesn't exist`);
}
if (RULE_FOLDERS.every((d) => ruleFiles.some((f) => f.startsWith(d)))) report("docs/rules", 0, "rules live in two folders: keep only one");
for (const f of ruleFiles) if (!/^---\n[\s\S]*?^paths:/m.test(read(f))) report(f, 1, "needs `paths:` front matter naming the files it covers");

// 3. Colours: computed, not eyeballed. Reads the token table in DESIGN.md, one hex column per mode.
const lum = (hex) => {
  const h = hex.length === 4 ? [...hex.slice(1)].map((c) => c + c).join("") : hex.slice(1);
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((x) => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const modes = [];
for (const row of (design ?? "").split("\n").filter((l) => l.startsWith("|"))) {
  const cells = row.split("|").slice(1, -1).map((c) => c.trim());
  const token = cells[0]?.match(/`(--[\w-]+)`/)?.[1];
  if (!token) continue;
  let mode = 0;
  for (const c of cells.slice(1)) { const hex = c.match(/^`?(#(?:[0-9a-f]{6}|[0-9a-f]{3}))`?$/i)?.[1]; if (hex) (modes[mode++] ??= {})[token] = hex; else if (mode) break; }
}
modes.forEach((t, i) => {
  const need = (fg, bg, min, what) => {
    if (!fg || !bg) return;
    const r = contrast(fg, bg);
    if (r < min) report("DESIGN.md", 0, `${what}${modes.length > 1 ? ` (colour column ${i + 1})` : ""}: ${r.toFixed(2)}:1, needs ${min}:1`);
  };
  for (const name of ["--text", "--muted", "--primary", "--success", "--warning", "--danger"]) for (const bg of ["--bg", "--surface"]) need(t[name], t[bg], 4.5, `${name} on ${bg}`);
  for (const bg of ["--bg", "--surface"]) need(t["--border-strong"], t[bg], 3, `--border-strong on ${bg}`);
  need(t["--on-primary"] ?? "#ffffff", t["--primary-fill"], 4.5, `${t["--on-primary"] ? "--on-primary" : "white"} on --primary-fill`);
});

// 4. Secret files stay out of git.
if (existsSync(join(root, ".git")) && !/^\/?(\*\*\/)?\.env\b/m.test(read(".gitignore") ?? "")) report(".gitignore", 0, "doesn't ignore .env");

if (problems.length) { console.log(problems.join("\n") + `\n\n${problems.length} problem(s).`); process.exit(1); }
console.log(`Foundations check passed (${ours.length} file(s), ${ruleFiles.length} rule file(s)).`);
