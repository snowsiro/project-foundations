#!/usr/bin/env python3
# Before a command or file write: refuse what can't be undone or leaks secrets.
# A refusal goes back to the AI with the reason; a person can still run the command themselves.
import json, re, sys

try:
    d = json.load(sys.stdin)
except Exception:
    sys.exit(0)
tool = d.get("tool_name", "")
ti = d.get("tool_input") or {}

def deny(why):
    print(json.dumps({"hookSpecificOutput": {"hookEventName": "PreToolUse",
        "permissionDecision": "deny", "permissionDecisionReason": why}}))
    sys.exit(0)

SECRET_FILE = re.compile(r"(^|/)(\.env(\..*)?|\.dev\.vars(\..*)?)$")

if tool in ("Write", "Edit"):
    p = ti.get("file_path") or ""
    if SECRET_FILE.search(p) and not p.endswith(".example"):
        deny("Secret files are written by a person, not the AI. Put names in .env.example instead.")
    sys.exit(0)

c = ti.get("command") or ""
rules = [
    (r"\bgit\s+push\b[^;&|]*\s(--force|-f\b|--force-with-lease)", "Force-push rewrites shared history. Not allowed."),
    (r"\bgit\s+push\b[^;&|]*\b(origin\s+)?(main|master)\b(?!-)", "Push a branch and open a pull request; main changes only by merge."),
    (r"\bgit\s+clean\b[^;&|]*\s-[a-zA-Z]*[xX]", "git clean -x deletes ignored files, including secret files."),
    (r"\brm\s+-[a-zA-Z]*r[a-zA-Z]*f?\s+(/|~|\$HOME)(\s|$)", "Deleting a home or root folder is never right."),
    (r"\b(DROP\s+TABLE|TRUNCATE)\b", "Dropping data needs its own plan and approval."),
    (r"(cat|less|head|tail|more)\s+[^;&|]*(\.env|\.dev\.vars)(\s|$)", "Don't print secret files."),
    (r"\bwrangler\s+deploy\b", "Deploy only with `cd server && npm run deploy` (tests, migrations, live check, rollback)."),
    (r"\bwrangler\s+d1\s+execute\b[^;&|]*--remote", "Production migrations run only from `npm run deploy`."),
]
for pat, why in rules:
    if re.search(pat, c, re.IGNORECASE):
        deny(why)
sys.exit(0)
