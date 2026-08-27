import {
  FaMapMarkerAlt,
  FaPlaneDeparture,
  FaPlaneArrival,
  FaHome,
  FaUpload,
  FaDownload,
  FaTrash,
} from "react-icons/fa";

import { useMission } from "../context/MissionContext";

export default function MissionToolbar() {
  const {
    startAddingWaypoint,
    clearMission,
  } = useMission();

  return (
    <div className="flex flex-wrap gap-3 mb-4">

      <button
        onClick={startAddingWaypoint}
        className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg flex items-center gap-2"
      >
        <FaMapMarkerAlt />
        Waypoint
      </button>

      <button
        className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg flex items-center gap-2"
      >
        <FaPlaneDeparture />
        Takeoff
      </button>

      <button
        className="bg-orange-500 hover:bg-orange-600 px-4 py-2 rounded-lg flex items-center gap-2"
      >
        <FaPlaneArrival />
        Land
      </button>

      <button
        className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-lg flex items-center gap-2"
      >
        <FaHome />
        RTL
      </button>

      <button
        className="bg-cyan-600 hover:bg-cyan-700 px-4 py-2 rounded-lg flex items-center gap-2"
      >
        <FaUpload />
        Upload
      </button>

      <button
        className="bg-indigo-600 hover:bg-indigo-700 px-4 py-2 rounded-lg flex items-center gap-2"
      >
        <FaDownload />
        Download
      </button>

      <button
        onClick={clearMission}
        className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg flex items-center gap-2"
      >
        <FaTrash />
        Clear
      </button>

    </div>
  );
}