import {
  FaSatelliteDish,
  FaBatteryThreeQuarters,
  FaPlane,
  FaWifi,
} from "react-icons/fa";

import { MdGpsFixed } from "react-icons/md";
import { BsCircleFill } from "react-icons/bs";

export default function Topbar() {
  return (
    <div className="h-14 bg-[#0B1220] border-b border-slate-800 flex items-center justify-between px-5">

      {/* LEFT */}

      <div className="flex items-center gap-6">

        <div className="flex items-center gap-2">

          <BsCircleFill className="text-green-400 text-[8px] animate-pulse" />

          <div>

            <p className="text-[9px] uppercase text-gray-500">
              Connected
            </p>

            <h2 className="font-semibold text-sm">
              PX4 Autopilot
            </h2>

          </div>

        </div>

        <div>

          <p className="text-[9px] uppercase text-gray-500">
            Mission
          </p>

          <h2 className="text-sm font-semibold">
            ACTIVE
          </h2>

        </div>

        <div>

          <p className="text-[9px] uppercase text-gray-500">
            Drone ID
          </p>

          <h2 className="text-sm font-semibold">
            DRN-007
          </h2>

        </div>

      </div>

      {/* CENTER */}

      <div className="flex items-center gap-6">

        <div className="flex items-center gap-2">

          <FaPlane className="text-blue-400 text-sm" />

          <div>

            <p className="text-[9px] uppercase text-gray-500">
              Mode
            </p>

            <h2 className="text-sm font-semibold">
              GUIDED
            </h2>

          </div>

        </div>

        <div className="flex items-center gap-2">

          <FaBatteryThreeQuarters className="text-green-400 text-sm" />

          <div>

            <p className="text-[9px] uppercase text-gray-500">
              Battery
            </p>

            <h2 className="text-sm font-semibold">
              12.6V
            </h2>

          </div>

        </div>

        <div className="flex items-center gap-2">

          <MdGpsFixed className="text-cyan-400 text-sm" />

          <div>

            <p className="text-[9px] uppercase text-gray-500">
              GPS
            </p>

            <h2 className="text-sm font-semibold">
              10 SAT
            </h2>

          </div>

        </div>

      </div>

      {/* RIGHT */}

      <div className="flex items-center gap-5">

        <div className="flex items-center gap-1">

          <FaWifi className="text-green-400 text-xs" />

          <span className="text-xs">
            98%
          </span>

        </div>

        <div className="flex items-center gap-1">

          <FaSatelliteDish className="text-cyan-400 text-xs" />

          <span className="text-xs">
            Telemetry
          </span>

        </div>

        <div className="text-right">

          <p className="text-[9px] uppercase text-gray-500">
            Local Time
          </p>

          <h2 className="text-sm font-semibold">
            {new Date().toLocaleTimeString()}
          </h2>

        </div>

      </div>

    </div>
  );
}