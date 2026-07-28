from fastapi import FastAPI
from fastapi.concurrency import asynccontextmanager
from backend.app.routers import task_router
from app.db.database import engine, Base


@asynccontextmanager
async def lifespan(app: FastAPI):
    Base.metadata.create_all(bind=engine)
    yield


app = FastAPI(lifespan=lifespan)


@app.get("/")
def read_root():
    return {"message": "Hello FastAPI"}


app.include_router(task_router.router)
