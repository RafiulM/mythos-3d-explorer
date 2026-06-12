"use client";

import { useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import { GLOBE_RADIUS } from "@/lib/geo";

/**
 * Textured earth sphere with a slowly drifting cloud layer.
 * The geometry is rotated -90° on Y so the equirectangular texture lines
 * up with the lat/lng convention used by the country polygons
 * (same trick as three-globe).
 */
export default function Earth() {
  const clouds = useRef<THREE.Mesh>(null);
  const [dayMap, normalMap, specularMap, cloudsMap] = useTexture(
    [
      "/textures/earth_atmos_2048.jpg",
      "/textures/earth_normal_2048.jpg",
      "/textures/earth_specular_2048.jpg",
      "/textures/earth_clouds_1024.png",
    ],
    ([day]) => {
      day.colorSpace = THREE.SRGBColorSpace;
    }
  );

  useFrame((_, delta) => {
    if (clouds.current) clouds.current.rotation.y += delta * 0.0045;
  });

  return (
    <group>
      <mesh rotation={[0, -Math.PI / 2, 0]}>
        <sphereGeometry args={[GLOBE_RADIUS, 80, 80]} />
        <meshPhongMaterial
          map={dayMap}
          normalMap={normalMap}
          normalScale={new THREE.Vector2(0.85, 0.85)}
          specularMap={specularMap}
          specular="#6b7f99"
          shininess={18}
        />
      </mesh>

      <mesh ref={clouds} raycast={() => null} renderOrder={2}>
        <sphereGeometry args={[GLOBE_RADIUS * 1.018, 64, 64]} />
        <meshLambertMaterial
          map={cloudsMap}
          transparent
          opacity={0.5}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}
