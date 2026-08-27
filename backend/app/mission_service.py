from threading import Lock


mission_lock = Lock()

mission = {
    "state": "IDLE",
    "waypoints": [],
    "current_waypoint": 0,
    "mission_progress": 0
}


def upload_mission(waypoints):

    with mission_lock:

        mission["waypoints"] = waypoints
        mission["current_waypoint"] = 0
        mission["mission_progress"] = 0
        mission["state"] = "UPLOADED"

    return {
        "success": True,
        "message": "Mission Uploaded"
    }


def start_mission():

    with mission_lock:
        mission["state"] = "ACTIVE"

    return {
        "success": True,
        "message": "Mission Started"
    }


def pause_mission():

    with mission_lock:
        mission["state"] = "PAUSED"

    return {
        "success": True,
        "message": "Mission Paused"
    }


def rtl_mission():

    with mission_lock:
        mission["state"] = "RTL"

    return {
        "success": True,
        "message": "Return To Launch"
    }


def abort_mission():

    with mission_lock:
        mission["state"] = "ABORTED"

    return {
        "success": True,
        "message": "Mission Aborted"
    }


def get_mission():

    with mission_lock:
        return mission.copy()