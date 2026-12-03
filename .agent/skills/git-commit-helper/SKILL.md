---
name: git-commit-helper
description: >-
  Use this skill when the user asks for a git commit message or wants to
  summarize staged/unstaged changes into a Conventional Commit message.
---

# Git Commit Message Helper

Generate concise, accurate Conventional Commit messages based on actual repository changes.

## Steps

1. Inspect the working tree and diff:
   ```powershell
   git status -s
   git diff --stat
   ```
2. Choose the right type and scope:
   - `feat(api):` / `feat(ui):` — new user-facing or API capability
   - `fix(api):` / `fix(ui):` — bug fix
   - `refactor(api):` / `refactor(ui):` — restructuring without behavior change
   - `chore(db):` / `chore(agent):` — migrations, tooling, `.agent/` config
   - `docs:` — documentation or architecture guides
3. Provide:
   - **Short**: One-line subject under 72 characters (imperative mood, no trailing period).
   - **Detailed** (optional, if multiple files changed): Short subject plus 2–4 concise bullet points describing *what* changed and *why*.
4. If the user asks for "commit message only", output only the single-line message in a fenced `text` block.
