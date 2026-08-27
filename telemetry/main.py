from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .routes import router
from app.routes_mission import router as mission_router

app = FastAPI(
    title="DroneOS API",
    version="1.0.0"
)

# ===============================
# CORS
# ===============================

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ===============================
# Routes
# ===============================

app.include_router(router)
app.include_router(mission_router)

# ===============================
# Root Endpoint
# ===============================

@app.get("/")
def root():
    return {
        "name": "DroneOS API",
        "status": "Running"
    }


# ===============================
# Health Check
# ===============================

@app.get("/health")
def health():
    return {
        "status": "OK"
    }