"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { faqs } from "@/lib/data";
import { ScrollReveal } from "./MotionPrimitives";

const badgeColors = [
  "#315BFF",
  "#FF6838",
  "#FFD84D",
  "#FF4FA3",
  "#8BCF63",
  "#8257E5",
];

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="relative py-20 sm:py-28 bg-white border-b-[3px] border-navy">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-12 sm:mb-14">
          <span className="inline-block px-3.5 py-1.5 rounded-full bg-yellow text-navy font-ui text-xs font-extrabold uppercase tracking-wider border-2 border-navy mb-4">
            Got Questions?
          </span>
          <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-[0.98] tracking-tight text-navy">
            FREQUENTLY <span className="text-electric">ASKED.</span>
          </h2>
        </ScrollReveal>

        <div className="space-y-4">
          {faqs.map((item, idx) => {
            const isOpen = openIdx === idx;
            const accent = badgeColors[idx % badgeColors.length];
            const iconTextColor = accent === "#FFD84D" || accent === "#8BCF63" ? "#191D35" : "#FFFFFF";

            return (
              <div
                key={item.question}
                className={`rounded-[1.75rem] border-[3px] border-navy overflow-hidden transition-shadow ${
                  isOpen ? "bg-cream shadow-studio" : "bg-white shadow-studio-sm"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left cursor-pointer"
                >
                  <span className="font-display font-bold text-lg sm:text-xl text-navy">
                    {item.question}
                  </span>
                  <span
                    className="w-10 h-10 rounded-full border-2 border-navy shrink-0 flex items-center justify-center transition-transform"
                    style={{ backgroundColor: accent, color: iconTextColor }}
                  >
                    {isOpen ? (
                      <Minus className="w-5 h-5" />
                    ) : (
                      <Plus className="w-5 h-5" />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 sm:px-6 pb-6 pt-0 text-navy/80 text-sm sm:text-base leading-relaxed border-t-2 border-navy/10 mt-1 pt-4">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
