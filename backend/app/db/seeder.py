from app.db.database import SessionLocal
from app.models.task import Task

sample_tasks = [
    Task(
        title="Initialize app",
        description="Lorem ipsum dolor sit amet",
        status="todo",
    ),
    Task(
        title="Setup database",
        description="Lorem ipsum dolor sit amet",
        status="in_progress",
    ),
    Task(
        title="Setup base functionality",
        description="Lorem ipsum dolor sit amet",
        status="todo",
    ),
]


db = SessionLocal()

try:
    db.add_all(sample_tasks)
    db.commit()
    print("Seed completed")
finally:
    db.close()
