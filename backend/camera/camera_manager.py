import cv2


class CameraManager:

    def __init__(self):
        self.cap = None
        self.source = None
        self.source_type = "NONE"

    def connect_usb(self, index=0):

        cap = cv2.VideoCapture(index)

        if cap.isOpened():
            self.cap = cap
            self.source = index
            self.source_type = "USB"
            print("USB Camera Connected")
            return True

        return False

    def connect_rtsp(self, url):

        cap = cv2.VideoCapture(url)

        if cap.isOpened():
            self.cap = cap
            self.source = url
            self.source_type = "RTSP"
            print("RTSP Camera Connected")
            return True

        return False

    def connect_sitl(self, url):

        cap = cv2.VideoCapture(url)

        if cap.isOpened():
            self.cap = cap
            self.source = url
            self.source_type = "SITL"
            print("SITL Camera Connected")
            return True

        return False

    def read(self):

        if self.cap is None:
            return None

        ok, frame = self.cap.read()

        if not ok:
            return None

        return frame

    def release(self):

        if self.cap:
            self.cap.release()

        self.cap = None
        self.source = None
        self.source_type = "NONE"

    def connected(self):
        return self.cap is not None


camera = CameraManager()