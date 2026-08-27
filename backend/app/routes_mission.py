from typing import List

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

from .mission_uploader import MissionUploader
from .mission_controller import MissionController
from .mission_reader import MissionReader

# ===========================================
# Router
# ===========================================

router = APIRouter(
    prefix="/mission",
    tags=["Mission"],
)

uploader = MissionUploader()
controller = MissionController()
reader = MissionReader()

# ===========================================
# Request Models
# ===========================================

class Waypoint(BaseModel):
    lat: float
    lng: float
    altitude: float = 30


class MissionRequest(BaseModel):
    waypoints: List[Waypoint]


class TakeoffRequest(BaseModel):
    altitude: float = 20


# ===========================================
# Download Mission From Drone
# ===========================================

@router.get("/")
def get_mission():
    return reader.download()


# ===========================================
# Upload Mission
# ===========================================

@router.post("/upload")
def upload(request: MissionRequest):

    waypoints = [wp.dict() for wp in request.waypoints]

    success, message = uploader.upload(waypoints)

    if not success:
        raise HTTPException(
            status_code=400,
            detail=message
        )

    return {
        "success": True,
        "message": message,
    }


# ===========================================
# ARM
# ===========================================

@router.post("/arm")
def arm():

    controller.arm()

    return {
        "success": True,
        "message": "Vehicle Armed",
    }


# ===========================================
# DISARM
# ===========================================

@router.post("/disarm")
def disarm():

    controller.disarm()

    return {
        "success": True,
        "message": "Vehicle Disarmed",
    }


# ===========================================
# TAKEOFF
# ===========================================

@router.post("/takeoff")
def takeoff(request: TakeoffRequest):

    controller.takeoff(request.altitude)

    return {
        "success": True,
        "message": f"Taking off to {request.altitude} meters",
    }


# ===========================================
# START MISSION
# ===========================================

@router.post("/start")
def start():

    controller.start_mission()

    return {
        "success": True,
        "message": "Mission Started",
    }


# ===========================================
# PAUSE MISSION
# ===========================================

@router.post("/pause")
def pause():

    controller.pause_mission()

    return {
        "success": True,
        "message": "Mission Paused",
    }


# ===========================================
# RESUME MISSION
# ===========================================

@router.post("/resume")
def resume():

    controller.resume_mission()

    return {
        "success": True,
        "message": "Mission Resumed",
    }


# ===========================================
# RTL
# ===========================================

@router.post("/rtl")
def rtl():

    controller.return_to_launch()

    return {
        "success": True,
        "message": "Return To Launch",
    }


# ===========================================
# LAND
# ===========================================

@router.post("/land")
def land():

    controller.land()

    return {
        "success": True,
        "message": "Landing...",
    }


# ===========================================
# CLEAR MISSION
# ===========================================

@router.post("/clear")
def clear():

    controller.clear_mission()

    return {
        "success": True,
        "message": "Mission Cleared",
    }