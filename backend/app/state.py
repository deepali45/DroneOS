from threading import Lock

telemetry_data = {

    # Connection
    "connected": False,
    "last_update": 0,

    # Vehicle
    "mode": "UNKNOWN",
    "armed": False,

    # GPS
    "latitude": 0.0,
    "longitude": 0.0,
    "altitude": 0.0,
    "satellites": 0,

    # Speed
    "ground_speed": 0.0,
    "air_speed": 0.0,

    # Attitude
    "heading": 0,
    "roll": 0.0,
    "pitch": 0.0,
    "yaw": 0.0,

    # Battery
    "battery_voltage": 0.0,
    "battery_current": 0.0,
    "battery_remaining": 0,

    # Mission
    "current_waypoint": 0,
    "mission_progress": 0,

    # Status
    "system_status": "",
    "gps_fix": 0,
}

telemetry_lock = Lock()