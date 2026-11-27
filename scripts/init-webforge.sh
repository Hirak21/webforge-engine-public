#!/usr/bin/env bash
set -euo pipefail

# WebForge Engine — Project Initializer
# Usage: bash /path/to/webforge/scripts/init-webforge.sh [target_project_dir]

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
WEBFORGE_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
TARGET_DIR="${1:-.}"

mkdir -p "$TARGET_DIR"
TARGET_ABS="$(cd "$TARGET_DIR" && pwd)"

if [[ "$TARGET_ABS" == "$WEBFORGE_ROOT" ]]; then
  echo "Target directory is the WebForge repository itself. Scaffolding .webforge/ workspace only."
  mkdir -p "$TARGET_ABS/.webforge/screenshots"
  cp -n "$WEBFORGE_ROOT/templates/01-brief.template.md" "$TARGET_ABS/.webforge/01-brief.md" || true
  cp -n "$WEBFORGE_ROOT/templates/02-architecture.template.md" "$TARGET_ABS/.webforge/02-architecture.md" || true
  cp -n "$WEBFORGE_ROOT/templates/03-design-contract.template.md" "$TARGET_ABS/.webforge/03-design-contract.md" || true
  echo "Done. Workspace ready in $TARGET_ABS/.webforge/"
  exit 0
fi

echo "Installing WebForge Engine into: $TARGET_ABS"

mkdir -p "$TARGET_ABS/.opencode/agents"
mkdir -p "$TARGET_ABS/skills"
mkdir -p "$TARGET_ABS/scripts"
mkdir -p "$TARGET_ABS/templates"
mkdir -p "$TARGET_ABS/.webforge/screenshots"

cp "$WEBFORGE_ROOT/AGENTS.md" "$TARGET_ABS/AGENTS.md"
cp "$WEBFORGE_ROOT/CLAUDE.md" "$TARGET_ABS/CLAUDE.md"
cp "$WEBFORGE_ROOT/opencode.json" "$TARGET_ABS/opencode.json"
cp -R "$WEBFORGE_ROOT/.opencode/agents/." "$TARGET_ABS/.opencode/agents/"
cp -R "$WEBFORGE_ROOT/skills/." "$TARGET_ABS/skills/"
cp -R "$WEBFORGE_ROOT/templates/." "$TARGET_ABS/templates/"
cp "$WEBFORGE_ROOT/scripts/verify-site.mjs" "$TARGET_ABS/scripts/verify-site.mjs"

# Scaffold initial .webforge state files without overwriting existing work
cp -n "$WEBFORGE_ROOT/templates/01-brief.template.md" "$TARGET_ABS/.webforge/01-brief.md" || true
cp -n "$WEBFORGE_ROOT/templates/02-architecture.template.md" "$TARGET_ABS/.webforge/02-architecture.md" || true
cp -n "$WEBFORGE_ROOT/templates/03-design-contract.template.md" "$TARGET_ABS/.webforge/03-design-contract.md" || true

echo ""
echo "WebForge Engine installed successfully!"
echo "Next steps:"
echo "  1. Fill in .webforge/01-brief.md (or copy a starter from examples/)"
echo "  2. Ensure Playwright is installed: npm i -D playwright && npx playwright install chromium"
echo "  3. Launch OpenCode / Claude Code / Codex and instruct @orchestrator to run the pipeline."
