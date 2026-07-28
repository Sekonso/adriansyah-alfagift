# app/error_handlers.py
from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse


def register_exception_handlers(app: FastAPI):
    @app.exception_handler(Exception)
    async def generic_exception_handler(request: Request, exc: Exception):
        print(f"Unhandled error: {exc}")
        return JSONResponse(
            status_code=500,
            content={"message": "Internal server error"},
        )

    @app.exception_handler(RequestValidationError)
    async def validation_exception_handler(
        request: Request, exc: RequestValidationError
    ):
        errors = []
        for err in exc.errors():
            err = err.copy()
            err.pop("ctx", None)
            errors.append(err)

        return JSONResponse(
            status_code=422,
            content={
                "message": "Validation failed",
                "detail": errors,
            },
        )
