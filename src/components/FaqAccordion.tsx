"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQS } from "@/data/portfolio";

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {FAQS.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.q} className="rounded-xl border border-white/10 bg-[#110d1d]">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-medium text-white"
            >
              <span>{item.q}</span>
              <ChevronDown
                className={`h-4 w-4 text-violet-300 transition-transform ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {isOpen && (
              <div className="border-t border-white/10 px-5 py-4 text-sm text-zinc-400">
                {item.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}