#!/usr/bin/env node
// Installs packages when a cloud session starts, so tests run without a manual step.
// Cloud containers start with an empty node_modules; local checkouts manage their own.
// Finds every folder (root and one level down) that has a package.json. Nothing to configure.
import { spawnSync } from "node:child_process";
import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";

if (process.env.CLAUDE_CODE_REMOTE !== "true") process.exit(0);
const root = process.env.CLAUDE_PROJECT_DIR || process.cwd();
const folders = [root, ...readdirSync(root, { withFileTypes: true })
  .filter((d) => d.isDirectory() && !d.name.startsWith(".") && d.name !== "node_modules")
  .map((d) => join(root, d.name))];
for (const dir of folders) {
  if (!existsSync(join(dir, "package.json")) || existsSync(join(dir, "node_modules"))) continue;
  const has = (f) => existsSync(join(dir, f));
  const [cmd, ...args] = has("pnpm-lock.yaml") ? ["pnpm", "install", "--frozen-lockfile"]
    : has("yarn.lock") ? ["yarn", "install"]
    : has("bun.lock") || has("bun.lockb") ? ["bun", "install"]
    : has("package-lock.json") ? ["npm", "ci"] : ["npm", "install"];
  const r = spawnSync(cmd, args, { cwd: dir, encoding: "utf8", shell: process.platform === "win32" });
  if (r.error || r.status) console.log(`Packages in ${dir} were not installed (${cmd} ${args.join(" ")}). Install them before running tests.`);
}
