import React, { useState } from "react";

export default function SpecsButtons({ sceneRef, onSpecClick, right = "5%", top = "50%" }) {
  const specs = ["camera", "display", "battery", "processor"];
  const [activeSpec, setActiveSpec] = useState(null);

  const handleClick = (spec) => {
    setActiveSpec(spec);
    onSpecClick(spec);

    if (!sceneRef.current) return;
    sceneRef.current.rotateToSpec(spec);

    setTimeout(() => {
      switch (spec) {
        case "camera": sceneRef.current.animateCameraParts(); break;
        case "display": sceneRef.current.animateDisplayParts(); break;
        case "battery": sceneRef.current.animateBatteryParts(); break;
        case "processor": sceneRef.current.animateProcessorParts(); break;
      }
    }, 200);
  };

  return (
    <div style={{
      position: "absolute",
      top,
      right,
      transform: "translateY(-50%)",
      display: "flex",
      flexDirection: "column",
      gap: 16,
      zIndex: 9999,
      pointerEvents: "auto",
      userSelect: "none",
    }}>
      {specs.map((spec) => (
        <div key={spec} onClick={() => handleClick(spec)} style={{
          width: 100,
          height: 60,
          borderRadius: 30,
          background: activeSpec === spec ? "#4FB7DD" : "rgba(255,255,255,0.05)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          boxShadow: activeSpec === spec ? "0 0 25px #4FB7DD" : "0 0 15px rgba(0,0,0,0.3)",
          transition: "all 0.3s ease",
          position: "relative",
          overflow: "hidden",
          padding: "0 10px",
        }}>
          <span style={{
            color: activeSpec === spec ? "#111" : "#fff",
            fontWeight: 700,
            userSelect: "none",
            textTransform: "capitalize",
          }}>
            {spec}
          </span>
          {activeSpec === spec && (
            <span style={{
              position: "absolute",
              width: "120%",
              height: "120%",
              borderRadius: "50%",
              border: "2px solid #4FB7DD",
              animation: "tapBurst 0.5s ease-out",
            }} />
          )}
        </div>
      ))}

      <style>{`
        @keyframes tapBurst {
          0% { transform: scale(0.5); opacity: 0.6; }
          50% { transform: scale(1.2); opacity: 0.8; }
          100% { transform: scale(1.8); opacity: 0; }
        }
      `}</style>
    </div>
  );
}
