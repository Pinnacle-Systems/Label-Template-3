"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { siteImages } from "@/lib/images";
import { stats } from "@/lib/data";
import { ScrollReveal, MagneticWrap } from "./MotionPrimitives";

export default function BrandImpact() {
  return (
    <section className="relative py-20 sm:py-28 bg-cream bg-studio-dots border-b-[3px] border-navy overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-[2.5rem] bg-purple text-white border-[3px] border-navy shadow-studio-lg p-7 sm:p-12 lg:p-16 relative overflow-hidden">
          {/* Decorative shapes */}
          <div className="pointer-events-none absolute -top-12 -right-12 w-48 h-48 rounded-full bg-yellow/25 border-2 border-white/20" />
          <div className="pointer-events-none absolute -bottom-14 left-12 w-36 h-36 rounded-3xl bg-pink/30 rotate-12" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
            <ScrollReveal className="lg:col-span-7 space-y-6">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-yellow text-navy font-ui text-xs font-extrabold uppercase tracking-wider border-2 border-navy">
                <Sparkles className="w-3.5 h-3.5" />
                Identity That Lasts
              </span>
              <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-[0.98] tracking-tight">
                YOUR BRAND HAS A PERSONALITY.{" "}
                <span className="text-yellow">YOUR LABEL</span> SHOULD TOO.
              </h2>
              <p className="text-white/90 text-base sm:text-lg leading-relaxed max-w-2xl">
                From the first touch of thick cotton cardstock to the soft edge
                of an ultrasonic-cut woven neck label, every detail shapes how
                customers perceive your garments. We pair studio-grade creative
                direction with precision textile manufacturing.
              </p>

              <div className="pt-2">
                <MagneticWrap>
                  <Link
                    href="/customization"
                    className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-yellow text-navy font-ui text-sm sm:text-base font-extrabold border-2 border-navy shadow-studio-sm hover:bg-white transition-colors"
                  >
                    Explore Customization Options
                    <ArrowUpRight className="w-5 h-5" />
                  </Link>
                </MagneticWrap>
              </div>
            </ScrollReveal>

            <motion.div
              initial={{ opacity: 0, scale: 0.94, rotate: 2 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 2 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65 }}
              className="lg:col-span-5"
            >
              <div className="relative aspect-[4/4] w-full rounded-[2rem] overflow-hidden border-[3px] border-navy shadow-studio bg-white">
                <Image
                  src={siteImages.studioFlatlay.src}
                  alt={siteImages.studioFlatlay.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>

        {/* Animated Stats Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mt-8 sm:mt-10">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="rounded-3xl bg-white border-[3px] border-navy shadow-studio-sm p-5 sm:p-6 flex flex-col gap-1"
            >
              <span
                className="font-display font-bold text-3xl sm:text-5xl leading-none"
                style={{ color: stat.color }}
              >
                {stat.value}
              </span>
              <span className="font-ui text-xs sm:text-sm font-bold text-navy/75 mt-1">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
