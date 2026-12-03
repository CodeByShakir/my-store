from datetime import UTC, datetime

from sqlmodel import SQLModel


# WHY utc_now helper: Always stores timezone-aware UTC timestamps (e.g., for
# `created_at` and soft-delete `deleted_at`) so timezones stay consistent.
def utc_now() -> datetime:
    return datetime.now(UTC)


# Define your SQLModel tables and Pydantic request/response schemas below.
# Convention (from .agent/rules/store-architecture.md):
#   - Core business tables (`categories`, `products`, `orders`, `customers`)
#     should include a nullable `deleted_at: datetime | None` column for soft
#     deletes instead of hard deletes.
__all__ = ["SQLModel", "utc_now"]
