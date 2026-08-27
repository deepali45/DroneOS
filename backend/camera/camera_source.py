from enum import Enum


class CameraSource(Enum):
    NONE = "NONE"
    SITL = "SITL"
    RTSP = "RTSP"
    USB = "USB"