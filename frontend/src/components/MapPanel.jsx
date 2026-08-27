import { useMission } from "../context/MissionContext";
import MissionMap from "./MissionMap";
import {
  Search,
  Layers3,
  Settings2,
  Camera,
} from "lucide-react";

export default function MapPanel() {
  const {
    addingWaypoint,
    setAddingWaypoint,
    clearMission,
  } = useMission();

  return (
    <div className="h-full flex flex-col bg-[#0c111b] border border-[#1b2433] rounded-xl overflow-hidden">

      {/* ================= HEADER ================= */}

      <div className="h-10 shrink-0 flex items-center justify-between px-4 border-b border-[#1f2937]">

        <h2 className="text-[12px] font-semibold tracking-wide uppercase text-gray-200">
          Live 3D Map & Mission Overview
        </h2>

        <div className="flex gap-1">

          <button className="w-7 h-7 flex items-center justify-center rounded bg-[#101827] hover:bg-[#1b2433]">
            <Search size={14} />
          </button>

          <button className="w-7 h-7 flex items-center justify-center rounded bg-[#101827] hover:bg-[#1b2433]">
            <Layers3 size={14} />
          </button>

          <button className="w-7 h-7 flex items-center justify-center rounded bg-[#101827] hover:bg-[#1b2433]">
            <Settings2 size={14} />
          </button>

          <button className="w-7 h-7 flex items-center justify-center rounded bg-[#101827] hover:bg-[#1b2433]">
            <Camera size={14} />
          </button>

        </div>

      </div>

      {/* ================= TOOLBAR ================= */}

      <div className="h-10 shrink-0 flex items-center justify-between px-3 bg-[#101827] border-b border-[#1b2433]">

        <div className="flex gap-2">

          <button
            onClick={() => setAddingWaypoint(true)}
            className={`px-3 py-1 rounded text-[11px] font-medium transition ${
              addingWaypoint
                ? "bg-green-600"
                : "bg-blue-600 hover:bg-blue-500"
            }`}
          >
            + Waypoint
          </button>

          <button
            onClick={clearMission}
            className="px-3 py-1 rounded text-[11px] bg-red-600 hover:bg-red-500"
          >
            Clear
          </button>

        </div>

        <button className="px-3 py-1 rounded text-[11px] bg-[#1b2433] hover:bg-[#283548]">
          Center
        </button>

      </div>

      {/* ================= MAP ================= */}

      <div className="relative flex-1 min-h-0">

        <MissionMap />

        {/* Wind */}

        <div className="absolute top-3 left-3 bg-[#111827ef] border border-[#374151] rounded-lg px-3 py-2 z-[1000]">

          <p className="text-[9px] uppercase text-gray-400">
            Wind
          </p>

          <p className="text-sm font-bold">
            12 km/h
          </p>

          <p className="text-[10px] text-gray-300">
            NW
          </p>

        </div>

        {/* 3D */}

        <button className="absolute top-3 right-3 bg-[#111827] border border-[#374151] rounded-md px-3 py-1 text-[11px] z-[1000] hover:bg-[#1b2433]">
          3D
        </button>

        {/* ================= Bottom Status ================= */}

        <div className="absolute bottom-0 left-0 right-0 bg-[#0b1220ee] backdrop-blur border-t border-[#1f2937] z-[1000]">

          <div className="grid grid-cols-6 gap-3 px-4 py-2">

            <div>
              <p className="text-[9px] uppercase text-gray-500">
                Distance
              </p>

              <p className="text-sm font-semibold">
                12.45 km
              </p>
            </div>

            <div>
              <p className="text-[9px] uppercase text-gray-500">
                Est Time
              </p>

              <p className="text-sm">
                18:42
              </p>
            </div>

            <div>
              <p className="text-[9px] uppercase text-gray-500">
                ETA
              </p>

              <p className="text-sm">
                12:49 UTC
              </p>
            </div>

            <div>
              <p className="text-[9px] uppercase text-gray-500">
                Battery
              </p>

              <p className="text-sm font-semibold text-green-400">
                32%
              </p>
            </div>

            <div>
              <p className="text-[9px] uppercase text-gray-500">
                Waypoints
              </p>

              <p className="text-sm">
                5
              </p>
            </div>

            <div>

              <div className="flex justify-between text-[9px] uppercase text-gray-500">

                <span>Mission</span>

                <span>62%</span>

              </div>

              <div className="mt-1 h-1.5 rounded-full bg-gray-700">

                <div className="h-full w-2/3 rounded-full bg-green-500"></div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}