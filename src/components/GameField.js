import React from "react";
import "./GameField.css";

// GameField component renders the 2D cricket field from a SIDE-ON TV broadcast view
// Features: stadium/crowd background, city skyline, batsman at crease, ball animation,
// colored run indicators on sides, and scoreboard overlay
function GameField({
  gamePhase,
  lastOutcome,
  runs,
  wickets,
  balls,
  bestShot,
}) {
  // Calculate overs display
  const oversCompleted = Math.floor(balls / 6);
  const ballsInOver = balls % 6;
  const oversDisplay = `${oversCompleted}.${ballsInOver}`;
  const strikeRate = balls > 0 ? ((runs / balls) * 100).toFixed(2) : "0.00";

  return (
    <div className="game-field">
      {/* ===== SKY with gradient and city skyline ===== */}
      <div className="sky">
        <div className="skyline">
          {/* City building silhouettes */}
          <div className="building b1"></div>
          <div className="building b2"></div>
          <div className="building b3"></div>
          <div className="building b4"></div>
          <div className="building b5"></div>
          <div className="building b6"></div>
          <div className="building b7"></div>
          <div className="building b8"></div>
          <div className="building b9"></div>
          <div className="building b10"></div>
        </div>
      </div>

      {/* ===== STADIUM CROWD AREA ===== */}
      <div className="stadium-area">
        <div className="crowd-section crowd-upper"></div>
        <div className="crowd-section crowd-lower"></div>
        <div className="stadium-fence"></div>
      </div>

      {/* ===== GREEN OUTFIELD ===== */}
      <div className="outfield">
        {/* The pitch strip (side-on perspective) */}
        <div className="pitch-area">
          <div className="pitch-strip"></div>

          {/* Crease line */}
          <div className="crease-line"></div>

          {/* Stumps at batsman's end */}
          <div className="wicket-stumps">
            <div className="stump-stick"></div>
            <div className="stump-stick"></div>
            <div className="stump-stick"></div>
            <div className="bail"></div>
          </div>

          {/* Batsman - side-on view */}
          <div
            className={`batsman ${
              gamePhase === "result" ? "batsman-swing" : ""
            } ${
              gamePhase === "result" && lastOutcome?.outcome === "W"
                ? "batsman-out"
                : ""
            }`}
          >
            <div className="batsman-figure">
              {/* Helmet */}
              <div className="bat-helmet"></div>
              {/* Body */}
              <div className="bat-body"></div>
              {/* Legs */}
              <div className="bat-legs">
                <div className="bat-leg bat-front-leg"></div>
                <div className="bat-leg bat-back-leg"></div>
              </div>
              {/* Pads */}
              <div className="bat-pads">
                <div className="bat-pad bat-front-pad"></div>
                <div className="bat-pad bat-back-pad"></div>
              </div>
              {/* Bat */}
              <div className="cricket-bat"></div>
            </div>
          </div>

          {/* Ball */}
          <div
            className={`cricket-ball ${
              gamePhase === "bowling" ? "ball-bowling" : ""
            } ${gamePhase === "result" ? "ball-hit" : ""}`}
          >
            <div className="ball-sphere"></div>
          </div>
        </div>
      </div>

      {/* ===== FOREGROUND - bottom grass strip ===== */}
      <div className="foreground-grass"></div>

      {/* ===== SCOREBOARD OVERLAY (top-right) ===== */}
      <div className="scoreboard-overlay">
        <div className="score-row">
          <span className="score-label">Runs/Wkt</span>
          <span className="score-val">
            {runs}/{wickets}
          </span>
        </div>
        <div className="score-row">
          <span className="score-label">StrikeRate</span>
          <span className="score-val">{strikeRate}</span>
        </div>
        <div className="score-row">
          <span className="score-label">Overs</span>
          <span className="score-val">{oversDisplay}</span>
        </div>
        <div className="score-row">
          <span className="score-label">Best</span>
          <span className="score-val">{bestShot}</span>
        </div>
      </div>

      {/* ===== LEFT SIDE BOUNDARY INDICATORS (no text) ===== */}
      <div className="run-indicators left-indicators">
        <div className="run-ind ri-zero"></div>
        <div className="run-ind ri-four"></div>
        <div className="run-ind ri-six"></div>
        <div className="run-ind ri-out"></div>
      </div>

      {/* ===== RIGHT SIDE BOUNDARY INDICATORS (no text) ===== */}
      <div className="run-indicators right-indicators">
        <div className="run-ind ri-zero"></div>
        <div className="run-ind ri-four"></div>
        <div className="run-ind ri-six"></div>
        <div className="run-ind ri-out"></div>
      </div>

      {/* ===== TOP BOUNDARY INDICATORS (no text) ===== */}
      <div className="top-indicators">
        <div className="top-ind ti-zero"></div>
        <div className="top-ind ti-out"></div>
        <div className="top-ind ti-zero"></div>
        <div className="top-ind ti-out"></div>
      </div>

      {/* ===== OUTCOME FLASH ===== */}
      {gamePhase === "result" && lastOutcome && (
        <div
          className={`outcome-flash ${
            lastOutcome.outcome === "W" ? "flash-wicket" : "flash-runs"
          }`}
        >
          <span>
            {lastOutcome.outcome === "W"
              ? "WICKET!"
              : lastOutcome.outcome === "0"
              ? "DOT BALL"
              : `${lastOutcome.outcome} RUNS!`}
          </span>
        </div>
      )}
    </div>
  );
}

export default GameField;
