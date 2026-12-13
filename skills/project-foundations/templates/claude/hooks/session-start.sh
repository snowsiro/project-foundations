#!/bin/bash
# Install dependencies when a cloud session starts, so tests run without a manual step.
# Cloud containers start with an empty node_modules; local checkouts manage their own.
set -euo pipefail
[ "${CLAUDE_CODE_REMOTE:-}" = "true" ] || exit 0
# {{Adjust to the project: one line per package folder.}}
npm install --prefix "$CLAUDE_PROJECT_DIR/{{server}}"
