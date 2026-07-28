from sqlalchemy import select
from sqlalchemy.orm import Session
from app.models.task import Task
from app.schemas.tasks_schema import TaskCreate


def read_tasks(db: Session):
    result = db.execute(select(Task))

    return result.scalars().all()


def create_task(task: TaskCreate, db: Session):
    new_task = Task(title=task.title, description=task.description, status=task.status)
    db.add(new_task)
    db.commit()
    db.refresh(new_task)

    return new_task
