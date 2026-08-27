import ReactDOM from "react-dom/client";

import App from "./App";

import "./index.css";

import { TelemetryProvider } from "./context/TelemetryContext";
import { MissionProvider } from "./context/MissionContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <TelemetryProvider>
    <MissionProvider>
      <App />
    </MissionProvider>
  </TelemetryProvider>
);