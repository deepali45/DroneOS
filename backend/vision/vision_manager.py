from backend.camera.camera_manager import camera


class VisionManager:

    def __init__(self):

        self.mode = "NONE"

    def connect(self):

        # 1. SITL Camera
        if camera.connect_sitl("udp://127.0.0.1:5600"):
            self.mode = "SITL"
            return True

        # 2. RTSP Camera
        if camera.connect_rtsp("rtsp://192.168.1.100:8554/live"):
            self.mode = "RTSP"
            return True

        # 3. USB Camera
        # Disabled by default
        # Uncomment only when using a drone USB camera
        #
        # if camera.connect_usb(1):
        #     self.mode = "USB"
        #     return True

        self.mode = "NONE"
        return False

    def status(self):

        return {
            "connected": camera.connected(),
            "source": camera.source_type,
            "mode": self.mode
        }


vision = VisionManager()