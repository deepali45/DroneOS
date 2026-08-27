import {
  FaTachometerAlt,
  FaMapMarkedAlt,
  FaSatelliteDish,
  FaRobot,
  FaLayerGroup,
  FaCube,
  FaEye,
  FaChartLine,
  FaTools,
  FaCloudSun,
  FaClipboardList,
  FaCog,
} from "react-icons/fa";

const menus = [
  { name: "Dashboard", icon: <FaTachometerAlt /> },
  { name: "Mission Planner", icon: <FaMapMarkedAlt /> },
  { name: "Telemetry", icon: <FaSatelliteDish /> },
  { name: "AI Copilot", icon: <FaRobot /> },
  { name: "Fleet Manager", icon: <FaLayerGroup /> },
  { name: "Digital Twin", icon: <FaCube /> },
  { name: "Vision System", icon: <FaEye /> },
  { name: "Analytics", icon: <FaChartLine /> },
  { name: "Maintenance", icon: <FaTools /> },
  { name: "Weather", icon: <FaCloudSun /> },
  { name: "Logs & Reports", icon: <FaClipboardList /> },
  { name: "Settings", icon: <FaCog /> },
];

export default function Sidebar() {
  return (
    <div className="w-72 bg-[#0B1220] border-r border-slate-800 flex flex-col">

      {/* Logo */}

      <div className="p-7 border-b border-slate-800">

        <h1 className="text-4xl font-bold text-cyan-400">
          DroneOS
        </h1>

        <p className="text-gray-400 mt-1">
          Autonomous Drone Platform
        </p>

      </div>

      {/* Menu */}

      <div className="flex-1 overflow-y-auto py-5">

        {menus.map((item, index) => (

          <div
            key={index}
            className={`mx-3 mb-2 flex items-center gap-4 px-5 py-4 rounded-xl cursor-pointer transition-all duration-300
            ${
              index === 0
                ? "bg-blue-600 shadow-lg"
                : "hover:bg-[#16233A]"
            }`}
          >

            <div className="text-lg">{item.icon}</div>

            <span className="text-[17px]">
              {item.name}
            </span>

          </div>

        ))}

      </div>

      {/* Drone Status */}

      <div className="border-t border-slate-800 p-5">

        <h3 className="text-lg font-semibold">
          DRN-007
        </h3>

        <div className="flex items-center gap-2 mt-2">

          <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>

          <span className="text-green-400 font-semibold">
            HEALTHY
          </span>

        </div>

        <div className="mt-4 text-sm text-gray-400">

          Battery

          <div className="w-full bg-slate-700 rounded-full h-2 mt-2">

            <div className="bg-green-500 h-2 rounded-full w-4/5"></div>

          </div>

          <div className="mt-2 text-white">
            78%
          </div>

        </div>

      </div>

    </div>
  );
}