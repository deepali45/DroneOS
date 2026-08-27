from fastapi import APIRouter
from .telemetry_service import get_live_data

router = APIRouter()


@router.get("/telemetry")
def telemetry():
    return get_live_data()


@router.get("/status")
def status():

    data = get_live_data()

    return {
        "connected": data.get("connected", False),
        "mode": data.get("mode", "UNKNOWN"),
        "armed": data.get("armed", False),
        "battery": data.get("battery_remaining", 0),
        "battery_voltage": data.get("battery_voltage", 0),
        "gps": data.get("satellites", 0),
    }


@router.get("/mission")
def mission():

    data = get_live_data()

    return {
        "current_waypoint": data.get("current_waypoint", 0),
        "mission_progress": data.get("mission_progress", 0),
        "latitude": data.get("latitude", 0),
        "longitude": data.get("longitude", 0),
        "altitude": data.get("altitude", 0),
        "heading": data.get("heading", 0),
        "ground_speed": data.get("ground_speed", 0),
    }