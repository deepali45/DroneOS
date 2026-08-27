from pymavlink import mavutil
from telemetry.connection import connect


class MissionUploader:

    def __init__(self):
        self.master = connect()

    def upload(self, waypoints):

        try:

            print("Clearing old mission...")

            self.master.waypoint_clear_all_send()

            self.master.recv_match(
                type="MISSION_ACK",
                blocking=False,
                timeout=1,
            )

            print(f"Uploading {len(waypoints)} waypoints...")

            self.master.waypoint_count_send(len(waypoints))

            uploaded = 0

            while uploaded < len(waypoints):

                msg = self.master.recv_match(
                    type=["MISSION_REQUEST", "MISSION_REQUEST_INT"],
                    blocking=True,
                    timeout=10,
                )

                if msg is None:
                    return False, "MISSION_REQUEST timeout"

                seq = msg.seq

                if seq >= len(waypoints):
                    continue

                wp = waypoints[seq]

                mission_item = mavutil.mavlink.MAVLink_mission_item_message(
                    self.master.target_system,
                    self.master.target_component,

                    seq,

                    mavutil.mavlink.MAV_FRAME_GLOBAL_RELATIVE_ALT,

                    mavutil.mavlink.MAV_CMD_NAV_WAYPOINT,

                    0,      # current

                    1,      # autocontinue

                    0,      # hold

                    2,      # accept radius

                    0,      # pass radius

                    0,      # yaw

                    wp["lat"],
                    wp["lng"],
                    wp["altitude"],
                )

                self.master.mav.send(mission_item)

                uploaded += 1

                print(f"Waypoint {seq + 1} uploaded")

            ack = self.master.recv_match(
                type="MISSION_ACK",
                blocking=True,
                timeout=10,
            )

            if ack is None:
                return False, "MISSION_ACK timeout"

            if ack.type != mavutil.mavlink.MAV_MISSION_ACCEPTED:
                return (
                    False,
                    f"Mission rejected (ACK={ack.type})"
                )

            print("Mission upload successful.")

            return (
                True,
                "Mission uploaded successfully."
            )

        except Exception as e:

            print(e)

            return (
                False,
                str(e)
            )