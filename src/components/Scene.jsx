// Scene.jsx
import React, { forwardRef, useImperativeHandle, useRef } from "react";
import { useGLTF } from "@react-three/drei";
import gsap from "gsap";

const Scene = forwardRef(({ highlightColors = {}, color = "#fff", ...props }, ref) => {
  const { nodes, materials } = useGLTF("/scene.gltf");
  const groupRef = useRef();

  // Refs for camera parts
  const camBodyRef = useRef();
  const camGlassRef = useRef();
  const camLensRef = useRef();
  const camBezelRef = useRef();
  const flashRef = useRef();
  const flashGlassRef = useRef();
  const zoomCamRef = useRef();

  // Refs for other parts
  const displayRef = useRef();
  const batteryRef = useRef();
  const processorRef = useRef();

  useImperativeHandle(ref, () => ({
    ...groupRef.current,
    camBody: camBodyRef.current,
    camGlass: camGlassRef.current,
    camLens: camLensRef.current,
    camBezel: camBezelRef.current,
    flash: flashRef.current,
    flashGlass: flashGlassRef.current,
    zoomCam: zoomCamRef.current,
    display: displayRef.current,
    battery: batteryRef.current,
    processor: processorRef.current,
    animateCameraParts,
    animateDisplayParts,
    animateBatteryParts,
    animateProcessorParts,
    rotateToSpec,
  }));

  const specToRotation = (spec) => {
    switch (spec) {
      case "camera": return Math.PI;
      case "display": return 0;
      case "battery": return Math.PI * 0.9;
      case "processor": return Math.PI / 2;
      default: return 0;
    }
  };

  function rotateToSpec(spec) {
    if (!groupRef.current) return;
    const target = specToRotation(spec);
    gsap.killTweensOf(groupRef.current.rotation);
    gsap.to(groupRef.current.rotation, {
      y: target,
      duration: 1.0,
      ease: "power2.inOut",
    });
  }

  // Bounce animation with #4FB7DD
  function bounceParts(parts) {
    if (!parts.length) return;

    const originals = parts.map((p) => ({
      ref: p,
      pos: p.position.clone(),
      rot: p.rotation.clone(),
      scale: p.scale.clone(),
      color: p.material?.color?.clone?.() ?? null,
    }));

    const tl = gsap.timeline({
      onComplete: () => {
        originals.forEach((o) => {
          if (!o.ref) return;
          o.ref.position.copy(o.pos);
          o.ref.rotation.copy(o.rot);
          o.ref.scale.copy(o.scale);
          if (o.color && o.ref.material?.color) o.ref.material.color.copy(o.color);
        });
      },
    });

    const highlightColor = { r: 79 / 255, g: 183 / 255, b: 221 / 255 }; // #4FB7DD

    originals.forEach((o, i) => {
      if (o.ref.material?.color) {
        tl.to(o.ref.material.color, {
          r: highlightColor.r,
          g: highlightColor.g,
          b: highlightColor.b,
          duration: 0.12,
        }, i * 0.04);
      }
    });

    originals.forEach((o, i) => {
      if (!o.ref) return;
      tl.to(o.ref.scale, {
        x: o.scale.x * 1.3,
        y: o.scale.y * 1.3,
        z: o.scale.z * 1.3,
        duration: 0.45,
        ease: "power2.out",
      }, i * 0.08);

      tl.to(o.ref.position, {
        y: o.pos.y + 0.5,
        duration: 0.35,
        yoyo: true,
        repeat: 1,
        ease: "sine.inOut",
      }, i * 0.08 + 0.05);

      tl.to(o.ref.scale, {
        x: o.scale.x,
        y: o.scale.y,
        z: o.scale.z,
        duration: 0.6,
        ease: "bounce.out",
      }, i * 0.08 + 0.45);
    });
  }

  function animateCameraParts() {
    bounceParts([
      camLensRef.current,
      camBodyRef.current,
      camBezelRef.current,
      flashRef.current,
      flashGlassRef.current,
      zoomCamRef.current,
    ].filter(Boolean));
  }

  function animateDisplayParts() {
    bounceParts([displayRef.current].filter(Boolean));
  }

  function animateBatteryParts() {
    bounceParts([batteryRef.current].filter(Boolean));
  }

  function animateProcessorParts() {
    bounceParts([processorRef.current].filter(Boolean));
  }

  return (
    <group ref={groupRef} {...props} dispose={null} scale={0.5}>
      <group rotation={[-Math.PI / 2, 0, 0]}>
        {/* All your meshes with refs preserved */}
        <mesh geometry={nodes.Object_2.geometry} material={materials.Antenna_Plastic} material-color={highlightColors.Antenna_Plastic || color} />
        <mesh geometry={nodes.Object_3.geometry} material={materials.BackCamDeco} material-color={highlightColors.BackCamDeco || color} />
        <mesh geometry={nodes.Object_4.geometry} material={materials.BackCover_Glass_hole} material-color={highlightColors.BackCover_Glass_hole || color} />
        <mesh ref={batteryRef} geometry={nodes.Object_5.geometry} material={materials.Back_Cover_Glass} material-color={highlightColors.Back_Cover_Glass || color} />
        <mesh ref={displayRef} geometry={nodes.Object_6.geometry} material={materials.Bezel} material-color={highlightColors.Bezel || color} />
        <mesh geometry={nodes.Object_7.geometry} material={materials.Black_hole} material-color={highlightColors.Black_hole || color} />
        <mesh ref={camBezelRef} geometry={nodes.Object_8.geometry} material={materials.Cam_Bezel} material-color={highlightColors.Cam_Bezel || color} />
        <mesh ref={camBodyRef} geometry={nodes.Object_9.geometry} material={materials.Cam_Body} material-color={highlightColors.Cam_Body || color} />
        <mesh ref={camGlassRef} geometry={nodes.Object_10.geometry} material={materials.Cam_Glass} material-color={highlightColors.Cam_Glass || color} />
        <mesh ref={camLensRef} geometry={nodes.Object_11.geometry} material={materials.Cam_lens} material-color={highlightColors.Cam_lens || color} />
        <mesh geometry={nodes.Object_12.geometry} material={materials.Display_ActiveArea} material-color={highlightColors.Display_ActiveArea} />
        <mesh ref={flashRef} geometry={nodes.Object_13.geometry} material={materials.Flash} material-color={highlightColors.Flash || color} />
        <mesh ref={flashGlassRef} geometry={nodes.Object_14.geometry} material={materials.Flash_Glass} material-color={highlightColors.Flash_Glass || color} />
        <mesh geometry={nodes.Object_15.geometry} material={materials.Gray} material-color={highlightColors.Gray || color} />
        <mesh geometry={nodes.Object_16.geometry} material={materials.Pen_Ball} material-color={highlightColors.Pen_Ball || color} />
        <mesh geometry={nodes.Object_17.geometry} material={materials.Pen_Body} material-color={highlightColors.Pen_Body || color} />
        <mesh geometry={nodes.Object_18.geometry} material={materials.Pen_Button} material-color={highlightColors.Pen_Button || color} />
        <mesh geometry={nodes.Object_19.geometry} material={materials.Pen_Top} material-color={highlightColors.Pen_Top || color} />
        <mesh geometry={nodes.Object_20.geometry} material={materials.Rearcase_hole} material-color={highlightColors.Rearcase_hole || color} />
        <mesh geometry={nodes.Object_21.geometry} material={materials.SAMSUNG_LOGO} material-color={highlightColors.SAMSUNG_LOGO} />
        <mesh geometry={nodes.Object_22.geometry} material={materials.Sensor} material-color={highlightColors.Sensor || color} />
        <mesh geometry={nodes.Object_23.geometry} material={materials.SpeakerMic} material-color={highlightColors.SpeakerMic || color} />
        <mesh geometry={nodes.Object_24.geometry} material={materials.Usb_1} material-color={highlightColors.Usb_1 || color} />
        <mesh geometry={nodes.Object_25.geometry} material={materials.Usb_2} material-color={highlightColors.Usb_2 || color} />
        <mesh ref={zoomCamRef} geometry={nodes.Object_26.geometry} material={materials.Zoom_Cam} material-color={highlightColors.Zoom_Cam || color} />
        <mesh ref={processorRef} geometry={nodes.Object_27.geometry} material={materials.Rearcase} material-color={highlightColors.Rearcase || color} />
        <mesh geometry={nodes.Object_28.geometry} material={materials.Rearcase} material-color={highlightColors.Rearcase || color} />
        <mesh geometry={nodes.Object_29.geometry} material={materials.material} material-color={highlightColors.material || color} />
      </group>
    </group>
  );
});

useGLTF.preload("/scene.gltf");
export default Scene;
