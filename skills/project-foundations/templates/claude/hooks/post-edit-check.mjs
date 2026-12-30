#!/usr/bin/env node
// After an edit: check the edited file's syntax in about a second. Nothing to configure.
// On failure exit 2: the edit stays, and the error goes back to the AI to fix.
// Checks only what the project can already check; anything else passes. The full tests run elsewhere.
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { existsSync, readFileSync } from "node:fs";
import { basename, extname, join, relative } from "node:path";

let file = "";
try { file = JSON.parse(readFileSync(0, "utf8")).tool_input?.file_path ?? ""; } catch { process.exit(0); }
if (!file || !existsSync(file) || /[\\/](node_modules|dist|build|vendor)[\\/]/.test(file)) process.exit(0);

const root = process.env.CLAUDE_PROJECT_DIR || process.cwd();
const fail = (msg) => {
  console.error(`Syntax error in ${relative(root, file)}:\n${msg.split("\n").slice(0, 20).join("\n")}`);
  process.exit(2);
};
const run = (cmd, args) => {
  const r = spawnSync(cmd, args, { encoding: "utf8", timeout: 20000 });
  if (!r.error && r.status) fail(r.stderr || r.stdout);
};
// The project's own TypeScript or esbuild, looked up from the edited file. null if it has neither.
function transformer() {
  const req = createRequire(file);
  try {
    const ts = req("typescript");
    if (typeof ts.transpileModule === "function") return (code) => {
      const { diagnostics } = ts.transpileModule(code, { fileName: file, reportDiagnostics: true, compilerOptions: { jsx: ts.JsxEmit.Preserve, allowJs: true, target: ts.ScriptTarget.ESNext } });
      const d = diagnostics?.find((x) => x.category === ts.DiagnosticCategory.Error);
      if (d) fail(`line ${code.slice(0, d.start).split("\n").length}: ${ts.flattenDiagnosticMessageText(d.messageText, "\n")}`);
    };
  } catch { /* not installed */ }
  try {
    const esbuild = req("esbuild");
    return (code) => { try { esbuild.transformSync(code, { loader: /\.[cm]?ts$/.test(file) ? "ts" : "tsx" }); } catch (e) { fail(e.message); } };
  } catch { return null; }
}

const ext = extname(file).toLowerCase();
if ([".ts", ".tsx", ".mts", ".cts", ".jsx"].includes(ext)) transformer()?.(readFileSync(file, "utf8"));
else if ([".js", ".mjs", ".cjs"].includes(ext)) {
  const code = readFileSync(file, "utf8");
  // A .js file with JSX in it isn't plain JavaScript: use the project's transformer, or skip it.
  if (/<\/[A-Za-z][\w.]*>|\/>|<>/.test(code) && /from\s+["'](react|preact|solid-js)|require\(["']react/.test(code)) transformer()?.(code);
  else run(process.execPath, ["--check", file]);
} else if (ext === ".json" && !/^(tsconfig|jsconfig).*\.json$|^(settings|launch|tasks|extensions)\.json$/.test(basename(file))) {
  try { JSON.parse(readFileSync(file, "utf8")); } catch (e) { fail(e.message); }
} else if (ext === ".py") run(existsSync(join(root, ".venv/bin/python")) ? join(root, ".venv/bin/python") : "python3", ["-c", "import ast,sys; ast.parse(open(sys.argv[1],encoding='utf-8').read(), sys.argv[1])", file]);
