export default function AnalyticsPanel() {
  const battery = [100, 96, 92, 88, 84, 80, 75];
  const altitude = [20, 35, 42, 55, 60, 52, 48];

  return (
    <div className="bg-[#101826] border border-[#1b2433] rounded-xl p-3 h-full">

      {/* Header */}

      <div className="flex justify-between items-center mb-3">

        <h2 className="text-sm uppercase tracking-wider font-semibold text-gray-200">
          Telemetry Analytics
        </h2>

        <span className="text-[11px] text-gray-500">
          Last 5 min
        </span>

      </div>

      <div className="grid grid-cols-2 gap-4">

        {/* Battery */}

        <div className="bg-[#182233] rounded-lg p-3">

          <div className="flex justify-between mb-3">

            <span className="text-xs text-gray-400">
              Battery Trend
            </span>

            <span className="text-xs text-green-400">
              75%
            </span>

          </div>

          <div className="flex items-end justify-between h-420px">

            {battery.map((v, i) => (
              <div
                key={i}
                className="bg-green-500 rounded-t w-4"
                style={{
                  height: `${v * 0.8}px`,
                }}
              />
            ))}

          </div>

        </div>

        {/* Altitude */}

        <div className="bg-[#182233] rounded-lg p-3">

          <div className="flex justify-between mb-3">

            <span className="text-xs text-gray-400">
              Altitude
            </span>

            <span className="text-xs text-cyan-400">
              48 m
            </span>

          </div>

          <div className="flex items-end justify-between h-24">

            {altitude.map((v, i) => (
              <div
                key={i}
                className="bg-cyan-500 rounded-t w-4"
                style={{
                  height: `${v * 1.4}px`,
                }}
              />
            ))}

          </div>

        </div>

      </div>

      {/* Bottom Stats */}

      <div className="grid grid-cols-4 gap-3 mt-4">

        <div className="bg-[#182233] rounded-lg p-2 text-center">
          <div className="text-lg font-bold text-white">
            12.4
          </div>
          <div className="text-[10px] text-gray-400">
            KM
          </div>
        </div>

        <div className="bg-[#182233] rounded-lg p-2 text-center">
          <div className="text-lg font-bold text-green-400">
            28
          </div>
          <div className="text-[10px] text-gray-400">
            MIN
          </div>
        </div>

        <div className="bg-[#182233] rounded-lg p-2 text-center">
          <div className="text-lg font-bold text-cyan-400">
            18
          </div>
          <div className="text-[10px] text-gray-400">
            GPS
          </div>
        </div>

        <div className="bg-[#182233] rounded-lg p-2 text-center">
          <div className="text-lg font-bold text-yellow-400">
            AUTO
          </div>
          <div className="text-[10px] text-gray-400">
            MODE
          </div>
        </div>

      </div>

    </div>
  );
}