"use client";

import { useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";

/**
 * Decorative moon drifting slowly in the far background.
 * Lit by the same "sun" directional light as the globe.
 */
export default function Moon() {
  const group = useRef<THREE.Group>(null);
  const texture = useTexture("/textures/moon.jpg");

  useFrame((_, delta) => {
    if (!group.current) return;
    // slow drift around the scene + gentle axial spin
    group.current.rotation.y += delta * 0.008;
    group.current.children[0].rotation.y += delta * 0.02;
  });

  return (
    <group ref={group}>
      <mesh position={[-4.5, 0.6, -9]} raycast={() => null}>
        <sphereGeometry args={[0.85, 48, 48]} />
        <meshStandardMaterial
          map={texture}
          roughness={0.95}
          metalness={0}
          emissive="#aab4c8"
          emissiveMap={texture}
          emissiveIntensity={0.32}
        />
      </mesh>
    </group>
  );
}
