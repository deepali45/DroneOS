from .camera_source import CameraSource
from .sitl_camera import SITLCamera
from .rtsp_camera import RTSPCamera
from .usb_camera import USBCamera

from .config import *

class VisionManager:

    def __init__(self):

        self.source = CameraSource.NONE
        self.camera = None

        self.sitl = SITLCamera()
        self.rtsp = RTSPCamera()
        self.usb = USBCamera()

    # =================================================

    def connect(self):

        print("\n==============================")
        print("Searching Drone Camera...")
        print("==============================")

        self.release()

        # -----------------------------------------
        # SITL
        # -----------------------------------------

        if ENABLE_SITL:

            print("Checking SITL Camera...")

            if self.sitl.connect(SITL_URL):

                self.camera = self.sitl
                self.source = CameraSource.SITL

                print("✓ SITL Camera Connected")

                return True

        # -----------------------------------------
        # RTSP
        # -----------------------------------------

        if ENABLE_RTSP:

            print("Checking RTSP Cameras...")

            for url in RTSP_URLS:

                if self.rtsp.connect(url):

                    self.camera = self.rtsp
                    self.source = CameraSource.RTSP

                    print("✓ RTSP Camera Connected")

                    return True

        # -----------------------------------------
        # USB
        # -----------------------------------------

        if ENABLE_USB:

            print("Checking USB Cameras...")

            for index in USB_INDEXES:

                if self.usb.connect(index):

                    self.camera = self.usb
                    self.source = CameraSource.USB

                    print("✓ USB Camera Connected")

                    return True

        print("\n❌ No Drone Camera Connected")

        self.camera = None
        self.source = CameraSource.NONE

        return False

    # =================================================

    def read(self):

        if self.camera is None:
            return None

        return self.camera.read()

    # =================================================

    def release(self):

        if self.camera:
            self.camera.release()

        self.camera = None
        self.source = CameraSource.NONE

    # =================================================

    def status(self):

        return {

            "connected": self.camera is not None,

            "source": self.source.value,

            "message": (
                "Drone Camera Connected"
                if self.camera
                else "No Drone Camera Connected"
            )

        }

vision = VisionManager()