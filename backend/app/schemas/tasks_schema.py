from typing import Literal
from pydantic import BaseModel, Field


class TaskCreate(BaseModel):
    title: str = Field(max_length=255)
    description: str = ""
    status: Literal["todo", "in_progress"] = "todo"