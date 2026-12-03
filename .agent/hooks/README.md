# Lifecycle Hooks (`.agent/hooks/`)

Antigravity loads lifecycle hooks from [hooks.json](../hooks.json). All hook commands run with `.agent/` as their working directory and communicate via JSON on `stdin` / `stdout`.

## Configured Hooks

1. **`session-context` (`SessionStart`, enabled)**
   - Script: [session-context.ps1](./session-context.ps1)
   - Runs once when a new conversation starts and reminds the agent of the project's mentorship rules, soft-delete convention, and available skills.

2. **`safety-guard` (`PreToolUse` on `run_command`, disabled by default)**
   - Script: [safety-guard.ps1](./safety-guard.ps1)
   - Denies destructive commands (`DROP DATABASE`, `DROP TABLE`, `TRUNCATE TABLE`, `git reset --hard`, `git push --force`).
   - To enable it, set `"enabled": true` under `"safety-guard"` in [hooks.json](../hooks.json).
