import React, { useState } from "react";

function Sidebar({ setRiskScore }) {
  const [rainfall, setRainfall] = useState(100);
  const [elevation, setElevation] = useState(20);
  const [population, setPopulation] = useState(60);

  const calculateRisk = () => {
    let score =
      rainfall * 0.4 +
      (100 - elevation) * 0.3 +
      population * 0.3;

    score = Math.max(0, Math.min(100, score));
    setRiskScore(score);
  };

  return (
    <div style={{
      width: "280px",
      background: "#ffffff",
      padding: "20px",
      boxShadow: "2px 0 8px rgba(0,0,0,0.1)"
    }}>
      <h3>Simulation Controls</h3>

      <label>Rainfall (mm)</label>
      <input type="range" min="0" max="300"
        value={rainfall}
        onChange={(e) => setRainfall(Number(e.target.value))}
      />

      <label>Elevation (m)</label>
      <input type="range" min="0" max="100"
        value={elevation}
        onChange={(e) => setElevation(Number(e.target.value))}
      />

      <label>Population Density</label>
      <input type="range" min="0" max="100"
        value={population}
        onChange={(e) => setPopulation(Number(e.target.value))}
      />

      <button
        onClick={calculateRisk}
        style={{
          marginTop: "15px",
          padding: "10px",
          width: "100%",
          backgroundColor: "#007bff",
          color: "white",
          border: "none",
          cursor: "pointer"
        }}
      >
        Calculate Risk
      </button>
    </div>
  );
}

export default Sidebar;