from telemetry.connection import connect
from telemetry.parser import TelemetryParser

from pymavlink import mavutil

import time


class TelemetryReader:

    def __init__(self):

        self.master = connect()

        self.parser = TelemetryParser()

        print("Requesting telemetry streams...")

        self.request_streams()

    # ===================================================
    # Request Message Interval
    # ===================================================

    def request_message(self, message_id, frequency):

        interval = int(1000000 / frequency)

        self.master.mav.command_long_send(
            self.master.target_system,
            self.master.target_component,
            mavutil.mavlink.MAV_CMD_SET_MESSAGE_INTERVAL,
            0,
            message_id,
            interval,
            0,
            0,
            0,
            0,
            0,
        )

        time.sleep(0.05)

    # ===================================================
    # Request All Important Messages
    # ===================================================

    def request_streams(self):

        # HEARTBEAT
        self.request_message(
            mavutil.mavlink.MAVLINK_MSG_ID_HEARTBEAT,
            2
        )

        # GPS
        self.request_message(
            mavutil.mavlink.MAVLINK_MSG_ID_GPS_RAW_INT,
            5
        )

        # Position
        self.request_message(
            mavutil.mavlink.MAVLINK_MSG_ID_GLOBAL_POSITION_INT,
            10
        )

        # Attitude
        self.request_message(
            mavutil.mavlink.MAVLINK_MSG_ID_ATTITUDE,
            20
        )

        # Airspeed/Groundspeed
        self.request_message(
            mavutil.mavlink.MAVLINK_MSG_ID_VFR_HUD,
            10
        )

        # Battery
        self.request_message(
            mavutil.mavlink.MAVLINK_MSG_ID_SYS_STATUS,
            2
        )

        # Mission progress
        self.request_message(
            mavutil.mavlink.MAVLINK_MSG_ID_MISSION_CURRENT,
            2
        )

        # Home Position
        self.request_message(
            mavutil.mavlink.MAVLINK_MSG_ID_HOME_POSITION,
            1
        )

        # Status Text
        self.request_message(
            mavutil.mavlink.MAVLINK_MSG_ID_STATUSTEXT,
            2
        )

        # System Time
        self.request_message(
            mavutil.mavlink.MAVLINK_MSG_ID_SYSTEM_TIME,
            1
        )

        print("Telemetry streams enabled.")

    # ===================================================
    # Read Telemetry
    # ===================================================

    def read(self):

        msg = self.master.recv_match(blocking=False)

        if msg is None:
            return None

        return self.parser.parse(msg)

    