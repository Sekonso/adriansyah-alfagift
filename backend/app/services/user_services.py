from sqlalchemy import select
from sqlalchemy.orm import Session
from app.models.task import Task


def read_tasks(db: Session):
    result = db.execute(select(Task))

    return result.scalars().all()


# def create_task(db: Session, task_data: dict):
#     new_task = Task(
#         title=task_data["title"],
#         description=task_data.get("description", ""),
#         status=task_data.get("status", "todo"),
#     )

#     db.add(new_task)
#     db.commit()
#     db.refresh(new_task)

#     return new_task
