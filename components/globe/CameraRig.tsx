"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import {
  DEFAULT_CAMERA_DISTANCE,
  FOCUS_CAMERA_DISTANCE,
  latLngToVector3,
} from "@/lib/geo";

interface CameraRigProps {
  focus: { lat: number; lng: number } | null;
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
  /** Once the user grabs the globe, idle auto-rotation stays off. */
  userInteractedRef: React.RefObject<boolean>;
}

/**
 * Flies the camera toward the focused country, and back out to the
 * default orbit distance when the focus is cleared. While idle the
 * OrbitControls own the camera entirely.
 */
export default function CameraRig({
  focus,
  controlsRef,
  userInteractedRef,
}: CameraRigProps) {
  const target = useRef<THREE.Vector3 | null>(null);
  const zoomingOut = useRef(false);
  const hadFocus = useRef(false);

  useEffect(() => {
    if (focus) {
      target.current = latLngToVector3(
        focus.lat,
        focus.lng,
        FOCUS_CAMERA_DISTANCE
      );
      zoomingOut.current = false;
      hadFocus.current = true;
    } else if (hadFocus.current) {
      zoomingOut.current = true;
      target.current = null;
      hadFocus.current = false;
    }
  }, [focus]);

  useFrame((state, delta) => {
    const controls = controlsRef.current;
    const cam = state.camera;
    const k = 1 - Math.exp(-3.5 * delta);

    if (controls) {
      controls.autoRotate =
        !focus && !zoomingOut.current && !userInteractedRef.current;
      controls.enabled = !focus && !zoomingOut.current;
    }

    if (target.current) {
      cam.position.lerp(target.current, k);
      // keep flight path outside the globe surface
      const minR = FOCUS_CAMERA_DISTANCE * 0.98;
      if (cam.position.length() < minR) cam.position.setLength(minR);
      // controls are disabled mid-flight, so re-aim manually
      cam.lookAt(0, 0, 0);
    } else if (zoomingOut.current) {
      const r = THREE.MathUtils.lerp(
        cam.position.length(),
        DEFAULT_CAMERA_DISTANCE,
        k
      );
      cam.position.setLength(r);
      cam.lookAt(0, 0, 0);
      if (Math.abs(r - DEFAULT_CAMERA_DISTANCE) < 0.01) {
        zoomingOut.current = false;
      }
    }
  });

  return null;
}
