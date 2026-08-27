from telemetry.reader import TelemetryReader
from .state import telemetry_data, telemetry_lock

from dataclasses import asdict
import threading
import time

reader = TelemetryReader()


def telemetry_loop():
    print("Telemetry service started...")

    while True:
        try:
            data = reader.read()

            if data is not None:

                data_dict = asdict(data)

                with telemetry_lock:
                    telemetry_data.update(data_dict)
                    telemetry_data["connected"] = True
                    telemetry_data["last_update"] = time.time()

            else:
                with telemetry_lock:
                    telemetry_data["connected"] = False

        except Exception as e:

            print(f"Telemetry Error: {e}")

            with telemetry_lock:
                telemetry_data["connected"] = False

        # 20Hz update rate
        time.sleep(0.05)


telemetry_thread = threading.Thread(
    target=telemetry_loop,
    daemon=True,
    name="TelemetryThread",
)

telemetry_thread.start()


def get_live_data():

    with telemetry_lock:
        return telemetry_data.copy()