#!/bin/bash
# After an Edit or Write: check the edited file's syntax in under a second.
# On failure exit 2: the edit stays, and the error goes back to the AI to fix.
# Keep it fast. The full test suite is not run here.
set -uo pipefail
file=$(node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{try{process.stdout.write(JSON.parse(s).tool_input.file_path||"")}catch{}})')
root="$CLAUDE_PROJECT_DIR"
case "$file" in
  "$root"/{{src}}/*.js|"$root"/{{server}}/*.js) ;;   # {{the folders to check}}
  *) exit 0 ;;
esac
[ -f "$file" ] || exit 0
if ! out=$(node --check "$file" 2>&1); then
  echo "Syntax error in ${file#"$root"/}:" >&2
  echo "$out" | head -20 >&2
  exit 2
fi
# {{Optional: map paths to fast tests, e.g. html/js → tests/no-inline-script.test.js}}
exit 0
