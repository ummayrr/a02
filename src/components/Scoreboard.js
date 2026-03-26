import React from "react";
import "./Scoreboard.css";

// Scoreboard component displays the current match statistics
// Shows runs/wickets, strike rate, overs bowled, and the best shot
function Scoreboard({ runs, wickets, balls, bestShot }) {
  // Calculate overs in cricket format (e.g., 1.3 means 1 over and 3 balls)
  const oversCompleted = Math.floor(balls / 6);
  const ballsInOver = balls % 6;
  const oversDisplay = `${oversCompleted}.${ballsInOver}`;

  // Strike rate = (runs / balls) * 100, show 0 if no balls bowled yet
  const strikeRate = balls > 0 ? ((runs / balls) * 100).toFixed(2) : "0.00";

  return (
    <div className="scoreboard">
      <h3 className="scoreboard-title">SCOREBOARD</h3>
      <div className="scoreboard-grid">
        <div className="scoreboard-item">
          <span className="scoreboard-label">Runs/Wkt</span>
          <span className="scoreboard-value">
            {runs}/{wickets}
          </span>
        </div>
        <div className="scoreboard-item">
          <span className="scoreboard-label">Strike Rate</span>
          <span className="scoreboard-value">{strikeRate}</span>
        </div>
        <div className="scoreboard-item">
          <span className="scoreboard-label">Overs</span>
          <span className="scoreboard-value">{oversDisplay}</span>
        </div>
        <div className="scoreboard-item">
          <span className="scoreboard-label">Best</span>
          <span className="scoreboard-value">{bestShot}</span>
        </div>
      </div>
    </div>
  );
}

export default Scoreboard;
