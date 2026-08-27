import { createContext, useContext, useEffect, useState } from "react";
import {
  connectTelemetry,
  disconnectTelemetry,
} from "../services/websocket";

const TelemetryContext = createContext(null);

export function TelemetryProvider({ children }) {
  const [telemetry, setTelemetry] = useState({
    connected: false,
    mode: "UNKNOWN",
    armed: false,

    latitude: 0,
    longitude: 0,
    altitude: 0,

    home_latitude: 0,
    home_longitude: 0,
    home_altitude: 0,

    satellites: 0,
    gps_fix: 0,

    heading: 0,

    ground_speed: 0,
    air_speed: 0,
    vertical_speed: 0,

    roll: 0,
    pitch: 0,
    yaw: 0,

    battery_voltage: 0,
    battery_current: 0,
    battery_remaining: 0,

    current_waypoint: 0,
    mission_progress: 0,

    system_status: "",
    timestamp: "",
  });

  useEffect(() => {
    connectTelemetry((packet) => {
      if (!packet) return;

      // Backend sends telemetry directly
      setTelemetry(packet);
    });

    return () => disconnectTelemetry();
  }, []);

  return (
    <TelemetryContext.Provider value={telemetry}>
      {children}
    </TelemetryContext.Provider>
  );
}

export function useTelemetry() {
  return useContext(TelemetryContext);
}