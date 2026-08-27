export default function FleetPanel() {
  return (
    <div className="bg-[#101826] border border-[#1b2433] rounded-xl p-3 h-full">

      {/* Header */}

      <h2 className="text-sm uppercase tracking-wider font-semibold text-gray-200 mb-3">
        Fleet Overview
      </h2>

      {/* Drone */}

      <div className="bg-[#182233] rounded-lg p-3">

        <div className="flex justify-between items-center">

          <div>

            <h3 className="text-sm font-semibold text-white">
              DRONE-01
            </h3>

            <p className="text-[11px] text-gray-400">
              Active Mission
            </p>

          </div>

          <span className="w-2 h-2 rounded-full bg-green-500" />

        </div>

        <div className="mt-3 space-y-2">

          <div className="flex justify-between text-xs">
            <span className="text-gray-400">Battery</span>
            <span className="text-green-400">32%</span>
          </div>

          <div className="flex justify-between text-xs">
            <span className="text-gray-400">Mode</span>
            <span className="text-white">AUTO</span>
          </div>

          <div className="flex justify-between text-xs">
            <span className="text-gray-400">GPS</span>
            <span className="text-cyan-400">3D FIX</span>
          </div>

        </div>

      </div>

    </div>
  );
}