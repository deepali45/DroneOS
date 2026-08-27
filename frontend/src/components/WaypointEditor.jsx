import { useEffect, useState } from "react";
import { useMission } from "../context/MissionContext";

export default function WaypointEditor() {
  const {
    selectedWaypoint,
    updateWaypoint,
    deleteWaypoint,
    setSelectedWaypoint,
  } = useMission();

  const [altitude, setAltitude] = useState(30);
  const [speed, setSpeed] = useState(5);
  const [heading, setHeading] = useState(0);
  const [command, setCommand] = useState("WAYPOINT");

  useEffect(() => {
    if (selectedWaypoint) {
      setAltitude(selectedWaypoint.altitude ?? 30);
      setSpeed(selectedWaypoint.speed ?? 5);
      setHeading(selectedWaypoint.heading ?? 0);
      setCommand(selectedWaypoint.command ?? "WAYPOINT");
    }
  }, [selectedWaypoint]);

  if (!selectedWaypoint) {
    return (
      <div className="bg-[#121826] rounded-xl h-full p-6 flex items-center justify-center border border-gray-700">
        <div className="text-center text-gray-400">
          <h2 className="text-xl font-semibold mb-2">
            Waypoint Properties
          </h2>

          <p>Select a waypoint on the map.</p>
        </div>
      </div>
    );
  }

  const saveChanges = () => {
    updateWaypoint(
      selectedWaypoint.id,
      selectedWaypoint.lat,
      selectedWaypoint.lng,
      altitude
    );
  };

  return (
    <div className="bg-[#121826] rounded-xl h-full p-6 border border-gray-700">

      <h2 className="text-2xl font-bold mb-6 text-cyan-400">
        Waypoint {selectedWaypoint.number}
      </h2>

      <div className="space-y-4">

        <div>
          <label className="text-gray-400 text-sm">
            Latitude
          </label>

          <input
            className="w-full mt-1 bg-[#1b2435] rounded-lg p-2"
            value={selectedWaypoint.lat.toFixed(6)}
            readOnly
          />
        </div>

        <div>
          <label className="text-gray-400 text-sm">
            Longitude
          </label>

          <input
            className="w-full mt-1 bg-[#1b2435] rounded-lg p-2"
            value={selectedWaypoint.lng.toFixed(6)}
            readOnly
          />
        </div>

        <div>
          <label className="text-gray-400 text-sm">
            Altitude (m)
          </label>

          <input
            type="number"
            className="w-full mt-1 bg-[#1b2435] rounded-lg p-2"
            value={altitude}
            onChange={(e) => setAltitude(Number(e.target.value))}
          />
        </div>

        <div>
          <label className="text-gray-400 text-sm">
            Speed (m/s)
          </label>

          <input
            type="number"
            className="w-full mt-1 bg-[#1b2435] rounded-lg p-2"
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
          />
        </div>

        <div>
          <label className="text-gray-400 text-sm">
            Heading (°)
          </label>

          <input
            type="number"
            className="w-full mt-1 bg-[#1b2435] rounded-lg p-2"
            value={heading}
            onChange={(e) => setHeading(Number(e.target.value))}
          />
        </div>

        <div>
          <label className="text-gray-400 text-sm">
            Mission Command
          </label>

          <select
            className="w-full mt-1 bg-[#1b2435] rounded-lg p-2"
            value={command}
            onChange={(e) => setCommand(e.target.value)}
          >
            <option>WAYPOINT</option>
            <option>TAKEOFF</option>
            <option>LOITER</option>
            <option>LAND</option>
            <option>RTL</option>
          </select>
        </div>

        <button
          onClick={saveChanges}
          className="w-full bg-cyan-600 hover:bg-cyan-700 rounded-lg py-3 font-semibold"
        >
          Save Changes
        </button>

        <button
          onClick={() => {
            deleteWaypoint(selectedWaypoint.id);
            setSelectedWaypoint(null);
          }}
          className="w-full bg-red-600 hover:bg-red-700 rounded-lg py-3 font-semibold"
        >
          Delete Waypoint
        </button>

      </div>

    </div>
  );
}