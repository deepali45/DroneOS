import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

import MapPanel from "../components/MapPanel";
import VideoPanel from "../components/VideoPanel";

import AIPanel from "../components/AIPanel";
import TelemetryPanel from "../components/TelemetryPanel";

import MissionStatus from "../components/MissionStatus";
import AnalyticsPanel from "../components/AnalyticsPanel";
import FleetPanel from "../components/FleetPanel";
import DigitalTwinPanel from "../components/DigitalTwinPanel";

export default function Dashboard() {
  return (
    <div className="h-screen flex bg-[#070b12] text-white">

      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">

        <Topbar />

        <div className="flex-1 overflow-y-auto p-3">

          <div className="grid grid-cols-12 gap-3">

            {/* LEFT */}
            <div className="col-span-7 flex flex-col gap-3">

              {/* MAP */}
              <div className="h-[370px]">
                <MapPanel />
              </div>

              {/* AI */}
              <div className="h-[330px]">
                <AIPanel />
              </div>

              {/* Bottom */}
              <div className="grid grid-cols-12 gap-2">

                <div className="col-span-6 h-[350px]">
                  <MissionStatus />
                </div>

                <div className="col-span-6 h-[330px]">
                  <AnalyticsPanel />
                </div>

              </div>

            </div>

            {/* RIGHT */}
            <div className="col-span-5 flex flex-col gap-25">

              <div className="h-[250px]">
                <VideoPanel />
              </div>

              <div className="h-[200px]">
                <TelemetryPanel />
              </div>

              <div className="h-[140px]">
                <DigitalTwinPanel />
              </div>

              <div className="h-[220px]">
                <FleetPanel />
              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}