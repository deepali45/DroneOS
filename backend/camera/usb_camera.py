import cv2

class USBCamera:

    def __init__(self):

        self.cap = None

    def connect(self, index):

        try:

            self.cap = cv2.VideoCapture(index)

            if not self.cap.isOpened():

                return False

            ok, _ = self.cap.read()

            if not ok:

                self.cap.release()

                self.cap = None

                return False

            return True

        except:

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