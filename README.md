# my-store

Full-stack e-commerce store project built with **FastAPI + SQLModel + PostgreSQL + Alembic** on the backend and **HTML + Tailwind CSS + modular JavaScript** on the frontend.

## Project Structure

```text
my-store/
├── AGENTS.md                 # Always-on coding & mentorship guidelines
├── .agent/                   # Workspace rules, skills, and lifecycle hooks
├── compose.yaml              # Local PostgreSQL 16 database container
├── backend/
│   ├── alembic/              # Database migrations
│   ├── src/my_store_api/     # FastAPI application (config, database, models, crud, routers)
│   ├── static/images/        # Product & category images served at /static/...
│   ├── tests/                # Pytest test suite
│   ├── .env.example          # Environment variable template
│   ├── pyproject.toml        # Python dependencies & FastAPI entrypoint
│   └── ruff.toml             # Linter & formatter configuration
└── frontend/
    ├── index.html            # Storefront entry page
    ├── css/styles.css        # Base design tokens & styles
    └── js/
        ├── api.js            # Shared API client, formatters, and escapeHtml()
        └── main.js           # Entry script verifying API connection
```

## Quick Start

### 1. Start PostgreSQL
```powershell
docker compose up -d
```

### 2. Configure & Run Backend
```powershell
cd backend
# Copy .env.example to .env if needed and update DATABASE_URL
uv sync
uv run alembic upgrade head
uv run fastapi dev
```
The API will be available at `http://127.0.0.1:8000` (interactive docs at `http://127.0.0.1:8000/docs`).

### 3. Open Frontend
Serve `frontend/` with any static server (e.g., VS Code Live Server or `python -m http.server 5500 --directory frontend`) and visit `http://127.0.0.1:5500`.

### 4. Verify Code Quality
```powershell
cd backend
uv run ruff check src tests
uv run mypy src
uv run pytest
```
