from telemetry.models import TelemetryData
from pymavlink import mavutil
import math
import datetime


class TelemetryParser:

    def __init__(self):
        self.data = TelemetryData()

    def parse(self, msg):

        msg_type = msg.get_type()

        # =====================================
        # HEARTBEAT
        # =====================================

        if msg_type == "HEARTBEAT":

            self.data.connected = True

            self.data.mode = mavutil.mode_string_v10(msg)

            self.data.armed = bool(
                msg.base_mode &
                mavutil.mavlink.MAV_MODE_FLAG_SAFETY_ARMED
            )

        # =====================================
        # GPS
        # =====================================

        elif msg_type == "GPS_RAW_INT":

            self.data.satellites = msg.satellites_visible
            self.data.gps_fix = msg.fix_type

        # =====================================
        # GLOBAL POSITION
        # =====================================

        elif msg_type == "GLOBAL_POSITION_INT":

            self.data.latitude = msg.lat / 1e7
            self.data.longitude = msg.lon / 1e7
            self.data.altitude = msg.relative_alt / 1000.0

            if msg.hdg != 65535:
                self.data.heading = msg.hdg / 100.0

            self.data.vertical_speed = -msg.vz / 100.0

        # =====================================
        # ATTITUDE
        # =====================================

        elif msg_type == "ATTITUDE":

            self.data.roll = round(math.degrees(msg.roll), 2)
            self.data.pitch = round(math.degrees(msg.pitch), 2)
            self.data.yaw = round(math.degrees(msg.yaw), 2)

        # =====================================
        # FLIGHT SPEED
        # =====================================

        elif msg_type == "VFR_HUD":

            self.data.air_speed = msg.airspeed
            self.data.ground_speed = msg.groundspeed
            self.data.climb_rate = msg.climb

        # =====================================
        # BATTERY
        # =====================================

        elif msg_type == "SYS_STATUS":

            self.data.battery_voltage = msg.voltage_battery / 1000.0

            if msg.current_battery != -1:
                self.data.battery_current = msg.current_battery / 100.0

            self.data.battery_remaining = msg.battery_remaining

        # =====================================
        # CURRENT WAYPOINT
        # =====================================

        elif msg_type == "MISSION_CURRENT":

            self.data.current_waypoint = msg.seq

        # =====================================
        # HOME POSITION
        # =====================================

        elif msg_type == "HOME_POSITION":

            self.data.home_latitude = msg.latitude / 1e7
            self.data.home_longitude = msg.longitude / 1e7
            self.data.home_altitude = msg.altitude / 1000.0

        # =====================================
        # STATUSTEXT
        # =====================================

        elif msg_type == "STATUSTEXT":

            self.data.system_status = str(msg.text)

        # =====================================
        # SYSTEM TIME
        # =====================================

        elif msg_type == "SYSTEM_TIME":

            if msg.time_unix_usec > 0:

                self.data.timestamp = datetime.datetime.fromtimestamp(
                    msg.time_unix_usec / 1000000
                ).strftime("%H:%M:%S")

        return self.data