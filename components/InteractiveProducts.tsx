"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { interactiveCategories } from "@/lib/products";
import { ScrollReveal } from "./MotionPrimitives";

export default function InteractiveProducts() {
  const [activeId, setActiveId] = useState(interactiveCategories[0].id);
  const active =
    interactiveCategories.find((c) => c.id === activeId) ??
    interactiveCategories[0];

  return (
    <section
      className="relative py-20 sm:py-28 transition-colors duration-500 border-b-[3px] border-navy overflow-hidden"
      style={{ backgroundColor: active.color, color: active.textColor }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <span className="inline-block px-4 py-1.5 rounded-full bg-white text-navy font-ui text-xs font-extrabold uppercase tracking-wider border-2 border-navy mb-4">
            Interactive Studio Preview
          </span>
          <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-[0.98] tracking-tight">
            LET&apos;S MAKE SOMETHING THAT{" "}
            <span className="inline-block px-3 py-0.5 rounded-2xl bg-white text-navy border-[3px] border-navy rotate-1">
              STICKS.
            </span>
          </h2>
        </ScrollReveal>

        {/* Category Selector Tabs */}
        <div
          className="flex flex-wrap justify-center gap-3 mb-10 sm:mb-12"
          role="tablist"
          aria-label="Product category preview"
        >
          {interactiveCategories.map((cat) => {
            const isActive = cat.id === activeId;
            return (
              <button
                key={cat.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onMouseEnter={() => setActiveId(cat.id)}
                onClick={() => setActiveId(cat.id)}
                className={`relative px-6 py-3 rounded-full font-display font-bold text-sm sm:text-base border-2 border-navy transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-navy text-white shadow-studio-sm -translate-y-1 scale-105"
                    : "bg-white text-navy hover:bg-cream"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Dynamic Display Panel */}
        <div className="bg-white text-navy rounded-[2.5rem] border-[3px] border-navy shadow-studio-lg p-6 sm:p-10 lg:p-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
            >
              {/* Image side */}
              <div className="lg:col-span-7">
                <div className="relative aspect-[16/11] w-full rounded-[2rem] overflow-hidden border-[3px] border-navy bg-cream">
                  <Image
                    src={active.image}
                    alt={active.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className="object-cover"
                  />
                  <span
                    className="absolute top-4 left-4 px-4 py-1.5 rounded-full font-ui text-xs font-extrabold uppercase tracking-wider border-2 border-navy"
                    style={{
                      backgroundColor: active.color,
                      color: active.textColor,
                    }}
                  >
                    {active.label} Series
                  </span>
                </div>
              </div>

              {/* Copy side */}
              <div className="lg:col-span-5 space-y-5">
                <h3 className="font-display font-bold text-3xl sm:text-4xl text-navy leading-tight">
                  {active.title}
                </h3>
                <p className="text-navy/80 text-base sm:text-lg leading-relaxed">
                  {active.description}
                </p>

                <ul className="space-y-2.5 pt-1">
                  {active.specs.map((spec) => (
                    <li
                      key={spec}
                      className="flex items-center gap-2.5 font-ui font-bold text-sm sm:text-base text-navy"
                    >
                      <CheckCircle2
                        className="w-5 h-5 shrink-0"
                        style={{
                          color:
                            active.color === "#FFD84D" ? "#FF6838" : active.color,
                        }}
                      />
                      {spec}
                    </li>
                  ))}
                </ul>

                <div className="pt-3 flex flex-wrap gap-3">
                  <Link
                    href={`/products/${active.productSlug}`}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-ui text-sm font-extrabold border-2 border-navy shadow-studio-sm hover:-translate-y-0.5 transition-transform"
                    style={{
                      backgroundColor: active.color,
                      color: active.textColor,
                    }}
                  >
                    Explore {active.label}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/quote"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-cream text-navy font-ui text-sm font-extrabold border-2 border-navy hover:bg-navy hover:text-white transition-colors"
                  >
                    Request Samples
                  </Link>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
