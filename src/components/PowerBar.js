import React, { useState, useEffect, useRef, useCallback } from "react";
import "./PowerBar.css";

// PowerBar component renders the probability-based power bar with a moving slider
// Each segment's width is proportional to its probability
// The slider bounces left-to-right continuously until player clicks "Play Shot"
function PowerBar({ probabilities, onSliderStop, disabled }) {
  // sliderPosition tracks where the slider is (0 to 1)
  const [sliderPosition, setSliderPosition] = useState(0);
  // direction controls whether slider moves right (1) or left (-1)
  const directionRef = useRef(1);
  // animationRef stores the requestAnimationFrame ID so we can cancel it
  const animationRef = useRef(null);
  // isRunning tracks if the slider is currently moving
  const [isRunning, setIsRunning] = useState(false);
  // positionRef keeps a real-time reference of position for animation frame
  const positionRef = useRef(0);

  // Speed of slider movement (higher = faster)
  const SLIDER_SPEED = 0.008;

  // animateSlider moves the slider continuously back and forth
  const animateSlider = useCallback(() => {
    positionRef.current += SLIDER_SPEED * directionRef.current;

    // Bounce the slider when it hits the edges
    if (positionRef.current >= 1) {
      positionRef.current = 1;
      directionRef.current = -1;
    } else if (positionRef.current <= 0) {
      positionRef.current = 0;
      directionRef.current = 1;
    }

    setSliderPosition(positionRef.current);
    animationRef.current = requestAnimationFrame(animateSlider);
  }, []);

  // startSlider begins the slider animation
  const startSlider = useCallback(() => {
    if (!isRunning && !disabled) {
      setIsRunning(true);
      positionRef.current = 0;
      directionRef.current = 1;
      setSliderPosition(0);
      animationRef.current = requestAnimationFrame(animateSlider);
    }
  }, [isRunning, disabled, animateSlider]);

  // stopSlider freezes the slider and determines the outcome
  const stopSlider = useCallback(() => {
    if (isRunning) {
      // Cancel the animation
      cancelAnimationFrame(animationRef.current);
      setIsRunning(false);

      // Determine which probability segment the slider is in
      let cumulativeProbability = 0;
      for (let i = 0; i < probabilities.length; i++) {
        cumulativeProbability += probabilities[i].probability;
        if (positionRef.current <= cumulativeProbability) {
          // Found the segment - call the parent callback with the outcome
          onSliderStop(probabilities[i]);
          break;
        }
      }
    }
  }, [isRunning, probabilities, onSliderStop]);

  // Clean up animation when component unmounts
  useEffect(() => {
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  // Calculate cumulative positions for rendering segments
  const segments = [];
  let cumulativeWidth = 0;
  for (let i = 0; i < probabilities.length; i++) {
    segments.push({
      ...probabilities[i],
      startPosition: cumulativeWidth,
      width: probabilities[i].probability * 100,
    });
    cumulativeWidth += probabilities[i].probability * 100;
  }

  return (
    <div className="power-bar-container">
      <h3 className="power-bar-title">POWER BAR</h3>

      {/* The power bar with colored probability segments */}
      <div className="power-bar">
        {segments.map((segment, index) => (
          <div
            key={index}
            className="power-bar-segment"
            style={{
              width: `${segment.width}%`,
              backgroundColor: segment.color,
            }}
          >
            {segment.width >= 14 && (
              <span className="segment-label">{segment.label}</span>
            )}
          </div>
        ))}

        {/* The moving slider indicator */}
        <div
          className="power-bar-slider"
          style={{ left: `${sliderPosition * 100}%` }}
        >
          <div className="slider-arrow">▼</div>
          <div className="slider-line"></div>
        </div>
      </div>

      {/* Probability legend below the bar */}
      <div className="probability-scale">Total probability: 1.00</div>
      <div className="probability-legend">
        {segments.map((segment, index) => (
          <span key={index} className="prob-chip" style={{ borderColor: segment.color }}>
            {segment.label}: {Math.round(segment.probability * 100)}%
          </span>
        ))}
      </div>

      {/* Play Shot / Start buttons */}
      <div className="power-bar-controls">
        {!isRunning ? (
          <button
            className="play-btn start-btn"
            onClick={startSlider}
            disabled={disabled}
          >
            Start Ball
          </button>
        ) : (
          <button className="play-btn stop-btn" onClick={stopSlider}>
            Play Shot
          </button>
        )}
      </div>
    </div>
  );
}

export default PowerBar;
