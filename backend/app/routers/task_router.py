from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.services.user_services import read_tasks
from app.dependencies import get_db

router = APIRouter(prefix="/tasks", tags=["tasks"])

@router.get("/")
def get_tasks(db: Session = Depends(get_db)):
    return {
        "Message": "Successfully retrieved task data",
        "data": read_tasks(db),
    }
