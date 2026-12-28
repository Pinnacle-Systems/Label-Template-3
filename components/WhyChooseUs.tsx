"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Palette,
  Layers,
  Sparkles,
  Factory,
  Gauge,
  Truck,
} from "lucide-react";
import { whyChooseUsItems } from "@/lib/data";
import { ScrollReveal } from "./MotionPrimitives";

const iconMap = {
  Palette,
  Layers,
  Sparkles,
  Factory,
  Gauge,
  Truck,
};

export default function WhyChooseUs() {
  return (
    <section className="relative py-20 sm:py-28 bg-white border-b-[3px] border-navy">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="max-w-3xl mb-12 sm:mb-16">
          <span className="inline-block px-3.5 py-1.5 rounded-full bg-green text-navy font-ui text-xs font-extrabold uppercase tracking-wider border-2 border-navy mb-4">
            Why Brands Choose Us
          </span>
          <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-[0.98] tracking-tight text-navy">
            DESIGN STUDIO HEART.{" "}
            <span className="text-orange">FACTORY</span> PRECISION.
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyChooseUsItems.map((item, idx) => {
            const Icon = iconMap[item.icon as keyof typeof iconMap] ?? Sparkles;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: (idx % 3) * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -6 }}
                className="group rounded-[2rem] bg-cream border-[3px] border-navy shadow-studio p-6 sm:p-8 flex flex-col gap-5"
              >
                <div
                  className="w-16 h-16 rounded-2xl border-2 border-navy shadow-studio-sm flex items-center justify-center transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105"
                  style={{
                    backgroundColor: item.color,
                    color: item.textColor,
                  }}
                >
                  <Icon className="w-8 h-8" />
                </div>

                <div>
                  <h3 className="font-display font-bold text-2xl text-navy mb-2">
                    {item.title}
                  </h3>
                  <p className="text-navy/75 text-sm sm:text-base leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
