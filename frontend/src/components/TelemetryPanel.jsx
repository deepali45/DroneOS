import { useTelemetry } from "../context/TelemetryContext";

export default function TelemetryPanel() {
  const data = useTelemetry();

  if (!data) {
    return (
      <div className="bg-[#101826] border border-[#1b2433] rounded-xl p-3">
        <h2 className="text-lg font-semibold text-white mb-3">
          Live Telemetry
        </h2>

        <div className="text-sm text-gray-400">
          Waiting for telemetry...
        </div>
      </div>
    );
  }

  const items = [
    {
      label: "Altitude",
      value: `${Number(data.altitude).toFixed(1)} m`,
    },
    {
      label: "Ground Speed",
      value: `${Number(data.ground_speed).toFixed(2)} m/s`,
    },
    {
      label: "Heading",
      value: `${data.heading}°`,
    },
    {
      label: "Battery",
      value: `${Number(data.battery_voltage).toFixed(2)} V`,
    },
    {
      label: "GPS",
      value: data.satellites,
    },
    {
      label: "Mode",
      value: data.mode,
    },
    {
      label: "Latitude",
      value: Number(data.latitude).toFixed(5),
    },
    {
      label: "Longitude",
      value: Number(data.longitude).toFixed(5),
    },
    {
      label: "Connection",
      value: data.connected ? "CONNECTED" : "OFFLINE",
      color: data.connected
        ? "text-green-400"
        : "text-red-400",
    },
    {
      label: "Armed",
      value: data.armed ? "YES" : "NO",
      color: data.armed
        ? "text-green-400"
        : "text-gray-300",
    },
  ];

  return (
    <div className="bg-[#101826] border border-[#1b2433] rounded-xl p-3">

      {/* Header */}

      <h2 className="text-sm uppercase tracking-wider font-semibold text-gray-200 mb-3">
        Live Telemetry
      </h2>

      {/* Grid */}

      <div className="grid grid-cols-2 gap-x-5 gap-y-3">

        {items.map((item) => (

          <div key={item.label}>

            <p className="text-[10px] uppercase tracking-wider text-gray-500">
              {item.label}
            </p>

            <h3
              className={`mt-0.5 text-sm font-semibold ${
                item.color ?? "text-white"
              }`}
            >
              {item.value}
            </h3>

          </div>

        ))}

      </div>

    </div>
  );
}