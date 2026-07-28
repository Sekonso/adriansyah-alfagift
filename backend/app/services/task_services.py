from sqlalchemy import select
from sqlalchemy.orm import Session
from app.models.task import Task
from app.schemas.tasks_schema import TaskCreate, TaskUpdate


def read_tasks(db: Session):
    result = db.execute(select(Task))

    return result.scalars().all()


def create_task(task: TaskCreate, db: Session):
    new_task = Task(title=task.title, description=task.description, status=task.status)
    db.add(new_task)
    db.commit()
    db.refresh(new_task)

    return new_task


def update_task(task_id: int, task: TaskUpdate, db: Session):
    existing_task = db.get(Task, task_id)

    if not existing_task:
        return None


def update_task(task_id: int, task: TaskUpdate, db: Session):
    existing_task = db.get(Task, task_id)

    if not existing_task:
        return None

    if task.title is not None:
        existing_task.title = task.title

    if task.description is not None:
        existing_task.description = task.description

    if task.status is not None:
        existing_task.status = task.status

    db.commit()
    db.refresh(existing_task)

    return existing_task
