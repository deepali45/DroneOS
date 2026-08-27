import { useMission } from "../context/MissionContext";

export default function WaypointPanel() {
  const {
    selectedWaypoint,
    updateWaypoint,
    deleteWaypoint,
    setSelectedWaypoint,
  } = useMission();

  if (!selectedWaypoint) return null;

  return (
    <div className="absolute top-24 right-5 z-[9999] w-72 bg-[#121826] border border-gray-700 rounded-xl p-4 text-white shadow-xl">

      <h3 className="text-lg font-bold mb-3">
        Waypoint {selectedWaypoint.number}
      </h3>

      <div className="space-y-3">

        <div>
          <label className="text-gray-400 text-sm">
            Latitude
          </label>

          <input
            disabled
            value={selectedWaypoint.lat.toFixed(6)}
            className="w-full bg-[#1f2937] p-2 rounded"
          />
        </div>

        <div>
          <label className="text-gray-400 text-sm">
            Longitude
          </label>

          <input
            disabled
            value={selectedWaypoint.lng.toFixed(6)}
            className="w-full bg-[#1f2937] p-2 rounded"
          />
        </div>

        <div>
          <label className="text-gray-400 text-sm">
            Altitude (m)
          </label>

          <input
            type="number"
            value={selectedWaypoint.altitude}
            onChange={(e) =>
              updateWaypoint(
                selectedWaypoint.id,
                selectedWaypoint.lat,
                selectedWaypoint.lng,
                Number(e.target.value)
              )
            }
            className="w-full bg-[#1f2937] p-2 rounded"
          />
        </div>

        <button
          onClick={() => {
            deleteWaypoint(selectedWaypoint.id);
            setSelectedWaypoint(null);
          }}
          className="w-full bg-red-600 py-2 rounded"
        >
          Delete Waypoint
        </button>

      </div>
    </div>
  );
}