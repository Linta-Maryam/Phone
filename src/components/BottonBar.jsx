// BottonBar_Gradient.jsx
import React, { useState } from "react";

export default function BottonBar({ setColor }) {
  const [gradientValue, setGradientValue] = useState(0);

  const gradientColors = [
    "#000000",
    "#1c1c1c",
    "#434343",
    "#FFD700",
    "#ffffff",
    "#ff4d4d",
    "#00ffcc",
    "#3b82f6",
  ];

  const handleChange = (e) => {
    const value = e.target.value;
    setGradientValue(value);

    // Map value to gradient color
    const index = Math.floor((value / 100) * (gradientColors.length - 1));
    setColor(gradientColors[index]);
  };

  return (
    <div
      style={{
        display: "flex",
        position: "fixed",
        top: "550px",
        left: "50%",
        transform: "translateX(-50%)",
        width: "300px",
        padding: "14px",
        borderRadius: "16px",
        background: "rgba(20,20,20,0.45)",
        backdropFilter: "blur(16px) saturate(160%)",
        WebkitBackdropFilter: "blur(16px) saturate(160%)",
        border: "1px solid rgba(255,255,255,0.2)",
        boxShadow: "0 12px 30px rgba(255,215,0,0.25)",
        zIndex: 1000,
      }}
    >
      <input
        type="range"
        min={0}
        max={100}
        value={gradientValue}
        onChange={handleChange}
        style={{
          width: "100%",
          cursor: "pointer",
          borderRadius: "12px",
          height: "12px",
          background: `linear-gradient(to right, ${gradientColors.join(",")})`,
          appearance: "none",
        }}
      />
    </div>
  );
}
