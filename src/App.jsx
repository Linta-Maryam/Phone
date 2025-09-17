import { useState, useEffect, useRef, Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

import Scene from "./components/Scene";
import SpecsButtons from "./components/SpecsButtons";
import BottonBar from "./components/BottonBar";
import SpecsBox from "./components/SpecsBox";
import SplashScreen from "./components/SplashScreen";

import "./App.css";

function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [color, setColor] = useState("#000000");
  const [activeSpec, setActiveSpec] = useState(null);
  const [highlightColors, setHighlightColors] = useState({});
  const sceneRef = useRef();
  const controlsRef = useRef();

  const specHighlightColor = "#4FB7DD";
  const specPositions = {
    camera: { x: "20%", y: "25%" },
    display: { x: "20%", y: "30%" },
    battery: { x: "20%", y: "55%" },
    processor: { x: "20%", y: "70%" },
  };
  const targetPositions = {
    camera: { x: "45%", y: "28%" },
    display: { x: "45%", y: "43%" },
    battery: { x: "45%", y: "58%" },
    processor: { x: "49%", y: "73%" },
  };

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleSpecClick = (spec) => {
    if (controlsRef.current) controlsRef.current.reset();

    const newHighlights = {};
    switch (spec) {
      case "camera":
        newHighlights.Zoom_Cam = specHighlightColor;
        newHighlights.Cam_Body = specHighlightColor;
        newHighlights.Cam_Glass = specHighlightColor;
        break;
      case "display":
        newHighlights.Bezel = specHighlightColor;
        break;
      case "battery":
        newHighlights.Back_Cover_Glass = specHighlightColor;
        break;
      case "processor":
        newHighlights.Rearcase = specHighlightColor;
        break;
      default:
        break;
    }

    setHighlightColors(newHighlights);
    setActiveSpec(spec);
  };

  return (
    <div className="app-container">
      {showSplash && <SplashScreen onEnter={() => setShowSplash(false)} />}

      {!showSplash && (
        <>
          <div className="title">
            <h1>SAMSUNG</h1>
          </div>

          <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
            <ambientLight intensity={1.2} />
            <directionalLight position={[10, 10, 5]} intensity={1} />

            <Suspense fallback={null}>
              <Scene
                ref={sceneRef}
                position={[0, -1.5, 0]}
                color={color}
                highlightColors={highlightColors}
              />
            </Suspense>

            <OrbitControls
              ref={controlsRef}
              enableZoom
              enableRotate
              enableDamping
              dampingFactor={0.05}
              minDistance={3}
              maxDistance={10}
            />
          </Canvas>

          <SpecsButtons sceneRef={sceneRef} onSpecClick={handleSpecClick} left="4%" top="50%" />

          <div id="spec" style={{ position: "absolute", right: 20, bottom: 30, zIndex: 2000 }}>
            <div id="ButtonBar">
              <BottonBar setColor={setColor} />
            </div>

            <SpecsBox
              activeSpec={activeSpec}
              position={activeSpec ? specPositions[activeSpec] : { x: 0, y: 0 }}
              targetPosition={activeSpec ? targetPositions[activeSpec] : { x: 0, y: 0 }}
            />
          </div>
        </>
      )}
    </div>
  );
}

export default App;
