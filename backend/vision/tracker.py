import cv2
import base64
import time

from .camera_manager import camera


class VideoStreamer:

    def __init__(self):

        self.quality = 80
        self.running = False

    # ==========================================
    # Start Camera
    # ==========================================

    def start(self, source=0):

        if camera.open(source):

            self.running = True

            print("✅ Video stream started")

            return True

        print("❌ Failed to start camera")

        return False

    # ==========================================
    # Stop Camera
    # ==========================================

    def stop(self):

        self.running = False

        camera.release()

        print("Video stream stopped")

    # ==========================================
    # Read JPEG Frame
    # ==========================================

    def get_frame(self):

        if not self.running:

            return None

        frame = camera.read()

        if frame is None:

            return None

        _, buffer = cv2.imencode(
            ".jpg",
            frame,
            [
                int(cv2.IMWRITE_JPEG_QUALITY),
                self.quality,
            ],
        )

        return buffer.tobytes()

    # ==========================================
    # Read Base64 Frame
    # ==========================================

    def get_base64_frame(self):

        jpg = self.get_frame()

        if jpg is None:

            return None

        return base64.b64encode(jpg).decode("utf-8")

    # ==========================================
    # Generator (MJPEG)
    # ==========================================

    def mjpeg_generator(self):

        while self.running:

            frame = self.get_frame()

            if frame is None:

                time.sleep(0.03)

                continue

            yield (
                b"--frame\r\n"
                b"Content-Type: image/jpeg\r\n\r\n"
                + frame
                + b"\r\n"
            )

    # ==========================================
    # Camera Info
    # ==========================================

    def info(self):

        return camera.info()

    # ==========================================
    # Camera Status
    # ==========================================

    def is_running(self):

        return self.running and camera.is_open()


video_stream = VideoStreamer()