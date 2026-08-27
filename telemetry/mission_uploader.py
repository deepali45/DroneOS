from pymavlink import mavutil
from .connection import connect


class MissionUploader:

    def __init__(self):
        self.master = connect()

    def upload(self, waypoints):

        if len(waypoints) == 0:
            return False, "No waypoints supplied."

        print(f"Uploading {len(waypoints)} waypoints...")

        # --------------------------------------
        # Clear previous mission
        # --------------------------------------
        self.master.mav.mission_clear_all_send(
            self.master.target_system,
            self.master.target_component
        )

        # Small delay
        self.master.recv_match(type="MISSION_ACK", blocking=False)

        # --------------------------------------
        # Send mission count
        # --------------------------------------
        self.master.mav.mission_count_send(
            self.master.target_system,
            self.master.target_component,
            len(waypoints),
            mavutil.mavlink.MAV_MISSION_TYPE_MISSION
        )

        # --------------------------------------
        # Upload each requested waypoint
        # --------------------------------------
        uploaded = 0

        while uploaded < len(waypoints):

            request = self.master.recv_match(
                type=["MISSION_REQUEST_INT", "MISSION_REQUEST"],
                blocking=True,
                timeout=10
            )

            if request is None:
                return False, "Mission upload timeout."

            seq = request.seq

            wp = waypoints[seq]

            self.master.mav.mission_item_int_send(
                self.master.target_system,
                self.master.target_component,

                seq,

                mavutil.mavlink.MAV_FRAME_GLOBAL_RELATIVE_ALT_INT,

                mavutil.mavlink.MAV_CMD_NAV_WAYPOINT,

                0,      # current
                1,      # autocontinue

                0,      # hold
                2,      # acceptance radius
                0,
                0,

                int(wp["lat"] * 1e7),
                int(wp["lng"] * 1e7),
                float(wp.get("altitude", 30)),

                mavutil.mavlink.MAV_MISSION_TYPE_MISSION
            )

            uploaded += 1

            print(f"Uploaded waypoint {seq+1}/{len(waypoints)}")

        # --------------------------------------
        # Wait for ACK
        # --------------------------------------
        ack = self.master.recv_match(
            type="MISSION_ACK",
            blocking=True,
            timeout=10
        )

        if ack is None:
            return False, "No ACK received."

        if ack.type == mavutil.mavlink.MAV_MISSION_ACCEPTED:
            return True, "Mission uploaded successfully."

        return False, f"Mission rejected ({ack.type})"