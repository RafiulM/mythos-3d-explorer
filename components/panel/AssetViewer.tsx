"use client";

import { Suspense, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Bounds, Center, OrbitControls, useGLTF, Html } from "@react-three/drei";
import type { Asset } from "@/lib/types";

function Model({ url }: { url: string }) {
  const { scene } = useGLTF(url);
  return (
    <Center>
      <primitive object={scene} />
    </Center>
  );
}

function ModelLoader() {
  return (
    <Html center>
      <div className="flex flex-col items-center gap-2 text-sky-300">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-sky-400 border-t-transparent" />
        <span className="whitespace-nowrap text-xs">Memuat model 3D…</span>
      </div>
    </Html>
  );
}

function ThreeDViewer({ asset }: { asset: Asset }) {
  return (
    <div className="relative h-64 w-full overflow-hidden rounded-xl border border-white/10 bg-gradient-to-b from-slate-900 to-slate-950 sm:h-72">
      <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 3], fov: 45 }}>
        <ambientLight intensity={0.9} />
        <directionalLight position={[3, 4, 5]} intensity={2} />
        <directionalLight position={[-3, -2, -4]} intensity={0.6} color="#88aaff" />
        <Suspense fallback={<ModelLoader />}>
          <Bounds fit clip observe margin={1.35}>
            <Model url={asset.assetUrl} />
          </Bounds>
        </Suspense>
        <OrbitControls
          makeDefault
          enablePan={false}
          autoRotate
          autoRotateSpeed={2.2}
          minDistance={0.05}
        />
      </Canvas>
      <span className="pointer-events-none absolute bottom-2 right-3 text-[10px] uppercase tracking-widest text-white/40">
        Seret untuk memutar · 3D
      </span>
    </div>
  );
}

function PhotoViewer({ asset }: { asset: Asset }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className="relative h-64 w-full overflow-hidden rounded-xl border border-white/10 bg-slate-900 sm:h-72">
      {!loaded && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-sky-400 border-t-transparent" />
        </div>
      )}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={asset.assetUrl}
        alt={asset.title}
        onLoad={() => setLoaded(true)}
        className={`h-full w-full object-cover transition-opacity duration-500 ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
      />
      <span className="pointer-events-none absolute bottom-2 right-3 text-[10px] uppercase tracking-widest text-white/60 drop-shadow">
        Foto
      </span>
    </div>
  );
}

export default function AssetViewer({ assets }: { assets: Asset[] }) {
  const [activeId, setActiveId] = useState(assets[0]?.id);
  const active = assets.find((a) => a.id === activeId) ?? assets[0];

  if (!active) return null;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {assets.map((asset) => (
          <button
            key={asset.id}
            onClick={() => setActiveId(asset.id)}
            className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
              asset.id === active.id
                ? "border-sky-400 bg-sky-400/20 text-sky-200"
                : "border-white/15 bg-white/5 text-white/60 hover:border-white/40 hover:text-white"
            }`}
          >
            {asset.assetType === "3D" ? "◆ " : "▣ "}
            {asset.title}
          </button>
        ))}
      </div>

      {active.assetType === "3D" ? (
        <ThreeDViewer key={active.id} asset={active} />
      ) : (
        <PhotoViewer key={active.id} asset={active} />
      )}

      <div>
        <h4 className="text-sm font-semibold text-white">{active.title}</h4>
        <p className="mt-1 text-sm leading-relaxed text-white/70">
          {active.description}
        </p>
      </div>
    </div>
  );
}
