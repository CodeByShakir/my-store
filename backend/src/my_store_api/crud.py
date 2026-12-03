from sqlalchemy import text
from sqlmodel import Session


def check_database_connection(session: Session) -> bool:
    """Run a lightweight `SELECT 1` query to confirm PostgreSQL is reachable."""
    result = session.exec(text("SELECT 1")).first()  # type: ignore[call-overload]
    return result is not None
