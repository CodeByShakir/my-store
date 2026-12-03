# Store Project Architecture Rules

These guidelines define the default architecture and engineering standards for **my-store** (e-commerce storefront & store operations platform).

## 1. Backend Standards (FastAPI + SQLModel + PostgreSQL)

- **Layered structure**: Keep `models.py` (SQLModel tables & Pydantic schemas), `crud.py` (database queries), `dependencies.py` (FastAPI `Depends` helpers), and `routers/<resource>.py` (HTTP routes) cleanly separated.
- **Soft Deletes by Default**: Never hard-delete core business records (`categories`, `products`, `orders`, `customers`) that participate in historical transactions. Use a nullable `deleted_at: datetime | None` (`timestamptz`) column and filter `WHERE deleted_at IS NULL` on all standard reads.
- **Schema Changes via Alembic**: Every database table or column change must go through an Alembic migration—never alter production/dev tables manually without a migration script.
- **Static Assets & Images**: Store product/category images on the backend static directory (e.g., `static/images/...`) served via FastAPI `StaticFiles`. Store **relative paths** (e.g., `/static/images/products/sku-001.webp`) in PostgreSQL—never hardcode `http://localhost:8000` in the database.
- **Validation & HTTP Status Codes**:
  - Return `201 Created` on `POST`, `200 OK` on `GET`/`PATCH`, `204 No Content` on `DELETE`.
  - Return `404 Not Found` for missing or soft-deleted resources, and `409 Conflict` for duplicate unique fields or integrity errors.
- **Code Quality**: Backend Python code must pass `ruff check` and `mypy` with zero errors.

## 2. Frontend Standards (HTML + CSS/Tailwind + JavaScript)

- **Centralized API Client**: Keep all `fetch` calls, base URL config, currency formatting, date formatting, and error extraction in a shared `api.js` (or `services/api.js`) module.
- **Centralized State**: Hold active filters, pagination offsets, and cached lists in a single `state` object rather than reading state back out of scattered DOM inputs.
- **XSS Safety**: Always escape dynamic database strings with `escapeHtml()` before interpolating them into `.innerHTML` templates.
- **Graceful Fallbacks**: Always provide an image fallback (`placeholder` image on `onerror`), handle `204 No Content` responses without calling `response.json()`, and display clear user-facing error banners when the API is unreachable or returns validation errors.
- **Performance & UX**: Use `debounce()` on search/filter text inputs, `Map` for O(1) ID-to-name lookups, `Promise.all()` for independent initial fetches, and event delegation (`event.target.closest(...)`) for dynamically rendered lists/tables.

## 3. Git & Safety Hygiene

- Never commit `.env` files, secrets, database credentials, or `.venv/` / `node_modules/`.
- Use Conventional Commits (`feat(api):`, `fix(ui):`, `refactor(ui):`, `chore(db):`, `docs:`).
