import React from "react";

function RiskCard({ riskScore }) {
  let status = "LOW RISK";
  let color = "green";

  if (riskScore > 70) {
    status = "HIGH RISK";
    color = "red";
  } else if (riskScore > 40) {
    status = "MODERATE RISK";
    color = "orange";
  }

  return (
    <div style={{
      background: "#fff",
      padding: "20px",
      marginBottom: "20px",
      borderLeft: `6px solid ${color}`
    }}>
      <h2>Risk Assessment</h2>
      <h1>{Math.round(riskScore)} / 100</h1>
      <strong style={{ color }}>{status}</strong>
    </div>
  );
}

export default RiskCard;