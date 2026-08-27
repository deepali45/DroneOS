import { Cpu, Wind, ShieldCheck, Orbit } from "lucide-react";
import { useTelemetry } from "../context/TelemetryContext";

export default function DigitalTwinPanel() {
  const data = useTelemetry();

  const heading = data?.heading ?? 0;
  const altitude = data?.altitude ?? 0;
  const speed = data?.ground_speed ?? 0;
  const battery = data?.battery_voltage ?? 0;

  return (
    <div className="bg-[#101826] border border-[#1b2433] rounded-xl p-4 h-[230px]">

      {/* Header */}

      <div className="flex justify-between items-center mb-2">

        <h2 className="text-xs font-semibold uppercase tracking-wider text-gray-200">
          Digital Twin Simulation
        </h2>

        <div className="flex items-center gap-1">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-[10px] text-green-400">
            LIVE
          </span>
        </div>

      </div>

      <div className="grid grid-cols-2 gap-3">

        {/* Drone */}

        <div>

          <div className="flex justify-center">

            <div
              className="text-5xl transition-all duration-500"
              style={{
                transform: `rotate(${heading}deg)`
              }}
            >
              ✈
            </div>

          </div>

          <div className="grid grid-cols-2 gap-y-1 mt-3 text-[11px]">

            <span className="text-gray-400">
              Alt
            </span>

            <span className="text-white text-right">
              {altitude.toFixed(1)} m
            </span>

            <span className="text-gray-400">
              Speed
            </span>

            <span className="text-white text-right">
              {speed.toFixed(1)} m/s
            </span>

            <span className="text-gray-400">
              Heading
            </span>

            <span className="text-white text-right">
              {heading}°
            </span>

            <span className="text-gray-400">
              Battery
            </span>

            <span className="text-green-400 text-right">
              {battery.toFixed(1)} V
            </span>

          </div>

        </div>

        {/* Simulation */}

        <div>

          <div className="space-y-2 text-[11px]">

            <div className="flex justify-between">
              <span className="flex items-center gap-1 text-gray-300">
                <Cpu size={12} />
                Physics
              </span>

              <span className="text-green-400">
                ACTIVE
              </span>
            </div>

            <div className="flex justify-between">
              <span className="flex items-center gap-1 text-gray-300">
                <Wind size={12} />
                Wind
              </span>

              <span className="text-green-400">
                ON
              </span>
            </div>

            <div className="flex justify-between">
              <span className="flex items-center gap-1 text-gray-300">
                <ShieldCheck size={12} />
                Collision
              </span>

              <span className="text-green-400">
                SAFE
              </span>
            </div>

            <div className="flex justify-between">
              <span className="flex items-center gap-1 text-gray-300">
                <Orbit size={12} />
                Sync
              </span>

              <span className="text-cyan-400">
                LIVE
              </span>
            </div>

          </div>

          <div className="mt-4">

            <div className="flex justify-between text-[10px] mb-2">

              <span className="text-gray-400">
                Simulation
              </span>

              <span className="text-green-400">
                74%
              </span>

            </div>

            <div className="h-1.5 bg-gray-700 rounded-full">

              <div className="h-1.5 bg-green-500 rounded-full w-3/4" />

            </div>

          </div>

          <button className="w-full mt-4 bg-blue-600 hover:bg-blue-500 rounded-md py-1.5 text-xs">
            Open 3D Simulation
          </button>

        </div>

      </div>

    </div>
  );
}