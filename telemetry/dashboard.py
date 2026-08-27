import os
from datetime import datetime


class Dashboard:

    def display(self, data):

        os.system("cls")

        print("=" * 60)
        print("              DRONEOS TELEMETRY")
        print("=" * 60)

        print(f"Connected       : {data.connected}")

        print()
        print("GPS")
        print("-" * 30)
        print(f"Latitude        : {data.latitude:.7f}")
        print(f"Longitude       : {data.longitude:.7f}")
        print(f"Altitude        : {data.altitude:.2f} m")
        print(f"Satellites      : {data.satellites}")

        print()
        print("FLIGHT")
        print("-" * 30)
        print(f"Ground Speed    : {data.ground_speed:.2f} m/s")
        print(f"Heading         : {data.heading}")

        print()
        print("BATTERY")
        print("-" * 30)
        print(f"Voltage         : {data.battery_voltage:.2f} V")

        print()
        print("Updated         :", datetime.now().strftime("%H:%M:%S"))