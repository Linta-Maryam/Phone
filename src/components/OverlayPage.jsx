import React, { useRef, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import Scene from "./Scene";
import { gsap } from "gsap";

export default function OverlayPage({ spec = "Camera", onEnd }) {
  const sceneRef = useRef();
  const [isReady, setIsReady] = useState(false);
  const animationComplete = useRef(false);

  useEffect(() => {
    if (!isReady || !sceneRef.current || animationComplete.current) return;

    console.log("Starting animation...");
    
    const startAnimation = setTimeout(() => {
      const parts = [
        { ref: sceneRef.current?.camLens, name: "camLens" },
        { ref: sceneRef.current?.camBody, name: "camBody" },
        { ref: sceneRef.current?.camBezel, name: "camBezel" },
        { ref: sceneRef.current?.flash, name: "flash" },
        { ref: sceneRef.current?.flashGlass, name: "flashGlass" },
        { ref: sceneRef.current?.zoomCam, name: "zoomCam" },
      ].filter(part => part.ref !== null && part.ref !== undefined);

      console.log("Parts found:", parts.map(p => p.name));

      if (parts.length === 0) {
        console.error("No camera parts found!");
        return;
      }

      // Store original positions, rotations, and scales
      const originalData = parts.map(part => ({
        position: { 
          x: part.ref.position.x, 
          y: part.ref.position.y, 
          z: part.ref.position.z 
        },
        scale: { 
          x: part.ref.scale.x, 
          y: part.ref.scale.y, 
          z: part.ref.scale.z 
        },
        rotation: { 
          x: part.ref.rotation.x, 
          y: part.ref.rotation.y, 
          z: part.ref.rotation.z 
        }
      }));

      // Set all parts to bright colors for visibility
      const colors = ["#ff0000", "#00ff00", "#0000ff", "#ffff00", "#ff00ff", "#00ffff"];
      parts.forEach((part, index) => {
        if (part.ref?.material) {
          part.ref.material.color.set(colors[index % colors.length]);
          console.log(`Set ${part.name} to ${colors[index % colors.length]}`);
        }
      });

      // More dramatic scatter positions with rotation
      const scatterPositions = [
        { x: -6, y: 3, z: -2, rotX: Math.PI * 0.5, rotY: Math.PI * 0.3, rotZ: Math.PI * 0.2 },    // camLens
        { x: 5, y: 2, z: 1, rotX: -Math.PI * 0.3, rotY: Math.PI * 0.7, rotZ: -Math.PI * 0.1 },     // camBody
        { x: -4, y: -2, z: 1, rotX: Math.PI * 0.2, rotY: -Math.PI * 0.4, rotZ: Math.PI * 0.6 },   // camBezel
        { x: 5, y: -1, z: -1, rotX: -Math.PI * 0.4, rotY: Math.PI * 0.2, rotZ: -Math.PI * 0.3 },    // flash
        { x: -1, y: 4, z: 2, rotX: Math.PI * 0.6, rotY: -Math.PI * 0.1, rotZ: Math.PI * 0.4 },     // flashGlass
        { x: 1, y: -3, z: -1, rotX: -Math.PI * 0.2, rotY: Math.PI * 0.5, rotZ: -Math.PI * 0.5 },    // zoomCam
      ];

      console.log("Starting complete animation sequence...");

      // Create a master timeline that controls the entire sequence
      const masterTl = gsap.timeline({
        onComplete: () => {
          animationComplete.current = true;
          console.log("Complete animation sequence finished!");
          // Only call onEnd after the ENTIRE animation is complete
          if (onEnd) {
            setTimeout(() => onEnd(), 1000);
          }
        }
      });

      // PHASE 1: Scatter animation (2 seconds)
      masterTl.add("scatterStart")
        .to({}, { 
          duration: 0.5,
          onStart: () => console.log("Starting scatter phase...")
        })
        .add(() => {
          parts.forEach((part, index) => {
            if (part.ref && scatterPositions[index]) {
              // Animate TO scattered position
              gsap.to(part.ref.position, {
                x: scatterPositions[index].x,
                y: scatterPositions[index].y,
                z: scatterPositions[index].z,
                duration: 1.5,
                ease: "power2.out",
                delay: index * 0.1,
              });
              
              // Animate TO scattered rotation
              gsap.to(part.ref.rotation, {
                x: scatterPositions[index].rotX,
                y: scatterPositions[index].rotY,
                z: scatterPositions[index].rotZ,
                duration: 1.2,
                ease: "power2.out",
                delay: index * 0.1,
              });
              
              // Animate TO larger scale
              gsap.to(part.ref.scale, {
                x: 1.8, y: 1.8, z: 1.8,
                duration: 1,
                ease: "power2.out",
                delay: index * 0.1,
              });
            }
          });
        }, "scatterStart+=0.5")

      // PHASE 2: Hold scattered state (3 seconds)
      masterTl.to({}, { 
        duration: 3,
        onStart: () => console.log("Holding scattered state...")
      })

      // PHASE 3: Assembly animation (4 seconds)
      masterTl.add("assemblyStart")
        .add(() => {
          console.log("Starting assembly phase...");
          parts.forEach((part, index) => {
            if (part.ref && originalData[index]) {
              // Animate position back
              gsap.to(part.ref.position, {
                x: originalData[index].position.x,
                y: originalData[index].position.y,
                z: originalData[index].position.z,
                duration: 2.5,
                ease: "back.out(1.7)",
                delay: index * 0.2,
              });

              // Animate rotation back
              gsap.to(part.ref.rotation, {
                x: originalData[index].rotation.x,
                y: originalData[index].rotation.y,
                z: originalData[index].rotation.z,
                duration: 2,
                ease: "power2.out",
                delay: index * 0.2,
              });

              // Animate scale back
              gsap.to(part.ref.scale, {
                x: originalData[index].scale.x,
                y: originalData[index].scale.y,
                z: originalData[index].scale.z,
                duration: 1.8,
                ease: "elastic.out(1, 0.8)",
                delay: index * 0.2,
              });

              // Reset colors gradually
              if (part.ref.material) {
                gsap.to(part.ref.material.color, {
                  r: 1, g: 1, b: 1,
                  duration: 1,
                  delay: index * 0.2 + 1,
                });
              }
            }
          });
        }, "assemblyStart")

      // PHASE 4: Final hold (2 seconds before ending)
      masterTl.to({}, { 
        duration: 4, // Wait for assembly to complete
        onStart: () => console.log("Final assembly phase...")
      })

    }, 500); // Shorter initial delay

    return () => clearTimeout(startAnimation);
  }, [isReady, onEnd]);

  return (
    <div style={{
      position: "fixed",
      top: 0,
      left: 0,
      width: "100vw",
      height: "100vh",
      background: "rgba(0,0,0,0.95)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      zIndex: 2000,
    }}>
      <Canvas camera={{ position: [0, 0, 10], fov: 50 }} onCreated={() => setIsReady(true)}>
        <ambientLight intensity={2} />
        <directionalLight position={[5, 5, 5]} intensity={2} />
        <directionalLight position={[-5, -5, 5]} intensity={1} />
        
        <Scene ref={sceneRef} onlyCamera={true} />
      </Canvas>
    </div>
  );
}