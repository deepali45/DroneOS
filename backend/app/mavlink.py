from telemetry.connection import connect

_master = None


def get_master():
    global _master

    if _master is None:
        _master = connect()

    return _master