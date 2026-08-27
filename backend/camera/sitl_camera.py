import cv2
import time


class SITLCamera:

    def __init__(self):
        self.cap = None
        self.connected = False

    # ============================================
    # Connect to SITL Camera
    # ============================================

    def connect(self, url="udp://127.0.0.1:5600"):

        # Release previous connection
        self.release()

        try:

            print("Checking SITL Camera...")

            self.cap = cv2.VideoCapture(
                url,
                cv2.CAP_FFMPEG
            )

            # Give OpenCV a very short time
            start = time.time()

            while time.time() - start < 1.0:

                ok, frame = self.cap.read()

                if ok and frame is not None:

                    self.connected = True

                    print("✓ SITL Camera Connected")

                    return self.cap

            print("No SITL Camera")

            self.release()

            return None

        except Exception as e:

            print("SITL Camera Error:", e)

            self.release()

            return None

    # ============================================

    def read(self):

        if not self.connected or self.cap is None:

            return None

        ok, frame = self.cap.read()

        if not ok:

            self.release()

            return None

        return frame

    # ============================================

    def release(self):

        if self.cap is not None:

            self.cap.release()

        self.cap = None
        self.connected = False

    # ============================================

    def is_connected(self):

        return self.connected