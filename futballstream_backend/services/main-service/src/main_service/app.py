import os
from contextlib import asynccontextmanager

from fastapi import FastAPI
from sqlmodel import SQLModel
#from app.database import engine

# from fastapi.middleware.cors import CORSMiddleware


# cors_origins = [
#     origin.strip()
#     for origin in os.getenv(
#         "CORS_ORIGINS",
#         "http://localhost:5173,http://localhost:8081",
#     ).split(",")
#     if origin.strip()
# ]

# @asynccontextmanager
# async def lifespan(app: FastAPI):
#     SQLModel.metadata.create_all(engine)
#     yield

app = FastAPI(title="SoccerStream Main Service")


# app = FastAPI(
#     title="Campus Connect API",
#     description="Backend API for Campus Connect",
#     version="1.0.0",
#     lifespan=lifespan,
# )
#
# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=cors_origins,
#     allow_credentials=True,
#     allow_methods=["*"],
#     allow_headers=["*"],
# )
@app.get("/")
def root():
    return {
        "message": "Fuball-Stream backend  is running"
    }

#app.include_router(events_router)

@app.get("/health")
def health():
    return {"status": "ok"}


