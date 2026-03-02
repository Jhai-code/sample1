import React from "react";

function AlertBox({ riskScore, priority }) {
  let alertMessage = "ALERT-GRN Z3 MONITOR";

  if (riskScore > 70) {
    alertMessage = "ALERT-RED Z3 → S2 2H";
  } else if (riskScore > 40) {
    alertMessage = "ALERT-ORG Z3 PREP";
  }

  return (
    <div style={{
      background: "#fff",
      padding: "20px"
    }}>
      <h2>Generated Micro-Alert</h2>

      <div style={{
        background: "#000",
        color: "#00ff00",
        padding: "15px",
        fontFamily: "monospace",
        marginTop: "10px"
      }}>
        {alertMessage}
      </div>

      <p style={{ marginTop: "10px" }}>
        <strong>Priority:</strong> {priority}
      </p>
    </div>
  );
}

export default AlertBox;