# my-store — Agent Guidelines (`AGENTS.md`)

Welcome to **my-store** (FDE Capstone store project). Follow these core rules on every task in this workspace.

## Core Mentorship & Code Style Rules

1. **Readability Over Cleverness**: Write clear, explicit, self-documenting code. Avoid dense one-liners, nested ternaries, or unnecessary abstractions. Use descriptive names and keep data fetching, state updates, and UI rendering in separate single-purpose functions.
2. **Comment the "Why", Not Just the "What"**: Add concise inline comments above non-obvious patterns (event delegation, debouncing, `Map`/`Set`, `??`, `Promise.all`, soft deletes, `selectinload`). Place the entry point (`init()` or main export) clearly with a step-by-step overview comment.
3. **Built-In Learning Recap**: Whenever writing or modifying code using intermediate or advanced JS/TS/React/Python patterns, end your response with a brief **"New Concepts Used"** bullet list covering (1) **What it is** and (2) **Why it was used here**.

## Store Architecture Defaults

- **Backend**: FastAPI + SQLModel + PostgreSQL + Alembic (`uv`, `ruff`, `mypy`). Use soft deletes (`deleted_at timestamptz NULL`) on core business tables (`categories`, `products`, `orders`, `customers`) and store relative image URLs (`/static/images/...`) served via `StaticFiles`.
- **Frontend**: Clean HTML + CSS/Tailwind + modular JS with a shared `api.js`, centralized `state`, `escapeHtml()` for XSS safety, image `onerror` placeholder fallbacks, and graceful `204 No Content` / API error handling.

## Workspace Customizations (`.agent/`)

- **Rules**:
  - `.agent/rules/code-style-mentorship.md`
  - `.agent/rules/store-architecture.md`
- **Skills**:
  - `.agent/skills/add-store-entity/SKILL.md`
  - `.agent/skills/verify-store/SKILL.md`
  - `.agent/skills/git-commit-helper/SKILL.md`
- **Hooks**:
  - `.agent/hooks.json` and `.agent/hooks/` (`session-context.ps1`, `safety-guard.ps1`)
- **Subagents**:
  - `.agent/agents/` (`backend-engineer.md`, `frontend-engineer.md`, `qa-verifier.md`, `db-architect.md`, `code-reviewer.md`)
