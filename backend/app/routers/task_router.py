from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.services.task_services import read_tasks, create_task, update_task
from app.dependencies import get_db
from app.schemas.tasks_schema import (
    TaskResponse,
    TaskCreate,
    TaskUpdate,
)

router = APIRouter(prefix="/tasks", tags=["tasks"])


@router.get("/", response_model=list[TaskResponse])
def get_tasks(db: Session = Depends(get_db)):
    tasks = read_tasks(db)
    return tasks


@router.post("/", response_model=TaskResponse)
def post_task(task: TaskCreate, db: Session = Depends(get_db)):
    new_task = create_task(task, db)

    return new_task


@router.put("/{task_id}")
def put_task(task_id: int, task: TaskUpdate, db: Session = Depends(get_db)):
    updated_task = update_task(task_id, task, db)

    if not updated_task:
        raise HTTPException(status_code=404, detail="Task not found")

    return updated_task
