from dataclasses import dataclass


@dataclass
class TelemetryData:

    connected: bool = False

    mode: str = "UNKNOWN"

    armed: bool = False

    latitude: float = 0.0
    longitude: float = 0.0
    altitude: float = 0.0

    satellites: int = 0
    gps_fix: int = 0

    ground_speed: float = 0.0
    air_speed: float = 0.0

    heading: float = 0.0

    roll: float = 0.0
    pitch: float = 0.0
    yaw: float = 0.0

    battery_voltage: float = 0.0
    battery_current: float = 0.0
    battery_remaining: int = 0

    current_waypoint: int = 0

    system_status: str = ""

    timestamp: str = ""