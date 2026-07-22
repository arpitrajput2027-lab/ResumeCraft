import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import create_db_and_tables

from routers import upload, profile, export

app = FastAPI(title="ProjectX - Editorial Resume Builder MVP")

# Configure CORS for local development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
def on_startup():
    create_db_and_tables()
    # Create local uploads directory
    os.makedirs("uploads", exist_ok=True)
    os.makedirs("exports", exist_ok=True)

# Include routers
app.include_router(upload.router, prefix="/api/upload", tags=["upload"])
app.include_router(profile.router, prefix="/api/profile", tags=["profile"])
app.include_router(export.router, prefix="/api/export", tags=["export"])

@app.get("/")
def read_root():
    return {"status": "ok", "message": "ProjectX Backend is running"}
