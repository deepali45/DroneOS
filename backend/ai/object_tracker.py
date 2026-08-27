from collections import defaultdict


class ObjectTracker:

    def __init__(self):

        self.total_objects = 0

        self.class_counts = defaultdict(int)

        self.last_objects = []

    def update(self, results):

        self.total_objects = 0

        self.class_counts.clear()

        self.last_objects.clear()

        if len(results) == 0:
            return

        result = results[0]

        if result.boxes is None:
            return

        for box in result.boxes:

            cls = int(box.cls[0])

            name = result.names[cls]

            conf = float(box.conf[0])

            x1, y1, x2, y2 = map(int, box.xyxy[0])

            obj = {
                "class": name,
                "confidence": round(conf, 2),
                "bbox": [x1, y1, x2, y2],
            }

            self.last_objects.append(obj)

            self.class_counts[name] += 1

            self.total_objects += 1

    def summary(self):

        return {
            "total": self.total_objects,
            "counts": dict(self.class_counts),
            "objects": self.last_objects,
        }


tracker = ObjectTracker()