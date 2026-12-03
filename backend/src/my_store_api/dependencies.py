from typing import Annotated

from fastapi import Depends
from sqlmodel import Session

from .database import get_session

# WHY Annotated alias: Lets every route declare `session: SessionDep` instead
# of repeating `session: Session = Depends(get_session)` across every endpoint.
SessionDep = Annotated[Session, Depends(get_session)]
