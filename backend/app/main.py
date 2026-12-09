
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from datetime import datetime, timezone

app = FastAPI(
    title="DLH VPN API",
    description="DLH VPN Backend Service",
    version="0.1.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000"
    ],
    allow_credentials=True,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type", "Authorization"],
)


@app.get("/")
async def root():
    return {
        "name": "DLH VPN",
        "version": "0.1.0",
        "status": "running"
    }


@app.get("/api/v1/health")
async def health():
    return {
        "status": "healthy",
        "service": "DLH VPN API",
        "timestamp": datetime.now(
            timezone.utc
        ).isoformat()
    }


@app.get("/api/v1/servers")
async def get_servers():
    return {
        "servers": [],
        "message": "No VPN servers registered"
    }
