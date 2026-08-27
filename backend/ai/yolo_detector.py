from ultralytics import YOLO


class YOLODetector:

    def __init__(self):

        print("Loading YOLOv8...")

        self.model = YOLO("yolov8n.pt")

        print("YOLO Loaded")

    def detect(self, frame):

        results = self.model(
            frame,
            verbose=False
        )

        return results


detector = YOLODetector()