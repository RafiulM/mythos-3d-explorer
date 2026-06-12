"use client";

import { useMemo, useState } from "react";
import * as THREE from "three";
import ConicPolygonGeometry from "three-conic-polygon-geometry";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { useCursor } from "@react-three/drei";
import { GLOBE_RADIUS, type GeoFeature, featureIso } from "@/lib/geo";

const TOP = GLOBE_RADIUS * 1.012;

// Countries are invisible overlays on the textured earth; they tint on
// hover/selection. Countries with content carry a faint warm glow.
const KNOWN_COLOR = new THREE.Color("#ffd98c");
const HOVER_COLOR = new THREE.Color("#9ff3ff");
const SELECTED_COLOR = new THREE.Color("#ffc83d");

interface CountriesProps {
  features: GeoFeature[];
  /** Index into `features`; world-atlas ids are not unique (some are missing). */
  selectedIndex: number | null;
  onSelect: (feature: GeoFeature, index: number) => void;
}

function buildGeometry(feature: GeoFeature): THREE.BufferGeometry | null {
  const polygons =
    feature.geometry.type === "Polygon"
      ? [feature.geometry.coordinates as number[][][]]
      : (feature.geometry.coordinates as number[][][][]);

  const parts = polygons.map(
    (poly) =>
      new ConicPolygonGeometry(poly, GLOBE_RADIUS, TOP, false, true, true, 5)
  );
  const merged = parts.length === 1 ? parts[0] : mergeGeometries(parts);
  if (merged) merged.computeVertexNormals();
  return merged;
}

function CountryMesh({
  feature,
  index,
  isSelected,
  onSelect,
}: {
  feature: GeoFeature;
  index: number;
  isSelected: boolean;
  onSelect: (feature: GeoFeature, index: number) => void;
}) {
  const [hovered, setHovered] = useState(false);
  useCursor(hovered);

  const geometry = useMemo(() => buildGeometry(feature), [feature]);
  const hasData = featureIso(feature) !== undefined;

  if (!geometry) return null;

  const color = isSelected
    ? SELECTED_COLOR
    : hovered
      ? HOVER_COLOR
      : KNOWN_COLOR;
  const opacity = isSelected ? 0.72 : hovered ? 0.55 : hasData ? 0.16 : 0;

  return (
    <mesh
      geometry={geometry}
      renderOrder={1}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(feature, index);
      }}
    >
      <meshStandardMaterial
        color={color}
        roughness={0.6}
        metalness={0}
        transparent
        opacity={opacity}
        depthWrite={false}
        emissive={color}
        emissiveIntensity={isSelected ? 0.55 : hovered ? 0.45 : 0.18}
      />
    </mesh>
  );
}

export default function Countries({
  features,
  selectedIndex,
  onSelect,
}: CountriesProps) {
  return (
    <group>
      {features.map((feature, index) => (
        <CountryMesh
          key={index}
          feature={feature}
          index={index}
          isSelected={selectedIndex === index}
          onSelect={onSelect}
        />
      ))}
    </group>
  );
}
