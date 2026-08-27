from pymavlink import mavutil
from .connection import connect


class MissionController:

    def __init__(self):
        self.master = connect()

    # -------------------------
    # ARM
    # -------------------------

    def arm(self):

        self.master.arducopter_arm()

        self.master.motors_armed_wait()

        return True

    # -------------------------
    # DISARM
    # -------------------------

    def disarm(self):

        self.master.arducopter_disarm()

        self.master.motors_disarmed_wait()

        return True

    # -------------------------
    # RTL
    # -------------------------

    def rtl(self):

        self.master.set_mode("RTL")

        return True

    # -------------------------
    # LAND
    # -------------------------

    def land(self):

        self.master.set_mode("LAND")

        return True

    # -------------------------
    # LOITER
    # -------------------------

    def loiter(self):

        self.master.set_mode("LOITER")

        return True

    # -------------------------
    # GUIDED
    # -------------------------

    def guided(self):

        self.master.set_mode("GUIDED")

        return True

    # -------------------------
    # AUTO
    # -------------------------

    def auto(self):

        self.master.set_mode("AUTO")

        return True