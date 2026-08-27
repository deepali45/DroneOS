from pymavlink import mavutil
from telemetry.connection import connect
import time


class MissionController:

    def __init__(self):
        self.master = connect()

    # ==================================================
    # Generic Flight Mode Setter
    # ==================================================

    def set_mode(self, mode):

        mode_mapping = self.master.mode_mapping()

        if mode not in mode_mapping:
            raise Exception(f"Flight mode '{mode}' not supported.")

        mode_id = mode_mapping[mode]

        self.master.mav.set_mode_send(
            self.master.target_system,
            mavutil.mavlink.MAV_MODE_FLAG_CUSTOM_MODE_ENABLED,
            mode_id,
        )

        time.sleep(1)

    # ==================================================
    # Flight Modes
    # ==================================================

    def guided(self):
        self.set_mode("GUIDED")

    def auto(self):
        self.set_mode("AUTO")

    def rtl(self):
        self.set_mode("RTL")

    def land_mode(self):
        self.set_mode("LAND")

    def loiter(self):
        self.set_mode("LOITER")

    def stabilize(self):
        self.set_mode("STABILIZE")

    def alt_hold(self):
        self.set_mode("ALT_HOLD")

    def brake(self):
        self.set_mode("BRAKE")

    def poshold(self):
        self.set_mode("POSHOLD")

    def acro(self):
        self.set_mode("ACRO")

    def circle(self):
        self.set_mode("CIRCLE")

    def smart_rtl(self):
        self.set_mode("SMART_RTL")

    def follow(self):
        self.set_mode("FOLLOW")

    def auto_tune(self):
        self.set_mode("AUTOTUNE")

    # ==================================================
    # ARM
    # ==================================================

    def arm(self):

        self.master.arducopter_arm()

        self.master.motors_armed_wait()

    # ==================================================
    # DISARM
    # ==================================================

    def disarm(self):

        self.master.arducopter_disarm()

        self.master.motors_disarmed_wait()

    # ==================================================
    # TAKEOFF
    # ==================================================

    def takeoff(self, altitude):

        self.guided()

        self.arm()

        self.master.mav.command_long_send(
            self.master.target_system,
            self.master.target_component,
            mavutil.mavlink.MAV_CMD_NAV_TAKEOFF,
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            altitude,
        )

    # ==================================================
    # Mission Controls
    # ==================================================

    def start_mission(self):

        self.auto()

    def pause_mission(self):

        self.loiter()

    def resume_mission(self):

        self.auto()

    def return_to_launch(self):

        self.rtl()

    def land(self):

        self.land_mode()

    # ==================================================
    # Mission Management
    # ==================================================

    def clear_mission(self):

        self.master.waypoint_clear_all_send()