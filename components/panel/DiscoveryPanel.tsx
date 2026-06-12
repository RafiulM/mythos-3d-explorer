"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import type { CountryDetail, Selection } from "@/lib/types";
import AssetViewer from "./AssetViewer";

interface DiscoveryPanelProps {
  selection: Selection;
  onClose: () => void;
}

type DetailState =
  | { status: "loading" }
  | { status: "unavailable" }
  | { status: "ready"; detail: CountryDetail };

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return isMobile;
}

export default function DiscoveryPanel({
  selection,
  onClose,
}: DiscoveryPanelProps) {
  const isMobile = useIsMobile();
  // The panel is remounted per selection (keyed in Explorer), so the
  // initial state only needs to be derived once.
  const [state, setState] = useState<DetailState>(() =>
    selection.isoCode ? { status: "loading" } : { status: "unavailable" }
  );

  useEffect(() => {
    if (!selection.isoCode) return;
    let cancelled = false;
    fetch(`/api/countries/${selection.isoCode}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((detail: CountryDetail | null) => {
        if (cancelled) return;
        setState(detail ? { status: "ready", detail } : { status: "unavailable" });
      })
      .catch(() => {
        if (!cancelled) setState({ status: "unavailable" });
      });
    return () => {
      cancelled = true;
    };
  }, [selection.isoCode]);

  const hidden = isMobile ? { y: "100%", x: 0 } : { x: "100%", y: 0 };

  return (
    <motion.aside
      initial={hidden}
      animate={{ x: 0, y: 0 }}
      exit={hidden}
      transition={{ type: "spring", damping: 28, stiffness: 260 }}
      className="fixed bottom-0 right-0 z-30 flex h-[72vh] w-full flex-col rounded-t-2xl border border-white/10 bg-slate-950/85 shadow-2xl shadow-sky-900/30 backdrop-blur-xl md:top-0 md:h-full md:w-[420px] md:rounded-none md:border-y-0 md:border-r-0 md:border-l"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3 border-b border-white/10 p-5">
        <div className="flex items-center gap-3">
          {selection.isoCode && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={`https://flagcdn.com/w80/${selection.isoCode.toLowerCase()}.png`}
              alt={`Bendera ${selection.name}`}
              className="h-8 w-12 rounded object-cover ring-1 ring-white/20"
            />
          )}
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-sky-400">
              Discovery Panel
            </p>
            <h2 className="text-xl font-bold text-white">{selection.name}</h2>
          </div>
        </div>
        <button
          onClick={onClose}
          aria-label="Tutup panel"
          className="rounded-full border border-white/15 bg-white/5 p-2 text-white/70 transition-colors hover:bg-white/15 hover:text-white"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path
              d="M1 1l12 12M13 1L1 13"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>

      {/* Body */}
      <div className="flex-1 space-y-6 overflow-y-auto p-5">
        {state.status === "loading" && (
          <div className="flex h-40 flex-col items-center justify-center gap-3 text-white/50">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-sky-400 border-t-transparent" />
            <span className="text-sm">Memuat informasi…</span>
          </div>
        )}

        {state.status === "unavailable" && (
          <div className="rounded-xl border border-white/10 bg-white/5 p-5 text-center">
            <p className="text-3xl">🗺️</p>
            <h3 className="mt-2 font-semibold text-white">
              Belum ada data untuk negara ini
            </h3>
            <p className="mt-1 text-sm text-white/60">
              Konten untuk {selection.name} sedang disiapkan. Coba jelajahi
              negara lain yang berwarna lebih terang di globe!
            </p>
          </div>
        )}

        {state.status === "ready" && (
          <>
            <section>
              <h3 className="mb-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/40">
                Fakta Unik
              </h3>
              <p className="text-sm leading-relaxed text-white/80">
                {state.detail.description}
              </p>
            </section>

            {state.detail.assets.length > 0 && (
              <section>
                <h3 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/40">
                  Objek &amp; Galeri
                </h3>
                <AssetViewer assets={state.detail.assets} />
              </section>
            )}
          </>
        )}
      </div>

      <div className="border-t border-white/10 p-4">
        <button
          onClick={onClose}
          className="w-full rounded-xl bg-sky-500/90 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-sky-400"
        >
          Kembali Menjelajah
        </button>
      </div>
    </motion.aside>
  );
}
