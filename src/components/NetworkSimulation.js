import React, { useState } from "react";

function NetworkSimulation({ riskScore, setPriority }) {
  const [capacity, setCapacity] = useState(50);

  const evaluate = () => {
    if (capacity < 50 && riskScore > 60) {
      setPriority("Top Priority – Immediate Transmission");
    } else if (riskScore > 40) {
      setPriority("Secondary Priority");
    } else {
      setPriority("Low Priority");
    }
  };

  return (
    <div style={{
      background: "#fff",
      padding: "20px",
      marginBottom: "20px"
    }}>
      <h2>Network Simulation</h2>

      <label>Network Capacity (%)</label>
      <input
        type="range"
        min="10"
        max="100"
        value={capacity}
        onChange={(e) => setCapacity(Number(e.target.value))}
      />

      <button
        onClick={evaluate}
        style={{
          marginTop: "10px",
          padding: "8px",
          backgroundColor: "#6f42c1",
          color: "white",
          border: "none",
          cursor: "pointer"
        }}
      >
        Evaluate Priority
      </button>
    </div>
  );
}

export default NetworkSimulation;