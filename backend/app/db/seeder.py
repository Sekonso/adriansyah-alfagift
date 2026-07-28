from app.db.database import SessionLocal
from app.models.task import Task

sample_tasks = [
    Task(
        title="Initialize app",
        description="Lorem ipsum dolor sit amet",
        status="Todo",
    ),
    Task(
        title="Setup database",
        description="Lorem ipsum dolor sit amet",
        status="In Progress",
    ),
    Task(
        title="Setup base functionality",
        description="Lorem ipsum dolor sit amet",
        status="Done",
    ),
]


db = SessionLocal()

try:
    db.add_all(sample_tasks)
    db.commit()
    print("Seed completed")
finally:
    db.close()
