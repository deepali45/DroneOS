from pymavlink import mavutil
from config import CONNECTION_STRING

print("=" * 50)
print("        DRONEOS TELEMETRY")
print("=" * 50)

print(f"Connecting to {CONNECTION_STRING} ...")

master = mavutil.mavlink_connection(CONNECTION_STRING)

print("Waiting for Heartbeat...")

master.wait_heartbeat(timeout=10)

print("\nConnected Successfully!")

print(f"System ID     : {master.target_system}")
print(f"Component ID  : {master.target_component}")
print("=" * 50)