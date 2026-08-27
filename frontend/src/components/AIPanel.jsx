import { useState } from "react";
import { useTelemetry } from "../context/TelemetryContext";

export default function AIPanel() {
  const telemetry = useTelemetry();

  const connected = telemetry?.connected;
  const battery = telemetry?.battery_voltage ?? 0;
  const gps = telemetry?.satellites ?? 0;
  const speed = telemetry?.ground_speed ?? 0;
  const altitude = telemetry?.altitude ?? 0;

  const [command, setCommand] = useState("");

  const messages = [
    {
      text: connected
        ? "Battery level is normal, mission operating normally."
        : "Drone connection lost.",
      time: "12:30:21",
      color: connected ? "green" : "red",
    },
    {
      text:
        speed > 8
          ? "Wind speed increasing ahead. Rerouting recommended."
          : "Wind conditions are stable.",
      time: "12:30:15",
      color: "yellow",
    },
    {
      text: `GPS accuracy high. ${gps} satellites connected.`,
      time: "12:30:10",
      color: "cyan",
    },
    {
      text: `Altitude ${altitude.toFixed(
        1
      )} m | Speed ${speed.toFixed(1)} m/s`,
      time: "12:29:55",
      color: "blue",
    },
    {
      text: `Battery ${battery.toFixed(
        2
      )} V. Estimated mission time updated.`,
      time: "12:29:45",
      color: "green",
    },
  ];

  return (
    <div className="bg-[#121826] border border-[#1f2937] rounded-xl p-3 h-full">

      {/* Header */}

      <div className="flex justify-between items-center mb-3">

        <div>
          <h2 className="text-sm uppercase tracking-wider font-semibold text-gray-200">
            AI Copilot
          </h2>

          <p className="text-[11px] text-gray-500">
            Autonomous Mission Assistant
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />

          <span className="text-xs text-green-400 font-medium">
            ONLINE
          </span>
        </div>

      </div>

      {/* Main */}

      <div className="grid grid-cols-12 gap-3">

        {/* AI Avatar */}

        <div className="col-span-3 flex flex-col items-center">

          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-cyan-500 to-blue-700 flex items-center justify-center text-4xl shadow-lg shadow-cyan-500/30">
            🤖
          </div>

          <div className="mt-2 text-center">

            <p className="text-sm font-semibold">
              Nexus AI
            </p>

            <p className="text-gray-500 text-xs">
              Mission Intelligence
            </p>

          </div>

        </div>

        {/* Feed */}

        <div className="col-span-6">

          <div className="bg-[#182233] rounded-lg h-40 overflow-y-auto p-3 space-y-2">

            {messages.map((msg, index) => (
              <div
                key={index}
                className="flex justify-between items-start"
              >

                <div className="flex gap-3">

                  <div
                    className={`w-2 h-2 rounded-full mt-2 ${
                      msg.color === "green"
                        ? "bg-green-400"
                        : msg.color === "yellow"
                        ? "bg-yellow-400"
                        : msg.color === "cyan"
                        ? "bg-cyan-400"
                        : msg.color === "blue"
                        ? "bg-blue-400"
                        : "bg-red-400"
                    }`}
                  />

                  <span className="text-gray-200 text-xs">
                    {msg.text}
                  </span>

                </div>

                <span className="text-gray-500 text-xs whitespace-nowrap">
                  {msg.time}
                </span>

              </div>
            ))}

          </div>

          {/* Command */}

          <div className="mt-2 flex">

            <input
              value={command}
              onChange={(e) => setCommand(e.target.value)}
              placeholder="Ask Copilot or Type Command..."
              className="flex-1 bg-[#182233] border border-[#27354a] rounded-l-lg px-3 py-2 text-sm outline-none"
            />

            <button className="bg-blue-600 hover:bg-blue-500 px-4 rounded-r-lg">
              ➜
            </button>

          </div>

        </div>

        {/* Suggestions */}

        <div className="col-span-3 flex flex-col gap-3">

          <div className="bg-[#182233] rounded-lg p-3">

            <p className="text-gray-400 text-sm">
              Suggested Action
            </p>

            <h3 className="text-white font-semibold mt-2">
              Reroute for Lower Wind
            </h3>

            <p className="text-green-400 text-sm mt-2">
              Save ~7% Battery
            </p>

            <button className="mt-3 w-full bg-blue-600 hover:bg-blue-500 rounded-lg py-2 font-semibold">
              APPLY
            </button>

          </div>

          <div className="bg-[#182233] rounded-lg p-2">

            <p className="text-gray-400 text-sm">
              Confidence Score
            </p>

            <div className="text-green-100 text-0.5xl font-bold mt-0.5">
              92%
            </div>

            <div className="w-full bg-gray-500 rounded-full h-1 mt-1">

              <div
                className="bg-green-500 h-1 rounded-full"
                style={{
                  width: "92%",
                }}
              />

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}