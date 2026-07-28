from sqlalchemy import (
    Column,
    Integer,
    String,
    Enum,
    DateTime,
    func,
)
from app.db.database import Base


class Task(Base):
    __tablename__ = "task"

    id = Column(
        Integer,
        primary_key=True,
        autoincrement=True,
    )

    title = Column(
        String(255),
        nullable=False,
    )

    description = Column(
        String,
        nullable=False,
        default="",
    )

    status = Column(
        Enum("todo", "in_progress", "done", name="task_status"),
        nullable=False,
        default="todo",
    )

    created_at = Column(
        DateTime,
        nullable=False,
        server_default=func.now(),
    )

    updated_at = Column(
        DateTime,
        nullable=False,
        server_default=func.now(),
        onupdate=func.now(),
    )
