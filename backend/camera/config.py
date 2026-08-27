# =====================================================
# Drone Camera Configuration
# =====================================================

# Enable sources

ENABLE_SITL = True
ENABLE_RTSP = True
ENABLE_USB = True

# -----------------------------------------------------
# SITL Camera
# -----------------------------------------------------

SITL_URL = "udp://127.0.0.1:5600"

# -----------------------------------------------------
# RTSP Cameras
# -----------------------------------------------------

RTSP_URLS = [
    # Add your drone RTSP URLs here
    # "rtsp://192.168.1.100:8554/live",
]

# -----------------------------------------------------
# USB Cameras
# -----------------------------------------------------

# Empty means:
# don't search any laptop webcam

USB_INDEXES = []

# Example real drone USB camera

# USB_INDEXES = [1]

# -----------------------------------------------------

CAMERA_TIMEOUT = 2