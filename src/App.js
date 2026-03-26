import React, { useState, useCallback } from "react";
import "./App.css";
import GameField from "./components/GameField";
import PowerBar from "./components/PowerBar";
import BattingStyle from "./components/BattingStyle";
import Commentary from "./components/Commentary";
import GameOver from "./components/GameOver";
import { PROBABILITIES, COMMENTARY } from "./data/probabilities";

// Game configuration constants
const MAX_WICKETS = 2; // Total wickets before game ends
const MAX_BALLS = 12; // Total balls (2 overs x 6 balls)

function App() {
  // -------- Game State (managed with useState hooks) --------
  const [runs, setRuns] = useState(0); // Total runs scored
  const [wickets, setWickets] = useState(0); // Wickets fallen
  const [balls, setBalls] = useState(0); // Balls bowled
  const [bestShot, setBestShot] = useState(0); // Highest runs on a single ball
  const [battingStyle, setBattingStyle] = useState("aggressive"); // Current style
  const [gamePhase, setGamePhase] = useState("idle"); // idle | bowling | result | over
  const [lastOutcome, setLastOutcome] = useState(null); // Result of last ball
  const [commentary, setCommentary] = useState(""); // Current commentary text

  // Check if the game is over (all wickets lost or all overs completed)
  const isGameOver = wickets >= MAX_WICKETS || balls >= MAX_BALLS;

  // Get the probability distribution based on current batting style
  const currentProbabilities = PROBABILITIES[battingStyle];

  // -------- Helper: get random commentary for an outcome --------
  const getRandomCommentary = useCallback((outcome) => {
    const messages = COMMENTARY[outcome];
    const randomIndex = Math.floor(Math.random() * messages.length);
    return messages[randomIndex];
  }, []);

  // -------- Handle when the slider is stopped (shot is played) --------
  const handleSliderStop = useCallback(
    (segment) => {
      // Start bowling animation
      setGamePhase("bowling");

      // After bowling animation (1s), show the result
      setTimeout(() => {
        const outcome = segment.outcome;
        const runsScored = outcome === "W" ? 0 : parseInt(outcome);

        // Set the last outcome for display
        setLastOutcome({ outcome, label: segment.label });

        // Update score or wickets
        if (outcome !== "W") {
          setRuns((prev) => prev + runsScored);
          if (runsScored > 0) {
            setBestShot((prev) => Math.max(prev, runsScored));
          }
        } else {
          setWickets((prev) => prev + 1);
        }

        // Increment balls bowled
        setBalls((prev) => prev + 1);

        // Set commentary
        setCommentary(getRandomCommentary(outcome));

        // Show result phase (triggers batting animation)
        setGamePhase("result");

        // After 2s, return to idle
        setTimeout(() => {
          setGamePhase("idle");
          setLastOutcome(null);
        }, 2000);
      }, 1000);
    },
    [getRandomCommentary]
  );

  // -------- Handle batting style change --------
  const handleStyleChange = useCallback((style) => {
    setBattingStyle(style);
  }, []);

  // -------- Reset the entire game --------
  const resetGame = useCallback(() => {
    setRuns(0);
    setWickets(0);
    setBalls(0);
    setBestShot(0);
    setBattingStyle("aggressive");
    setGamePhase("idle");
    setLastOutcome(null);
    setCommentary("");
  }, []);

  // Is the game currently animating?
  const isPlaying = gamePhase === "bowling" || gamePhase === "result";

  return (
    <div className="app">
      {/* Game title */}
      <header className="app-header">
        <h1 className="app-title">Cricket Batting Game</h1>
      </header>

      {/* Main game field (full width, side-on view) */}
      <GameField
        gamePhase={gamePhase}
        lastOutcome={lastOutcome}
        runs={runs}
        wickets={wickets}
        balls={balls}
        bestShot={bestShot}
      />

      {/* Commentary below the field */}
      <Commentary text={commentary} lastOutcome={lastOutcome?.outcome} />

      {/* Controls row: batting style + power bar + balls remaining */}
      <div className="controls-row">
        <BattingStyle
          battingStyle={battingStyle}
          onStyleChange={handleStyleChange}
          disabled={isPlaying || isGameOver}
        />
        <PowerBar
          probabilities={currentProbabilities}
          onSliderStop={handleSliderStop}
          disabled={isPlaying || isGameOver}
        />
        <div className="ball-counter">
          <span className="ball-counter-label">Balls Left</span>
          <span className="ball-counter-value">{MAX_BALLS - balls}</span>
        </div>
      </div>

      {/* Game Over overlay */}
      {isGameOver && (
        <GameOver
          runs={runs}
          wickets={wickets}
          balls={balls}
          onRestart={resetGame}
        />
      )}
    </div>
  );
}

export default App;
