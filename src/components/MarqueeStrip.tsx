"use client";

import { motion } from "framer-motion";
import { MARQUEE_ITEMS } from "@/data/portfolio";

export default function MarqueeStrip() {
  const doubled = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <div className="overflow-hidden border-y border-white/10 bg-[#0d0916] py-3">
      <motion.div
        className="flex w-max gap-6 whitespace-nowrap text-xs text-zinc-300"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ repeat: Infinity, duration: 24, ease: "linear" }}
      >
        {doubled.map((item, i) => (
          <span key={`${item}-${i}`} className="flex items-center gap-6">
            <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}