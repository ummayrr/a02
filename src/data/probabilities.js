// Probability distributions for each batting style
// Each outcome has an assigned probability, and the total sums to exactly 1.00
// The power bar segments are sized proportionally to these probabilities

const PROBABILITIES = {
  // Aggressive: high risk (40% wicket), high reward (15% six, 10% four)
  aggressive: [
    { outcome: "W", probability: 0.40, color: "#dc2626", label: "Wicket" },
    { outcome: "0", probability: 0.10, color: "#16a34a", label: "0" },
    { outcome: "1", probability: 0.10, color: "#eab308", label: "1" },
    { outcome: "2", probability: 0.10, color: "#f97316", label: "2" },
    { outcome: "3", probability: 0.05, color: "#ea580c", label: "3" },
    { outcome: "4", probability: 0.10, color: "#8b5cf6", label: "4" },
    { outcome: "6", probability: 0.15, color: "#6d28d9", label: "6" },
  ],

  // Defensive: lower risk (15% wicket), lower reward (5% six, 5% four)
  defensive: [
    { outcome: "W", probability: 0.15, color: "#dc2626", label: "Wicket" },
    { outcome: "0", probability: 0.30, color: "#16a34a", label: "0" },
    { outcome: "1", probability: 0.25, color: "#eab308", label: "1" },
    { outcome: "2", probability: 0.15, color: "#f97316", label: "2" },
    { outcome: "3", probability: 0.05, color: "#ea580c", label: "3" },
    { outcome: "4", probability: 0.05, color: "#8b5cf6", label: "4" },
    { outcome: "6", probability: 0.05, color: "#6d28d9", label: "6" },
  ],
};

// Commentary messages for each type of outcome (bonus feature)
// At least 3 messages per outcome type, randomly selected after each ball
const COMMENTARY = {
  W: [
    "BOWLED! The stumps are shattered! What a delivery!",
    "CAUGHT! The fielder takes a brilliant catch!",
    "OUT! The batsman has to walk back to the pavilion!",
    "WICKET! That's a big breakthrough for the bowler!",
  ],
  0: [
    "Dot ball. Good tight bowling, no run scored.",
    "Defended well, but no run on that one.",
    "The batsman blocks it solidly. No run.",
  ],
  1: [
    "Pushed into the gap for a quick single!",
    "Smart running between the wickets! One run.",
    "Tapped to the off side, they take a single.",
  ],
  2: [
    "Nicely placed! They come back for two runs!",
    "Good running! Two runs added to the total.",
    "Driven through the gap, and they pick up a couple!",
  ],
  3: [
    "Excellent placement! Three runs taken!",
    "They run hard and get three! Great effort!",
    "Three runs! The fielder couldn't cut that off in time.",
  ],
  4: [
    "FOUR! Smashed through the covers! Beautiful shot!",
    "BOUNDARY! That races away to the fence!",
    "FOUR RUNS! Perfectly timed drive to the boundary!",
  ],
  6: [
    "SIX! That's gone miles into the crowd! Massive hit!",
    "MAXIMUM! Over the rope and into the stands!",
    "SIX RUNS! What a magnificent shot! Out of the ground!",
    "That's HUGE! A towering six over long-on!",
  ],
};

export { PROBABILITIES, COMMENTARY };
