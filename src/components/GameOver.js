import React from "react";
import "./GameOver.css";

// GameOver component shows the final match summary when the game ends
// Displayed when all wickets are lost or all overs are completed
// Includes a "Play Again" button to restart the game
function GameOver({ runs, wickets, balls, onRestart }) {
  // Calculate final stats
  const oversCompleted = Math.floor(balls / 6);
  const ballsInOver = balls % 6;
  const oversDisplay = `${oversCompleted}.${ballsInOver}`;
  const strikeRate = balls > 0 ? ((runs / balls) * 100).toFixed(2) : "0.00";

  // Determine how the game ended
  const allOut = wickets >= 2;

  return (
    <div className="game-over-overlay">
      <div className="game-over-card">
        <h2 className="game-over-title">Match Over</h2>

        <p className="game-over-reason">
          {allOut ? "All wickets lost!" : "All overs completed!"}
        </p>

        <div className="final-stats">
          <div className="final-stat">
            <span className="final-stat-value">{runs}</span>
            <span className="final-stat-label">Total Runs</span>
          </div>
          <div className="final-stat">
            <span className="final-stat-value">{wickets}</span>
            <span className="final-stat-label">Wickets</span>
          </div>
          <div className="final-stat">
            <span className="final-stat-value">{oversDisplay}</span>
            <span className="final-stat-label">Overs</span>
          </div>
          <div className="final-stat">
            <span className="final-stat-value">{strikeRate}</span>
            <span className="final-stat-label">Strike Rate</span>
          </div>
        </div>

        {/* Performance message based on score */}
        <p className="performance-message">
          {runs >= 30
            ? "Outstanding batting performance!"
            : runs >= 20
            ? "Great innings! Well played!"
            : runs >= 10
            ? "Decent effort. Keep practicing!"
            : "Better luck next time!"}
        </p>

        <button className="restart-btn" onClick={onRestart}>
          Play Again
        </button>
      </div>
    </div>
  );
}

export default GameOver;
