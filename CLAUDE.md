# Claude Code Entry Point — WebForge Engine

Read and strictly follow `AGENTS.md` at the root of this repository.

## Execution Order
1. Load `AGENTS.md` and `.opencode/agents/orchestrator.md`.
2. When executing specialist phases, load the matching agent prompt from `.opencode/agents/` and the required skill playbook from `skills/*/SKILL.md`.
3. Never bypass `.webforge/` phase gates or `scripts/verify-site.mjs`.
