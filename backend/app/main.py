
import os

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .database import Base, engine
from . import models
from .auth import router as auth_router

app = FastAPI(
    title="DLH VPN API",
    description="DLH VPN Backend Service",
    version="0.1.0"
)

frontend_origin = os.getenv(
    "FRONTEND_ORIGIN",
    "http://localhost:3000"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[frontend_origin],
    allow_credentials=True,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Authorization", "Content-Type"],
)


@app.on_event("startup")
def startup():
    Base.metadata.create_all(bind=engine)


app.include_router(auth_router)


@app.get("/")
def root():
    return {
        "name": "DLH VPN",
        "version": "0.1.0",
        "status": "running"
    }


@app.get("/api/v1/health")
def health():
    return {"status": "healthy"}


@app.get("/api/v1/servers")
def servers():
    return {
        "servers": [],
        "message": "No VPN servers registered"
    }


