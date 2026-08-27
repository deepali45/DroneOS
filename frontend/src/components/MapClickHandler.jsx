import { useMapEvents } from "react-leaflet";
import { useMission } from "../context/MissionContext";

export default function MapClickHandler() {
  const { addingWaypoint, addWaypoint } = useMission();

  useMapEvents({
    click(e) {
      if (addingWaypoint) {
        addWaypoint(e.latlng);
      }
    },
  });

  return null;
}