from http.client import HTTPException
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.services.task_services import read_tasks, create_task
from app.dependencies import get_db
from app.schemas.tasks_schema import TaskListResponse, TaskCreate, TaskCreateResponse

router = APIRouter(prefix="/tasks", tags=["tasks"])


@router.get("/", response_model=TaskListResponse)
def get_tasks(db: Session = Depends(get_db)):
    tasks = read_tasks(db)
    return {"message": "Successfully retrieved task data", "data": tasks}


@router.post("/", response_model=TaskCreateResponse)
def post_task(task: TaskCreate, db: Session = Depends(get_db)):
    new_task = create_task(task, db)

    return {"message": "Succefully create new task", "data": new_task}
