"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { testimonialPlaceholders } from "@/lib/data";
import { ScrollReveal } from "./MotionPrimitives";

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const current = testimonialPlaceholders[index];

  const prev = () =>
    setIndex(
      (i) => (i - 1 + testimonialPlaceholders.length) % testimonialPlaceholders.length
    );
  const next = () =>
    setIndex((i) => (i + 1) % testimonialPlaceholders.length);

  return (
    <section className="relative py-20 sm:py-28 bg-cream border-b-[3px] border-navy">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="inline-block px-3.5 py-1.5 rounded-full bg-pink text-white font-ui text-xs font-extrabold uppercase tracking-wider border-2 border-navy mb-3">
              Client Stories (Editable Placeholders)
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-5xl text-navy leading-tight">
              WORDS FROM THE RACK.
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="w-12 h-12 rounded-full bg-white text-navy border-2 border-navy shadow-studio-sm flex items-center justify-center hover:bg-yellow transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="w-12 h-12 rounded-full bg-white text-navy border-2 border-navy shadow-studio-sm flex items-center justify-center hover:bg-yellow transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </ScrollReveal>

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-[2.5rem] border-[3px] border-navy shadow-studio-lg p-8 sm:p-12 lg:p-14"
              style={{
                backgroundColor: current.color,
                color: current.textColor,
              }}
            >
              <Quote className="w-12 h-12 opacity-40 mb-6" />
              <p className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl leading-[1.2] mb-8">
                &ldquo;{current.quote}&rdquo;
              </p>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t-2 border-current/20">
                <div>
                  <p className="font-display font-bold text-xl">
                    {current.name}
                  </p>
                  <p className="font-ui text-sm font-semibold opacity-80">
                    {current.role} — {current.company}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {testimonialPlaceholders.map((t, i) => (
                    <button
                      key={t.id}
                      type="button"
                      aria-label={`Go to testimonial ${i + 1}`}
                      onClick={() => setIndex(i)}
                      className={`h-3 rounded-full border border-navy transition-all cursor-pointer ${
                        i === index ? "w-8 bg-white" : "w-3 bg-white/40"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
