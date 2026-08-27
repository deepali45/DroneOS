from fastapi import APIRouter, WebSocket, WebSocketDisconnect
import asyncio

from camera.video_stream import video_stream

router = APIRouter(tags=["Video"])


# ==========================================
# Start Camera
# ==========================================

@router.post("/video/start")
def start_camera():

    ok = video_stream.start(0)

    return {
        "success": ok,
        "running": video_stream.is_running(),
    }


# ==========================================
# Stop Camera
# ==========================================

@router.post("/video/stop")
def stop_camera():

    video_stream.stop()

    return {
        "success": True,
    }


# ==========================================
# Camera Status
# ==========================================

@router.get("/video/status")
def status():

    return {
        "running": video_stream.is_running(),
        "info": video_stream.info(),
    }


# ==========================================
# Live Video WebSocket
# ==========================================

@router.websocket("/video")
async def websocket_video(websocket: WebSocket):

    await websocket.accept()

    print("📷 Video Client Connected")

    if not video_stream.is_running():
        video_stream.start(0)

    try:

        while True:

            frame = video_stream.get_base64_frame()

            if frame is not None:
                await websocket.send_text(frame)

            await asyncio.sleep(1 / 30)

    except WebSocketDisconnect:

        print("📷 Video Client Disconnected")

    except Exception as e:

        print("Video Error:", e)