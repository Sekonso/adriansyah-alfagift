from sqlalchemy import case, func, select
from sqlalchemy.orm import Session
from app.models.task import Task
from app.schemas.tasks_schema import TaskCreate, TaskUpdate


def read_tasks(db: Session):
    result = db.execute(select(Task).order_by(Task.created_at.desc()))

    return result.scalars().all()


def read_tasks_stats(db: Session):
    result = db.execute(
        select(
            func.count(Task.id).label("total"),
            func.sum(case((Task.status == "Todo", 1), else_=0)).label("todo"),
            func.sum(case((Task.status == "In Progress", 1), else_=0)).label(
                "in_progress"
            ),
            func.sum(case((Task.status == "Done", 1), else_=0)).label("done"),
        )
    ).one()

    return {
        "total": result.total,
        "todo": result.todo or 0,
        "in_progress": result.in_progress or 0,
        "done": result.done or 0,
    }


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

    if not task:
        return existing_task

    if task.title is not None:
        existing_task.title = task.title

    if task.description is not None:
        existing_task.description = task.description

    if task.status is not None:
        existing_task.status = task.status

    db.commit()
    db.refresh(existing_task)

    return existing_task


def remove_task(task_id: int, db: Session):
    existing_task = db.get(Task, task_id)

    if existing_task is None:
        return False

    db.delete(existing_task)
    db.commit()

    return True
