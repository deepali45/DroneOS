from pymavlink import mavutil
from telemetry.connection import connect


class MissionReader:

    def __init__(self):
        self.master = connect()

    def download(self):

        try:

            mission = []

            print("Requesting mission list...")

            self.master.mav.mission_request_list_send(
                self.master.target_system,
                self.master.target_component,
            )

            count_msg = self.master.recv_match(
                type="MISSION_COUNT",
                blocking=True,
                timeout=5,
            )

            if count_msg is None:
                print("Mission request timeout.")
                return []

            count = count_msg.count

            print(f"Mission contains {count} items")

            for seq in range(count):

                self.master.mav.mission_request_int_send(
                    self.master.target_system,
                    self.master.target_component,
                    seq,
                )

                item = self.master.recv_match(
                    type=["MISSION_ITEM_INT", "MISSION_ITEM"],
                    blocking=True,
                    timeout=5,
                )

                if item is None:
                    print(f"Waypoint {seq} timeout.")
                    continue

                if item.get_type() == "MISSION_ITEM_INT":

                    lat = item.x / 1e7
                    lng = item.y / 1e7

                else:

                    lat = item.x
                    lng = item.y

                mission.append(
                    {
                        "id": seq,
                        "number": seq + 1,
                        "lat": lat,
                        "lng": lng,
                        "altitude": item.z,
                        "command": item.command,
                        "frame": item.frame,
                        "current": item.current,
                        "autocontinue": item.autocontinue,
                    }
                )

                print(f"Downloaded waypoint {seq + 1}")

            print("Mission download completed.")

            return mission

        except Exception as e:

            print("Mission Download Error:", e)

            return []