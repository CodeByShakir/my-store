---
name: add-store-entity
description: >-
  Use this skill when adding a new database entity or API resource (such as
  categories, products, orders, customers, suppliers, or reviews) end-to-end
  across the backend (SQLModel, Alembic, CRUD, FastAPI router) and frontend UI.
---

# Add a New Store Entity (End-to-End)

Follow these steps whenever adding a new core resource to **my-store**.

## 1. Define Models & Schemas (`models.py`)

1. Create `<Entity>Base`, `<Entity>(<Entity>Base, table=True)`, `<Entity>Create`, `<Entity>Update`, and `<Entity>Read`.
2. Add a nullable soft-delete timestamp column on core business tables:
   ```python
   deleted_at: datetime | None = Field(
       default=None, sa_type=DateTime(timezone=True)
   )
   ```
3. Add concise `# WHY ...:` comments above any non-obvious constraints (e.g., `unique=True`, `StringConstraints`, `JSONB`, or `deleted_at`).

## 2. Generate & Apply Alembic Migration

1. Generate the migration:
   ```powershell
   uv run alembic revision --autogenerate -m "add <entity> table"
   ```
2. Inspect the generated file in `alembic/versions/` to verify table/column definitions and indexes.
3. Apply the migration:
   ```powershell
   uv run alembic upgrade head
   ```

## 3. Implement CRUD Functions (`crud.py`)

1. Write small, single-purpose functions: `list_<entities>`, `get_<entity>`, `create_<entity>`, `update_<entity>`, `delete_<entity>`.
2. Always filter active records with `.where(col(<Entity>.deleted_at).is_(None))`.
3. Implement `delete_<entity>` as a **soft delete** (`entity.deleted_at = utc_now()`) rather than `session.delete(...)`.
4. If the table has a `UNIQUE` name/slug column, check for a soft-deleted match in `create_<entity>` and restore it (`deleted_at = None`) instead of crashing with a `409 Conflict`.
5. Use `selectinload(...)` for relationships needed by response schemas to avoid N+1 queries.

## 4. Wire FastAPI Dependencies & Router

1. Add a `get_<entity>_or_404` dependency in `dependencies.py` returning `404 Not Found` if missing or soft-deleted.
2. Create `routers/<entities>.py` with `APIRouter(prefix="/<entities>", tags=["<entities>"])` and register it in `main.py`.
3. Use proper HTTP status codes (`201 Created`, `200 OK`, `204 No Content`, `404 Not Found`, `409 Conflict`).

## 5. Wire Frontend UI (if applicable)

1. Use the shared `api.js` helpers (`fetchJsonFromApi`, `sendJsonToApi`, `escapeHtml`).
2. Separate data fetching, `state` updates, and DOM rendering into distinct functions.
3. Add a clear step-by-step `init()` entry point comment at the bottom of the script.

## 6. Verify & Recap

1. Run the `verify-store` checks (`ruff`, `mypy`, `node --check`).
2. End your response with the **"New Concepts Used"** bullet list per `.agent/rules/code-style-mentorship.md`.
