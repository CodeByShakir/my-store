# Subagents (`.agent/agents/`)

Specialized subagent definitions for delegating multi-task work in **my-store**.

| Subagent | Access | Responsibility |
| :--- | :--- | :--- |
| [backend-engineer.md](./backend-engineer.md) | Read + Write | FastAPI routers, SQLModel models, CRUD, Alembic migrations, `ruff`/`mypy` |
| [frontend-engineer.md](./frontend-engineer.md) | Read + Write | HTML, Tailwind CSS, modular JS (`api.js`, centralized `state`, `escapeHtml`) |
| [qa-verifier.md](./qa-verifier.md) | Read + Write | `pytest` tests, `ruff`, `mypy`, `node --check`, and end-to-end verification |
| [db-architect.md](./db-architect.md) | Read-only | PostgreSQL schema design, indexes, foreign keys, soft-delete integrity |
| [code-reviewer.md](./code-reviewer.md) | Read-only | Audits changes against mentorship rules, XSS safety, and store architecture |
