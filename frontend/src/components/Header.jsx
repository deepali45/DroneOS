import "./Header.css";

export default function Header() {
  return (
    <header className="header">

      <div className="status-card">
        <span>🟢</span>
        <div>
          <small>CONNECTED</small>
          <h4>PX4 Autopilot</h4>
        </div>
      </div>

      <div className="status-card">
        <small>MISSION</small>
        <h4>ACTIVE</h4>
      </div>

      <div className="status-card">
        <small>DRONE ID</small>
        <h4>DRN-007</h4>
      </div>

      <div className="status-card">
        <small>MODE</small>
        <h4>GUIDED</h4>
      </div>

      <div className="status-card">
        <small>BATTERY</small>
        <h4>12.6V</h4>
      </div>

      <div className="status-card">
        <small>GPS</small>
        <h4>10 SAT</h4>
      </div>

      <div className="status-card">
        <small>TIME</small>
        <h4>{new Date().toLocaleTimeString()}</h4>
      </div>

    </header>
  );
}