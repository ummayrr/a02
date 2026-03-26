import React from "react";
import "./Commentary.css";

// Commentary component displays dynamic commentary after each ball
// Shows context-based messages that are randomly selected per outcome type
function Commentary({ text, lastOutcome }) {
  // Don't show anything if there's no commentary yet
  if (!text) return null;

  return (
    <div
      className={`commentary ${
        lastOutcome === "W" ? "commentary-wicket" : ""
      } ${
        lastOutcome === "4" || lastOutcome === "6"
          ? "commentary-boundary"
          : ""
      }`}
    >
      <span className="commentary-icon">Live</span>
      <p className="commentary-text">{text}</p>
    </div>
  );
}

export default Commentary;
