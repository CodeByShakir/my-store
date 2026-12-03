---
name: verify-store
description: >-
  Use this skill to lint, type-check, syntax-check, and verify backend and
  frontend changes in the my-store project before finishing a task or committing.
---

# Verify Store Project

Run the relevant checks below after editing backend or frontend files.

## 1. Backend Checks (Python / FastAPI)

Run from the backend directory (where `pyproject.toml` lives):

```powershell
uvx ruff check src
uvx mypy --python-executable .venv\Scripts\python.exe src
```

If tests exist:

```powershell
uv run pytest
```

If database models changed, confirm migrations are up to date:

```powershell
uv run alembic current
```

## 2. Frontend Checks (JavaScript / HTML)

Check every modified `.js` file for syntax errors:

```powershell
Get-ChildItem -Filter "*.js" -Recurse | Where-Object { $_.FullName -notmatch "node_modules" } | ForEach-Object { node --check $_.FullName }
```

Manual spot-checks on modified frontend files:
- Dynamic strings rendered into `.innerHTML` are wrapped in `escapeHtml(...)`.
- Image tags include an `onerror` fallback to the placeholder image.
- `204 No Content` responses are handled without calling `response.json()`.

## 3. Report Results

Summarize which checks ran and passed (or report any errors found) before concluding the turn.
