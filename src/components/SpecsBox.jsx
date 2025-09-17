import { motion } from "framer-motion";
import { Camera, Cpu, Battery, MonitorSmartphone } from "lucide-react";

export default function SpecsBox({ activeSpec, position, targetPosition }) {
  if (!activeSpec || !position || !targetPosition) return null;

  const specs = {
    camera: { icon: <Camera size={28} />, desc: "64MP QuantumLens Camera with 16K Cinematic Capture" },
    display: { icon: <MonitorSmartphone size={28} />, desc: "7.2” Holographic AMOLED, 240Hz Adaptive Refresh, HDR Extreme" },
    battery: { icon: <Battery size={28} />, desc: "6500mAh Graphene Cell • 10 min Full HyperCharge" },
    processor: { icon: <Cpu size={28} />, desc: "NeuralCore X5 — 4nm AI Chip with Quantum Threads" },
  };

  const toPx = (v, axis) =>
    typeof v === "string" && v.includes("%")
      ? (parseFloat(v) / 100) * (axis === "x" ? window.innerWidth : window.innerHeight)
      : v;

  const x1 = toPx(targetPosition.x, "x");
  const y1 = toPx(targetPosition.y, "y");
  const x2 = toPx(position.x, "x");
  const y2 = toPx(position.y, "y");

  const dx = x2 - x1;
  const dy = y2 - y1;
  const distance = Math.sqrt(dx * dx + dy * dy) || 1;
  const unitX = dx / distance;
  const unitY = dy / distance;

  const style = {
    position: "absolute",
    top: position.y,
    left: position.x,
    transform: "translate(-50%, -50%)",
    zIndex: 1000,
  };

  return (
    <>
      <svg style={{ position: "absolute", width: "100%", height: "100%", pointerEvents: "none", zIndex: 999 }}>
        <line
          x1={x1} y1={y1} x2={x2 - unitX * 60} y2={y2 - unitY * 60}
          stroke="url(#glowStroke)" strokeWidth="2.2"
        />
        <defs>
          <linearGradient id="glowStroke" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFD700" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.6" />
          </linearGradient>
        </defs>
      </svg>

      <motion.div
        className="hud-panel"
        style={style}
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 240, damping: 18 }}
      >
        <div className="hud-content">
          <div className="hud-icon">{specs[activeSpec].icon}</div>
          <h3 className="hud-title">{activeSpec.charAt(0).toUpperCase() + activeSpec.slice(1)}</h3>
          <p className="hud-desc">{specs[activeSpec].desc}</p>
        </div>
      </motion.div>

      <style jsx>{`
        .hud-panel {
          width: 220px;
          min-height: 110px;
          border-radius: 14px;
          background: rgba(20, 20, 20, 0.5);
          backdrop-filter: blur(20px) saturate(160%);
          border: 1px solid rgba(255, 255, 255, 0.15);
          box-shadow: 0 0 25px rgba(255, 215, 0, 0.25);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 16px;
        }
        .hud-icon { color: #ffd700; margin-bottom: 8px; display: flex; justify-content: center; }
        .hud-title { font-size: 14px; font-weight: 600; margin: 0 0 4px 0; color: #fff; text-transform: uppercase; }
        .hud-desc { font-size: 11px; margin: 0; line-height: 1.5; color: #e5e5e5; text-align: center; }
        .hud-panel:hover { box-shadow: 0 0 35px rgba(255, 215, 0, 0.4); transform: scale(1.03); }
      `}</style>
    </>
  );
}
