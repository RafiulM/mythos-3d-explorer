"use client";

import { motion } from "framer-motion";

export default function LoadingScreen() {
  return (
    <motion.div
      exit={{ opacity: 0, scale: 1.06 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#030014]"
    >
      <div className="relative h-28 w-28">
        {/* orbit rings */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 rounded-full border border-sky-500/30 border-t-sky-400"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
          className="absolute inset-3 rounded-full border border-indigo-500/30 border-b-indigo-400"
        />
        {/* planet */}
        <motion.div
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-8 rounded-full bg-gradient-to-br from-sky-400 via-blue-600 to-indigo-900 shadow-[0_0_40px_rgba(56,189,248,0.45)]"
        />
      </div>

      <h1 className="mt-8 text-sm font-semibold uppercase tracking-[0.45em] text-white">
        Mythos 3D Explorer
      </h1>
      <motion.p
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 1.6, repeat: Infinity }}
        className="mt-3 text-xs tracking-widest text-sky-300/80"
      >
        Memuat dunia…
      </motion.p>
    </motion.div>
  );
}
