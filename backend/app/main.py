from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
import asyncio

from .routes import router
from .routes_mission import router as mission_router
from .routes_video import router as vision_router

from .telemetry_service import get_live_data
from .websocket_manager import manager

from backend.camera.vision_manager import vision
from backend.camera.frame_stream import get_frame


app = FastAPI(
    title="DroneOS API",
    version="2.1.0",
    description="DroneOS Backend powered by PyMAVLink + Vision Engine",
)

# =====================================================
# CORS
# =====================================================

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

# =====================================================
# ROUTERS
# =====================================================

app.include_router(router)
app.include_router(mission_router)
app.include_router(vision_router)

# =====================================================
# ROOT
# =====================================================

@app.get("/", tags=["System"])
def root():
    return {
        "name": "DroneOS API",
        "version": "2.1.0",
        "status": "Running",
        "telemetry_ws": "ws://127.0.0.1:8000/ws",
        "vision_ws": "ws://127.0.0.1:8000/video",
        "vision_api": "/vision/status",
    }

# =====================================================
# HEALTH
# =====================================================

@app.get("/health", tags=["System"])
def health():
    return {
        "status": "OK"
    }

# =====================================================
# TELEMETRY WEBSOCKET
# =====================================================

@app.websocket("/ws")
async def telemetry_socket(websocket: WebSocket):

    await manager.connect(websocket)

    print("✅ Telemetry Client Connected")

    try:

        while True:

            telemetry = get_live_data()

            await websocket.send_json(telemetry)

            await asyncio.sleep(0.05)

    except WebSocketDisconnect:

        print("❌ Telemetry Client Disconnected")

    except Exception as e:

        print("Telemetry WebSocket Error:", e)

    finally:

        manager.disconnect(websocket)

        print("Telemetry Client Removed")


# =====================================================
# VISION WEBSOCKET
# =====================================================

@app.websocket("/video")
async def video_socket(websocket: WebSocket):

    await websocket.accept()

    print("📷 Vision Client Connected")

    # Initial camera search
    vision.connect()

    try:

        while True:

            # --------------------------------------------------
            # No camera connected
            # --------------------------------------------------

            if not vision.connected():

                await websocket.send_json({
                    "type": "status",
                    "connected": False,
                    "source": vision.source.value,
                    "message": "Waiting for Drone Camera..."
                })

                # Retry every 5 seconds
                await asyncio.sleep(5)

                vision.connect()

                continue

            # --------------------------------------------------
            # Read processed frame
            # --------------------------------------------------

            frame = get_frame()

            if frame is None:

                print("Camera disconnected.")

                vision.release()

                continue

            await websocket.send_text(frame)

            await asyncio.sleep(1 / 30)

    except WebSocketDisconnect:

        print("📷 Vision Client Disconnected")

    except Exception as e:

        print("Vision WebSocket Error:", e)

    finally:

        vision.release()

        print("📷 Vision Client Removed")