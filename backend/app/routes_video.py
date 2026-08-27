from fastapi import APIRouter

from backend.vision.vision_manager import vision
from backend.camera.camera_manager import camera

router = APIRouter(
    prefix="/vision",
    tags=["Vision"],
)


@router.post("/connect")
def connect_camera():

    ok = vision.connect()

    return {
        "success": ok,
        "status": vision.status(),
    }


@router.post("/disconnect")
def disconnect_camera():

    camera.release()

    return {
        "success": True,
        "status": vision.status(),
    }


@router.get("/status")
def status():

    return vision.status()