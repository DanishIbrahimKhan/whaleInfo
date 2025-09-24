import React from 'react';
import './WaterText.css'; // We'll create this CSS file next

export const WaterText = ({ text }) => {
  return (
    <div className="water-text-container">
      <h2>{text}</h2>
      <h2>{text}</h2>
    </div>
  );
};