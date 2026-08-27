import { useEffect, useState } from "react";
import {
  Camera,
  Video,
  Mic,
  Maximize,
} from "lucide-react";

import {
  connectVideo,
  disconnectVideo,
} from "../services/videoSocket";

export default function VideoPanel() {

  const [frame, setFrame] = useState("");

  const [cameraStatus, setCameraStatus] = useState({
    connected: false,
    source: "NONE",
    message: "Searching for Drone Camera..."
  });

  useEffect(() => {

    connectVideo((packet) => {

      if (packet.type === "frame") {

        setFrame(packet.data);

        setCameraStatus({
          connected: true,
          source: "LIVE",
          message: ""
        });

      }

      if (packet.type === "status") {

        setFrame("");

        setCameraStatus(packet.data);

      }

    });

    return () => disconnectVideo();

  }, []);

  return (

    <div className="bg-[#0c111b] border border-[#1b2433] rounded-xl overflow-hidden">

      {/* Header */}

      <div className="px-3 py-2 border-b border-[#1f2937]">

        <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-200">
          Video & AI Vision
        </h2>

      </div>

      {/* Tabs */}

      <div className="flex border-b border-[#1f2937]">

        <button className="px-4 py-2 text-sm text-blue-400 border-b-2 border-blue-500">
          FPV Camera
        </button>

        <button className="px-4 py-2 text-sm text-gray-400 hover:text-white">
          Payload Camera
        </button>

      </div>

      {/* Body */}

     <div className="grid grid-cols-3 gap-2 p-2">

        {/* VIDEO */}

        <div className="col-span-2">

          <div className="relative h-[200px] rounded-lg overflow-hidden bg-black">

            {frame ? (

              <>
                <img
                  src={`data:image/jpeg;base64,${frame}`}
                  alt="Drone Camera"
                  className="w-full h-full object-cover"
                />

                {/* LIVE */}

                <div className="absolute top-3 right-3 flex gap-2">

                  <div className="bg-black/70 px-2 py-1 rounded text-xs">
                    1080P
                  </div>

                  <div className="bg-red-600 px-2 py-1 rounded text-xs animate-pulse">
                    LIVE
                  </div>

                </div>

              </>

            ) : (

              <div className="w-full h-full flex flex-col items-center justify-center text-center px-5">

                <Camera
                  size={70}
                  className="text-gray-500 mb-5"
                />

                <h2 className="text-2xl font-bold text-white">

                  Drone Camera Not Connected

                </h2>

                <p className="text-gray-400 mt-3">

                  {cameraStatus.message}

                </p>

                <div className="mt-8 bg-[#111827] rounded-lg p-4 w-full max-w-sm">

                  <h3 className="text-sm font-semibold text-blue-400 mb-3">
                    Supported Sources
                  </h3>

                  <div className="space-y-2 text-left text-gray-300 text-sm">

                    <p>🛰 SITL Camera</p>

                    <p>📡 RTSP / IP Camera</p>

                    <p>🎥 USB Drone Camera</p>

                    <p>📷 CSI Camera</p>

                  </div>

                </div>

              </div>

            )}

          </div>

          {/* Controls */}

          <div className="flex gap-2 mt-2">

            <button className="bg-[#131d2d] hover:bg-[#1c2940] p-2 rounded">
              <Camera size={18}/>
            </button>

            <button className="bg-[#131d2d] hover:bg-[#1c2940] p-2 rounded">
              <Video size={18}/>
            </button>

            <button className="bg-[#131d2d] hover:bg-[#1c2940] p-2 rounded">
              <Mic size={18}/>
            </button>

            <button className="bg-[#131d2d] hover:bg-[#1c2940] p-2 rounded">
              <Maximize size={18}/>
            </button>

          </div>

        </div>

        {/* AI PANEL */}

        <div className="bg-[#101827] rounded-lg p-4">

          <h3 className="text-xs uppercase text-gray-400 mb-4">

            AI Vision

          </h3>

          <div className="flex justify-center">

            <div className="w-28 h-28 rounded-full border-[8px] border-green-500 flex items-center justify-center">

              <div className="text-center">

                <div className="text-3xl font-bold">

                  {frame ? "0" : "--"}

                </div>

                <div className="text-xs text-gray-400">

                  Objects

                </div>

              </div>

            </div>

          </div>

          <div className="mt-6 space-y-2 text-sm">

            <div className="flex justify-between">

              <span className="text-red-400">
                Vehicles
              </span>

              <span>
                {frame ? "0" : "--"}
              </span>

            </div>

            <div className="flex justify-between">

              <span className="text-yellow-400">
                People
              </span>

              <span>
                {frame ? "0" : "--"}
              </span>

            </div>

            <div className="flex justify-between">

              <span className="text-green-400">
                Trees
              </span>

              <span>
                {frame ? "0" : "--"}
              </span>

            </div>

            <div className="flex justify-between">

              <span className="text-cyan-400">
                Power Lines
              </span>

              <span>
                {frame ? "0" : "--"}
              </span>

            </div>

            <div className="flex justify-between">

              <span className="text-orange-400">
                Animals
              </span>

              <span>
                {frame ? "0" : "--"}
              </span>

            </div>

          </div>

          <button
            disabled={!frame}
            className={`w-full mt-6 py-2 rounded text-sm transition ${
              frame
                ? "bg-blue-600 hover:bg-blue-500"
                : "bg-gray-700 cursor-not-allowed"
            }`}
          >

            View Full Analysis

          </button>

          <div className="mt-6 border-t border-[#1f2937] pt-4 text-xs text-gray-400">

            <p>

              <strong>Status:</strong>{" "}
              {cameraStatus.connected ? (
                <span className="text-green-400">
                  ONLINE
                </span>
              ) : (
                <span className="text-red-400">
                  OFFLINE
                </span>
              )}

            </p>

            <p className="mt-2">

              <strong>Source:</strong>{" "}
              {cameraStatus.source}

            </p>

          </div>

        </div>

      </div>

    </div>

  );

}