from dataclasses import dataclass


@dataclass
class TelemetryData:

    # =====================================
    # Connection
    # =====================================
    connected: bool = False
    mode: str = "UNKNOWN"
    armed: bool = False

    # =====================================
    # GPS
    # =====================================
    latitude: float = 0.0
    longitude: float = 0.0
    altitude: float = 0.0

    satellites: int = 0
    gps_fix: int = 0

    # =====================================
    # Home Position
    # =====================================
    home_latitude: float = 0.0
    home_longitude: float = 0.0
    home_altitude: float = 0.0

    # =====================================
    # Flight
    # =====================================
    ground_speed: float = 0.0
    air_speed: float = 0.0

    # Positive = climbing
    vertical_speed: float = 0.0

    heading: float = 0.0

    # =====================================
    # Attitude
    # =====================================
    roll: float = 0.0
    pitch: float = 0.0
    yaw: float = 0.0

    # =====================================
    # Battery
    # =====================================
    battery_voltage: float = 0.0
    battery_current: float = 0.0
    battery_remaining: int = 0

    # =====================================
    # Mission
    # =====================================
    current_waypoint: int = 0
    last_reached_waypoint: int = 0
    total_waypoints: int = 0
    mission_progress: float = 0.0
    wp_distance: float = 0.0

    # =====================================
    # Vehicle Health
    # =====================================
    cpu_load: float = 0.0
    signal_strength: int = 0

    ekf_ok: bool = False
    system_status: str = ""

    # =====================================
    # Time
    # =====================================
    timestamp: str = ""