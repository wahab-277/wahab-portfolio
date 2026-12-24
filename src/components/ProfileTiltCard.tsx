"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

type ProfileTiltCardProps = {
  src?: string;
  alt?: string;
  badge?: string;
  caption?: string;
};

export default function ProfileTiltCard({
  src = "/images/ccc.jpeg",
  alt = "S.M. Abdul Wahab Un Nabi",
  badge = "AI Engineer • Karachi",
  caption = "Available for AI & freelance builds",
}: ProfileTiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    setTilt({
      rx: (0.5 - y) * 16,
      ry: (x - 0.5) * 16,
      gx: x * 100,
      gy: y * 100,
    });
  }

  function handleLeave() {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
  }

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.55 }}
      style={{ perspective: 1000 }}
      className="group relative mx-auto w-full max-w-sm"
    >
      <div
        style={{
          transform: `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
          transformStyle: "preserve-3d",
        }}
        className="relative overflow-hidden rounded-3xl border border-violet-400/30 bg-[#110d1d] shadow-[0_24px_80px_rgba(109,40,217,0.28)] transition-transform duration-150 ease-out"
      >
        {/* Interactive cursor spotlight */}
        <div
          aria-hidden="true"
          style={{
            background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(167,139,250,0.34), transparent 55%)`,
          }}
          className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />

        {/* Top badge */}
        <div className="absolute top-4 left-4 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#07050c]/80 px-3 py-1 text-[11px] font-medium text-zinc-100 backdrop-blur-md">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          {badge}
        </div>

        {/* Portrait */}
        <img
          src={src}
          alt={alt}
          className="aspect-[4/5] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
        />

        {/* Bottom glass caption */}
        <div className="absolute inset-x-0 bottom-0 z-20 border-t border-white/10 bg-gradient-to-t from-[#07050c] via-[#07050c]/85 to-transparent p-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-sm font-semibold text-white">{alt}</p>
              <p className="text-xs text-violet-200">{caption}</p>
            </div>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-violet-400/30 bg-violet-500/20 text-violet-200">
              <Sparkles className="h-4 w-4" />
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}