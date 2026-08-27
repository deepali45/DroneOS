import cv2


COLORS = {
    "person": (0, 255, 255),
    "car": (0, 0, 255),
    "truck": (255, 0, 0),
    "bus": (255, 0, 255),
    "motorcycle": (255, 255, 0),
    "bicycle": (0, 200, 255),
    "dog": (0, 255, 0),
    "cat": (255, 255, 0),
    "bird": (255, 120, 0),
    "tree": (0, 255, 0),
}


def draw(frame, results):

    if len(results) == 0:
        return frame

    result = results[0]

    if result.boxes is None:
        return frame

    for box in result.boxes:

        cls = int(box.cls[0])

        label = result.names[cls]

        conf = float(box.conf[0])

        x1, y1, x2, y2 = map(int, box.xyxy[0])

        color = COLORS.get(label, (0, 255, 0))

        cv2.rectangle(
            frame,
            (x1, y1),
            (x2, y2),
            color,
            2,
        )

        text = f"{label} {conf:.2f}"

        (w, h), _ = cv2.getTextSize(
            text,
            cv2.FONT_HERSHEY_SIMPLEX,
            0.6,
            2,
        )

        cv2.rectangle(
            frame,
            (x1, y1 - 25),
            (x1 + w + 8, y1),
            color,
            -1,
        )

        cv2.putText(
            frame,
            text,
            (x1 + 4, y1 - 7),
            cv2.FONT_HERSHEY_SIMPLEX,
            0.6,
            (255, 255, 255),
            2,
        )

    return frame