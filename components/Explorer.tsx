"use client";

import { useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";
import { feature as topoFeature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import {
  featureCentroid,
  featureIso,
  type GeoFeature,
} from "@/lib/geo";
import type { Country, Selection } from "@/lib/types";
import LoadingScreen from "./LoadingScreen";
import DiscoveryPanel from "./panel/DiscoveryPanel";

const GlobeCanvas = dynamic(() => import("./globe/GlobeCanvas"), {
  ssr: false,
});

export default function Explorer() {
  const [features, setFeatures] = useState<GeoFeature[] | null>(null);
  const [countries, setCountries] = useState<Country[] | null>(null);
  const [selection, setSelection] = useState<Selection | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    fetch("/data/countries-110m.json")
      .then((res) => res.json())
      .then((topo: Topology<{ countries: GeometryCollection }>) => {
        const fc = topoFeature(topo, topo.objects.countries);
        setFeatures(fc.features as unknown as GeoFeature[]);
      })
      .catch(() => setFeatures([]));

    fetch("/api/countries")
      .then((res) => res.json())
      .then((rows: Country[]) => setCountries(rows))
      .catch(() => setCountries([]));
  }, []);

  const countriesByIso = useMemo(() => {
    const map = new Map<string, Country>();
    for (const c of countries ?? []) map.set(c.isoCode, c);
    return map;
  }, [countries]);

  const ready = features !== null && countries !== null;

  function handleSelect(f: GeoFeature, index: number) {
    const iso = featureIso(f);
    const dbCountry = iso ? countriesByIso.get(iso) : undefined;
    const coords = dbCountry
      ? { lat: dbCountry.latitude, lng: dbCountry.longitude }
      : featureCentroid(f);

    setSelectedIndex(index);
    setSelection({
      name: dbCountry?.name ?? f.properties.name ?? "Tidak dikenal",
      isoCode: dbCountry?.isoCode,
      ...coords,
    });
  }

  function handleClose() {
    setSelection(null);
    setSelectedIndex(null);
  }

  return (
    <main className="relative h-dvh w-full overflow-hidden bg-[#030014]">
      {ready && features.length > 0 && (
        <GlobeCanvas
          features={features}
          selectedIndex={selectedIndex}
          focus={selection ? { lat: selection.lat, lng: selection.lng } : null}
          onSelect={handleSelect}
          onDeselect={handleClose}
        />
      )}

      {/* Title overlay */}
      <div className="pointer-events-none absolute left-0 top-0 z-10 p-5 md:p-8">
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          <h1 className="text-lg font-bold tracking-[0.3em] text-white md:text-xl">
            MYTHOS <span className="text-sky-400">3D</span> EXPLORER
          </h1>
          <p className="mt-1 max-w-xs text-xs leading-relaxed text-white/50 md:text-sm">
            Putar globe, sorot sebuah negara, lalu klik untuk menemukan fakta
            unik dan objek khasnya.
          </p>
        </motion.div>
      </div>

      {/* Legend */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: ready ? 1 : 0 }}
        transition={{ delay: 1 }}
        className="pointer-events-none absolute bottom-4 left-5 z-10 flex items-center gap-4 text-[11px] text-white/50 md:bottom-6 md:left-8"
      >
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#ffd98c]" />
          Punya konten
        </span>
        <span className="flex items-center gap-1.5">
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#ffc83d]" />
          Terpilih
        </span>
      </motion.div>

      <AnimatePresence>
        {selection && (
          <DiscoveryPanel
            key={`${selection.isoCode ?? ""}-${selection.name}`}
            selection={selection}
            onClose={handleClose}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>{!ready && <LoadingScreen />}</AnimatePresence>
    </main>
  );
}
