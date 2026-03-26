import React from "react";
import "./BattingStyle.css";

// BattingStyle component lets the user pick Aggressive or Defensive batting
// Aggressive = higher risk (more wickets) but higher reward (more boundaries)
// Defensive = lower risk but fewer big shots
function BattingStyle({ battingStyle, onStyleChange, disabled }) {
  return (
    <div className="batting-style">
      <h3 className="batting-style-title">Batting Style</h3>
      <div className="batting-style-buttons">
        <button
          className={`style-btn aggressive-btn ${
            battingStyle === "aggressive" ? "active" : ""
          }`}
          onClick={() => onStyleChange("aggressive")}
          disabled={disabled}
        >
          Aggressive
        </button>
        <button
          className={`style-btn defensive-btn ${
            battingStyle === "defensive" ? "active" : ""
          }`}
          onClick={() => onStyleChange("defensive")}
          disabled={disabled}
        >
          Defensive
        </button>
      </div>
      <p className="style-description">
        {battingStyle === "aggressive"
          ? "High risk, high reward! More boundaries but higher chance of getting out."
          : "Play it safe. Fewer big shots but much lower wicket chance."}
      </p>
    </div>
  );
}

export default BattingStyle;
