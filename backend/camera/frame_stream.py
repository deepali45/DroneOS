import cv2
import base64

from .vision_manager import vision


# =====================================================
# Get Encoded Frame
# =====================================================

def get_frame():

    # No camera connected
    if not vision.connected():
        return None

    # Read frame
    frame = vision.read()

    # Camera disconnected while running
    if frame is None:

        print("Camera Lost")

        vision.release()

        return None

    # Encode JPEG
    ok, buffer = cv2.imencode(
        ".jpg",
        frame,
        [
            cv2.IMWRITE_JPEG_QUALITY,
            80,
        ],
    )

    if not ok:
        return None

    return base64.b64encode(buffer).decode("utf-8")


# =====================================================
# Camera Status
# =====================================================

def camera_status():

    return {
        "connected": vision.connected(),
        "source": vision.source.value,
    }