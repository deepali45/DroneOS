import { createContext, useContext, useState } from "react";

const MissionContext = createContext(null);

const API = "http://127.0.0.1:8000";

export function MissionProvider({ children }) {
  const [waypoints, setWaypoints] = useState([]);
  const [addingWaypoint, setAddingWaypoint] = useState(false);
  const [selectedWaypoint, setSelectedWaypoint] = useState(null);

  const [missionState, setMissionState] = useState("IDLE");
  const [uploading, setUploading] = useState(false);

  const startAddingWaypoint = () => {
    setAddingWaypoint(true);
  };

  const addWaypoint = (latlng) => {
    if (!addingWaypoint) return;

    setWaypoints((prev) => [
      ...prev,
      {
        id: Date.now(),
        number: prev.length + 1,
        lat: latlng.lat,
        lng: latlng.lng,
        altitude: 30,
      },
    ]);

    setAddingWaypoint(false);
  };

  const updateWaypoint = (id, lat, lng, altitude) => {
    setWaypoints((prev) =>
      prev.map((wp) =>
        wp.id === id
          ? {
              ...wp,
              lat,
              lng,
              altitude: altitude ?? wp.altitude,
            }
          : wp
      )
    );
  };

  const deleteWaypoint = (id) => {
    setWaypoints((prev) =>
      prev
        .filter((wp) => wp.id !== id)
        .map((wp, index) => ({
          ...wp,
          number: index + 1,
        }))
    );

    setSelectedWaypoint(null);
  };

  const clearMission = () => {
    setWaypoints([]);
    setAddingWaypoint(false);
    setSelectedWaypoint(null);
    setMissionState("IDLE");
  };

  // Upload mission to backend
  const uploadMission = async () => {
    try {
      setUploading(true);

      const response = await fetch(`${API}/mission/upload`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          waypoints,
        }),
      });

      if (!response.ok) throw new Error("Upload failed");

      setMissionState("UPLOADED");
    } catch (err) {
      console.error(err);
    } finally {
      setUploading(false);
    }
  };

  // Start mission
  const startMission = async () => {
    await fetch(`${API}/mission/start`, {
      method: "POST",
    });

    setMissionState("ACTIVE");
  };

  // Pause mission
  const pauseMission = async () => {
    await fetch(`${API}/mission/pause`, {
      method: "POST",
    });

    setMissionState("PAUSED");
  };

  // RTL
  const rtlMission = async () => {
    await fetch(`${API}/mission/rtl`, {
      method: "POST",
    });

    setMissionState("RTL");
  };

  // Abort
  const abortMission = async () => {
    await fetch(`${API}/mission/abort`, {
      method: "POST",
    });

    setMissionState("ABORTED");
  };

  return (
    <MissionContext.Provider
      value={{
        waypoints,
        addingWaypoint,
        selectedWaypoint,

        missionState,
        uploading,

        startAddingWaypoint,
        setAddingWaypoint,
        setSelectedWaypoint,

        addWaypoint,
        updateWaypoint,
        deleteWaypoint,
        clearMission,

        uploadMission,
        startMission,
        pauseMission,
        rtlMission,
        abortMission,
      }}
    >
      {children}
    </MissionContext.Provider>
  );
}

export function useMission() {
  return useContext(MissionContext);
}