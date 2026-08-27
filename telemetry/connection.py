from pymavlink import mavutil

CONNECTION_STRING = "tcp:127.0.0.1:5762"

_master = None


def connect():
    global _master

    if _master is None:
        print("Connecting to Drone...")

        _master = mavutil.mavlink_connection(CONNECTION_STRING)

        _master.wait_heartbeat()

        print("Connected!")

    return _master