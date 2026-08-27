import React, { useEffect, useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Polyline,
  Tooltip,
  useMap,
  CircleMarker,
} from "react-leaflet";

import L from "leaflet";
import "leaflet/dist/leaflet.css";

import { useMission } from "../context/MissionContext";
import { getTelemetry } from "../services/telemetryService";
import MapClickHandler from "./MapClickHandler";

/* ------------------------------------------------ */
/* ICONS */
/* ------------------------------------------------ */

const droneIcon = new L.DivIcon({
  html: `
    <div style="
      font-size:24px;
      color:#00d9ff;
      transform:rotate(45deg);
      text-shadow:0 0 10px cyan;
    ">
      ✈
    </div>
  `,
  className: "",
});

const homeIcon = new L.DivIcon({
  html: `
    <div style="
      width:14px;
      height:14px;
      background:#00ff66;
      border-radius:50%;
      border:2px solid white;
      box-shadow:0 0 12px #00ff66;
    "></div>
  `,
  className: "",
});

function waypointIcon(number) {
  return new L.DivIcon({
    html: `
      <div style="
        width:24px;
        height:24px;
        background:#2563eb;
        border:2px solid white;
        border-radius:50%;
        color:white;
        display:flex;
        justify-content:center;
        align-items:center;
        font-weight:bold;
        font-size:12px;
        box-shadow:0 0 8px rgba(0,0,0,.4);
      ">
        ${number}
      </div>
    `,
    className: "",
    iconSize: [24, 24],
    iconAnchor: [12, 12],
  });
}

/* ------------------------------------------------ */
/* CENTER MAP */
/* ------------------------------------------------ */

function RecenterMap({ position }) {
  const map = useMap();

  useEffect(() => {
    if (
      position &&
      !isNaN(position[0]) &&
      !isNaN(position[1])
    ) {
      map.flyTo(position, 17, {
        animate: true,
        duration: 1,
      });
    }
  }, [position, map]);

  return null;
}

/* ------------------------------------------------ */
/* MAIN */
/* ------------------------------------------------ */
const HOME = {
  lat: -35.361938,
  lng: 149.164559,
};
export default function MissionMap() {
  const {
    waypoints,
    updateWaypoint,
    deleteWaypoint,
    setSelectedWaypoint,
  } = useMission();

 

const [drone, setDrone] = useState({
  latitude: HOME.lat,
  longitude: HOME.lng,
});

  const home = [HOME.lat, HOME.lng];

  useEffect(() => {
  async function loadTelemetry() {
    try {
      const data = await getTelemetry();

      if (
        data &&
        typeof data.latitude === "number" &&
        typeof data.longitude === "number"
      ) {
        setDrone({
          latitude: data.latitude,
          longitude: data.longitude,
        });
      }
    } catch (err) {
      console.log(err);
    }
  }

  loadTelemetry();

  const timer = setInterval(loadTelemetry, 1000);

  return () => clearInterval(timer);
}, []);

    

  const dronePosition = [
    drone.latitude,
    drone.longitude,
  ];

  const missionPath = [
    home,
    ...waypoints.map((wp) => [wp.lat, wp.lng]),
  ];

  return (
    <MapContainer
      center={dronePosition}
      zoom={1}
      style={{
        width: "100%",
        height: "100%",
        borderRadius: "12px",
      }}
    >
      <RecenterMap position={dronePosition} />

      <TileLayer
  attribution="© Esri"
  url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
/>

      <MapClickHandler />

      {/* HOME */}

      <Marker
        position={home}
        icon={homeIcon}
      >
        <Tooltip permanent direction="top">
          HOME
        </Tooltip>
      </Marker>

      {/* DRONE */}

      <Marker
        position={dronePosition}
        icon={droneIcon}
      >
        <Tooltip direction="top">
          Drone
        </Tooltip>
      </Marker>

      {/* Mission Path */}

      {missionPath.length > 1 && (
        <Polyline
          positions={missionPath}
          pathOptions={{
            color: "#FFD700",
            weight: 3,
            dashArray: "8 8",
          }}
        />
      )}

      {/* RTL Line */}

      {waypoints.length > 0 && (
        <Polyline
          positions={[
            [
              waypoints[waypoints.length - 1].lat,
              waypoints[waypoints.length - 1].lng,
            ],
            home,
          ]}
          pathOptions={{
            color: "#FFD700",
            weight: 2,
            dashArray: "5 8",
          }}
        />
      )}

      {/* WAYPOINTS */}

      {waypoints.map((wp) => (
        <React.Fragment key={wp.id}>

          <CircleMarker
            center={[wp.lat, wp.lng]}
            radius={3}
            pathOptions={{
              color: "#FFD700",
              fillColor: "#FFD700",
              fillOpacity: 1,
            }}
          />

          <Marker
            position={[wp.lat, wp.lng]}
            draggable
            icon={waypointIcon(wp.number)}
            eventHandlers={{
              click: () => {
                setSelectedWaypoint(wp);
              },

              dragend: (e) => {
                const pos = e.target.getLatLng();

                updateWaypoint(
                  wp.id,
                  pos.lat,
                  pos.lng
                );
              },

              contextmenu: () => {
                if (
                  window.confirm(
                    `Delete Waypoint ${wp.number}?`
                  )
                ) {
                  deleteWaypoint(wp.id);
                  setSelectedWaypoint(null);
                }
              },
            }}
          >
            <Tooltip permanent direction="top">
              WP {wp.number}
            </Tooltip>
          </Marker>

        </React.Fragment>
      ))}

    </MapContainer>
  );
}