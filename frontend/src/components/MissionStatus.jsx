import { useTelemetry } from "../context/TelemetryContext";
import { useMission } from "../context/MissionContext";

export default function MissionStatus() {
  const telemetry = useTelemetry();
  const { waypoints } = useMission();

  const currentWP = telemetry?.current_waypoint ?? 0;

  const progress =
    waypoints.length === 0
      ? 0
      : Math.min((currentWP / waypoints.length) * 100, 100);

  return (
    <div className="bg-[#121826] border border-[#1f2937] rounded-xl p-5 h-full flex flex-col">

      {/* Header */}
      <h2 className="text-0xl font-bold text-white mb-0">
        Mission Status
      </h2>

      {/* Mission Info */}
      <div className="space-y-0 text-sm">

        <div className="flex justify-between">
          <span className="text-gray-400">Mission ID</span>

          <span className="text-white font-semibold">
            DRN-007
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-400">Status</span>

          <span
            className={`font-semibold ${
              telemetry?.connected
                ? "text-green-400"
                : "text-red-400"
            }`}
          >
            {telemetry?.connected
              ? "ACTIVE"
              : "OFFLINE"}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-400">
            Flight Mode
          </span>

          <span className="text-cyan-400">
            {telemetry?.mode || "UNKNOWN"}
          </span>
        </div>

      </div>

      {/* Divider */}

      <div className="border-t border-gray-700 my-1" />

      {/* Objective */}

      <div className="mb-0">

        <p className="text-gray-400 text-sm mb-0">
          Objective
        </p>

        <p className="text-white text-sm">
          Autonomous waypoint mission.
        </p>

      </div>

      {/* Statistics */}

      <div className="grid grid-cols-2 gap-y-4 text-sm mb-0">

        <div>
          <p className="text-gray-400">
            Total Waypoints
          </p>

          <p className="text-white font-semibold">
            {waypoints.length}
          </p>
        </div>

        <div>
          <p className="text-gray-400">
            Current Waypoint
          </p>

          <p className="text-cyan-400 font-semibold">
            {currentWP}
          </p>
        </div>

        <div>
          <p className="text-gray-400">
            Battery
          </p>

          <p className="text-green-400 font-semibold">
            {telemetry?.battery_voltage
              ? `${telemetry.battery_voltage.toFixed(2)} V`
              : "--"}
          </p>
        </div>

        <div>
          <p className="text-gray-400">
            Mission Progress
          </p>

          <p className="text-white font-semibold">
            {progress.toFixed(0)}%
          </p>
        </div>

      </div>

      {/* Progress */}

      <div className="mb-0">

        <div className="w-full h-0.5 rounded-full bg-[#374151] overflow-hidden">
         <div
          className="h-full bg-green-500 rounded-full"
          style={{ width: "50%" }}
        />
        </div>

      </div>

      {/* Mission Steps */}

      <div className="flex-1">

        <p className="text-gray-400 text-sm mb-0">
          Mission Steps
        </p>

        <div className="space-y-0.5">

          <div className="flex justify-between">
            <span className="text-green-400">
              ✓ Takeoff
            </span>

            <span className="text-green-400 text-xs">
              COMPLETED
            </span>
          </div>

          {waypoints.map((wp) => {
            const completed = wp.number < currentWP;
            const current = wp.number === currentWP;

            return (
              <div
                key={wp.id}
                className="flex justify-between"
              >
                <span
                  className={
                    completed
                      ? "text-green-400"
                      : current
                      ? "text-cyan-400"
                      : "text-gray-300"
                  }
                >
                  {completed
                    ? "✓"
                    : current
                    ? "►"
                    : "○"}{" "}
                  Waypoint {wp.number}
                </span>

                <span
                  className={`text-xs ${
                    completed
                      ? "text-green-400"
                      : current
                      ? "text-cyan-400"
                      : "text-gray-500"
                  }`}
                >
                  {completed
                    ? "DONE"
                    : current
                    ? "CURRENT"
                    : "PENDING"}
                </span>
              </div>
            );
          })}

          <div className="flex justify-between">
            <span className="text-gray-400">
              ○ Return Home
            </span>

            <span className="text-gray-500 text-xs">
              PENDING
            </span>
          </div>

        </div>

      </div>

      {/* Abort Button */}

      <button
        className="mt-0 w-full bg-red-700 hover:bg-red-600 transition rounded-lg py-0 font-semibold">
             Abort Mission
      </button>

    </div>
  );
}