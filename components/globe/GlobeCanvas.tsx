"use client";

import { useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { DEFAULT_CAMERA_DISTANCE, type GeoFeature } from "@/lib/geo";
import { Suspense } from "react";
import Countries from "./Countries";
import Atmosphere from "./Atmosphere";
import CameraRig from "./CameraRig";
import Moon from "./Moon";
import Earth from "./Earth";

/**
 * Warm key light that trails the camera from the upper right, so the
 * focused country is always on the day side while the terminator stays
 * visible toward the globe's edges.
 */
function SunRig() {
  const ref = useRef<THREE.DirectionalLight>(null);
  const right = new THREE.Vector3();
  const up = new THREE.Vector3();

  useFrame(({ camera }) => {
    if (!ref.current) return;
    right.setFromMatrixColumn(camera.matrixWorld, 0);
    up.setFromMatrixColumn(camera.matrixWorld, 1);
    ref.current.position
      .copy(camera.position)
      .normalize()
      .multiplyScalar(8)
      .addScaledVector(right, 4)
      .addScaledVector(up, 2.5);
  });

  return (
    <directionalLight ref={ref} position={[6, 2.5, 4]} intensity={2.6} color="#fff1d6" />
  );
}

interface GlobeCanvasProps {
  features: GeoFeature[];
  selectedIndex: number | null;
  focus: { lat: number; lng: number } | null;
  onSelect: (feature: GeoFeature, index: number) => void;
  onDeselect: () => void;
}

export default function GlobeCanvas({
  features,
  selectedIndex,
  focus,
  onSelect,
  onDeselect,
}: GlobeCanvasProps) {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const userInteractedRef = useRef(false);

  return (
    <Canvas
      dpr={[1, 2]}
      camera={{
        position: [0, DEFAULT_CAMERA_DISTANCE * 0.35, DEFAULT_CAMERA_DISTANCE],
        fov: 45,
        near: 0.1,
        far: 100,
      }}
      onPointerMissed={onDeselect}
      className="touch-none"
    >
      <color attach="background" args={["#02000f"]} />

      {/* Sun: warm key light. Cool space bounce fills the night side. */}
      <SunRig />
      <ambientLight intensity={0.45} color="#bcd2ff" />
      <hemisphereLight args={["#33508f", "#0a0618", 0.5]} />
      <directionalLight
        position={[-6, -1.5, -5]}
        intensity={0.35}
        color="#3b5bcc"
      />

      <Stars radius={60} depth={40} count={5500} factor={3.2} fade speed={0.6} />

      <Suspense fallback={null}>
        <Moon />
        <Earth />
      </Suspense>

      <Countries
        features={features}
        selectedIndex={selectedIndex}
        onSelect={onSelect}
      />

      <Atmosphere />

      <OrbitControls
        ref={controlsRef}
        onStart={() => {
          userInteractedRef.current = true;
        }}
        enablePan={false}
        enableDamping
        dampingFactor={0.08}
        rotateSpeed={0.55}
        zoomSpeed={0.7}
        minDistance={1.4}
        maxDistance={4.5}
        autoRotate
        autoRotateSpeed={0.35}
      />

      <CameraRig
        focus={focus}
        controlsRef={controlsRef}
        userInteractedRef={userInteractedRef}
      />
    </Canvas>
  );
}
