import React, { useState } from "react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import "./App.css";
import Sidebar from "./components/Sidebar";
import RiskCard from "./components/Riskcard";
import NetworkSimulation from "./components/NetworkSimulation";
import AlertBox from "./components/AlertBox";

function App() {
  const [riskScore, setRiskScore] = useState(50);
  const [priority, setPriority] = useState("Secondary Priority");

  return (
    <div className="container">
      <Sidebar setRiskScore={setRiskScore} />

      <div className="main">
        <div className="title">
          🚨 Emergency Communication Triage System
        </div>

        <RiskCard riskScore={riskScore} />
        <NetworkSimulation
          riskScore={riskScore}
          setPriority={setPriority}
        />
        <AlertBox riskScore={riskScore} priority={priority} />
      </div>
      <SpeedInsights />
    </div>
  );
}

export default App;
