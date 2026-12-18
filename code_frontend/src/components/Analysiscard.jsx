import React from "react";
import "../styles/AnalysisCard.css";

function AnalysisCard({ title, value, description }) {
  return (
    <div className="analysis-card">
      <h3>{title}</h3>
      <h2>{value}</h2>
      <p>{description}</p>
    </div>
  );
}

export default AnalysisCard;