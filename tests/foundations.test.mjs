// The check script against the examples (must pass) and broken copies (must fail), and the skill's own files.
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { appendFileSync, cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const repo = fileURLToPath(new URL("..", import.meta.url));
const skill = join(repo, "skills/project-foundations");
const examples = join(repo, "examples");
const check = (dir) => { const r = spawnSync("node", [join(skill, "scripts/check-foundations.mjs"), dir], { encoding: "utf8" }); return { ok: r.status === 0, out: r.stdout + r.stderr }; };
function broken(example, change) {
  const dir = mkdtempSync(join(tmpdir(), "pf-"));
  cpSync(join(examples, example), dir, { recursive: true });
  change(dir);
  return check(dir);
}
const edit = (f, from, to) => (d) => { const s = readFileSync(join(d, f), "utf8").replace(/\r\n/g, "\n"); assert.ok(s.includes(from), from); writeFileSync(join(d, f), s.replace(from, to)); };

for (const e of readdirSync(examples)) test(`example ${e} passes`, () => { const r = check(join(examples, e)); assert.ok(r.ok, r.out); });

for (const [what, example, change, expected] of [
  ["a rule without a reason", "yoga-studio", edit("AGENTS.md", "## Not decided yet", "- **Always be nice.**\n\n## Not decided yet"), /without a reason/],
  ["a listed rule file that is missing", "yoga-studio", (d) => rmSync(join(d, ".claude/rules/server.md")), /server\.md, which doesn't exist/],
  ["a rule file nobody lists", "book-club", (d) => writeFileSync(join(d, "docs/rules/extra.md"), "---\npaths:\n  - x\n---\n"), /doesn't list docs\/rules\/extra\.md/],
  ["rules in two folders", "yoga-studio", (d) => { mkdirSync(join(d, "docs/rules"), { recursive: true }); writeFileSync(join(d, "docs/rules/a.md"), "x"); }, /two folders/],
  ["a leftover placeholder", "recipe-box", (d) => appendFileSync(join(d, "open-items.md"), "\n- {{question}}\n"), /placeholder/],
  ["a secret value", "recipe-box", (d) => appendFileSync(join(d, "open-items.md"), "\nsk-abcdefghijklmnopqrstuvwxyz\n"), /secret/],
  ["an unreadable colour", "book-club", edit("DESIGN.md", "| `--primary` | `#15803d`", "| `--primary` | `#16a34a`"), /--primary on --bg: 3\.16:1/],
  ["a missing setup section", "recipe-box", edit("AGENTS.md", "## My setup", "Setup"), /My setup/],
  ["an input outline nobody can see", "yoga-studio", edit("DESIGN.md", "`#8a847e`", "`#d6d3d1`"), /--border-strong on --bg/],
]) test(`caught: ${what}`, () => { const r = broken(example, change); assert.equal(r.ok, false); assert.match(r.out, expected); });

test("a project that keeps its rules in CLAUDE.md passes, and so do an unnamed owner and dark text on a bright brand", () => {
  const r = broken("recipe-box", (d) => {
    const main = readFileSync(join(d, "AGENTS.md"), "utf8");
    writeFileSync(join(d, "CLAUDE.md"), main + "\n## People\n- **Owner** (name still to add): approves.\n");
    rmSync(join(d, "AGENTS.md"));
    edit("DESIGN.md", "| `--primary-fill` | `#9a3412`", "| `--on-primary` | `#1a1a1a` | text on it | |\n| `--primary-fill` | `#ffc53d`")(d);
  });
  assert.ok(r.ok, r.out);
});
test("SKILL.md front matter fits the Agent Skills limits, and every file it names exists", () => {
  const md = readFileSync(join(skill, "SKILL.md"), "utf8").replace(/\r\n/g, "\n");
  const field = (n) => md.match(new RegExp(`^${n}: (.*)$`, "m"))[1];
  assert.equal(field("name"), "project-foundations");
  assert.ok(field("description").length <= 1024, `${field("description").length}`);
  assert.ok(field("compatibility").length <= 500);
  for (const [, f] of md.matchAll(/`((?:references|scripts)\/[\w/.-]+)`/g)) assert.ok(existsSync(join(skill, f)), f);
});
test("the yoga example carries the current hooks", () => {
  for (const f of ["session-start.mjs", "post-edit-check.mjs"]) assert.equal(
    readFileSync(join(examples, "yoga-studio/.claude/hooks", f), "utf8"), readFileSync(join(skill, "templates/claude/hooks", f), "utf8"));
  const body = (f) => readFileSync(f, "utf8").replace(/const EXTRA = \[[\s\S]*?\n\];/, "");
  assert.equal(body(join(examples, "yoga-studio/.claude/hooks/guard.mjs")), body(join(skill, "templates/claude/hooks/guard.mjs")));
});
