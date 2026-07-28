from typing import Annotated

from fastapi import APIRouter, Body, status, Depends, HTTPException
from sqlalchemy.orm import Session
from app.services.task_services import (
    read_tasks,
    create_task,
    update_task,
    remove_task,
    read_tasks_stats,
)
from app.dependencies import get_db
from app.schemas.tasks_schema import (
    TaskResponse,
    TasksStatsResponse,
    TaskCreate,
    TaskUpdate,
)

router = APIRouter(prefix="/tasks", tags=["tasks"])


@router.get("/", response_model=list[TaskResponse])
def get_tasks(db: Session = Depends(get_db)):
    tasks = read_tasks(db)
    return tasks


@router.post(
    "/",
    status_code=status.HTTP_201_CREATED,
    response_model=TaskResponse,
)
def post_task(task: TaskCreate, db: Session = Depends(get_db)):
    new_task = create_task(task, db)

    return new_task


@router.put("/{task_id}", response_model=TaskResponse)
def put_task(
    task_id: int,
    task: Annotated[TaskUpdate | None, Body()] = None,
    db: Session = Depends(get_db),
):
    updated_task = update_task(task_id, task, db)

    if not updated_task:
        raise HTTPException(status_code=404, detail="Task not found")

    return updated_task


@router.delete("/{task_id}")
def delete_task(task_id: int, db: Session = Depends(get_db)):
    is_removed = remove_task(task_id, db)

    if not is_removed:
        raise HTTPException(status_code=404, detail="Task not found")

    return {"message": "Task deleted successfully"}


@router.get("/stats", response_model=TasksStatsResponse)
def get_tasks(db: Session = Depends(get_db)):
    tasks_stats = read_tasks_stats(db)
    return tasks_stats
