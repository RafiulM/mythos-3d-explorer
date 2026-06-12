import * as THREE from "three";

export const GLOBE_RADIUS = 1;
export const DEFAULT_CAMERA_DISTANCE = 2.8;
export const FOCUS_CAMERA_DISTANCE = 2.2;

/**
 * Converts lat/lng (degrees) to a Three.js position on the globe.
 * Must stay in sync with three-conic-polygon-geometry's polar2Cartesian
 * convention (phi from +Y, theta measured as 90 - lng) so that camera
 * targets line up with the rendered country meshes.
 */
export function latLngToVector3(
  lat: number,
  lng: number,
  radius = GLOBE_RADIUS
): THREE.Vector3 {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((90 - lng) * Math.PI) / 180;
  return new THREE.Vector3(
    radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

export function vector3ToLatLng(v: THREE.Vector3): {
  lat: number;
  lng: number;
} {
  const r = v.length();
  const lat = 90 - (Math.acos(v.y / r) * 180) / Math.PI;
  let lng = 90 - (Math.atan2(v.z, v.x) * 180) / Math.PI;
  if (lng > 180) lng -= 360;
  if (lng < -180) lng += 360;
  return { lat, lng };
}

type Ring = number[][];

function collectRings(geometry: GeoFeature["geometry"]): Ring[] {
  if (geometry.type === "Polygon") {
    return [geometry.coordinates[0] as Ring];
  }
  return (geometry.coordinates as Ring[][]).map((poly) => poly[0]);
}

/**
 * Rough centroid of a country, computed by averaging outer-ring vertices
 * as 3D unit vectors (safe across the antimeridian), weighted by ring size.
 */
export function featureCentroid(feature: GeoFeature): {
  lat: number;
  lng: number;
} {
  const sum = new THREE.Vector3();
  for (const ring of collectRings(feature.geometry)) {
    for (const [lng, lat] of ring) {
      sum.add(latLngToVector3(lat, lng, 1));
    }
  }
  if (sum.lengthSq() === 0) return { lat: 0, lng: 0 };
  return vector3ToLatLng(sum.normalize());
}

export interface GeoFeature {
  type: "Feature";
  id?: string | number;
  properties: { name?: string };
  geometry: {
    type: "Polygon" | "MultiPolygon";
    coordinates: number[][][] | number[][][][];
  };
}

/**
 * world-atlas country ids are ISO 3166-1 numeric codes (as strings,
 * sometimes zero-padded). Map to the alpha-2 codes used in the database.
 * Keys are normalized via String(Number(id)).
 */
export const NUMERIC_TO_ISO: Record<string, string> = {
  "360": "ID",
  "392": "JP",
  "250": "FR",
  "380": "IT",
  "818": "EG",
  "356": "IN",
  "76": "BR",
  "36": "AU",
  "826": "GB",
  "840": "US",
  "156": "CN",
  "276": "DE",
  "484": "MX",
  "410": "KR",
};

export function featureIso(feature: GeoFeature): string | undefined {
  if (feature.id == null) return undefined;
  return NUMERIC_TO_ISO[String(Number(feature.id))];
}
