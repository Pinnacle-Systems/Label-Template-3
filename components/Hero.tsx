"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";
import { ArrowRight, Sparkles, Tag, Sticker, Layers } from "lucide-react";
import { siteImages } from "@/lib/images";
import { MagneticWrap, FloatingElement } from "./MotionPrimitives";

const rotatingWords = ["UNMISSABLE.", "COLORFUL.", "TACTILE.", "MEMORABLE."];

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [wordIndex, setWordIndex] = useState(0);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 20 });

  const layerSlowX = useTransform(smoothX, [-1, 1], [-14, 14]);
  const layerSlowY = useTransform(smoothY, [-1, 1], [-10, 10]);
  const layerFastX = useTransform(smoothX, [-1, 1], [18, -18]);
  const layerFastY = useTransform(smoothY, [-1, 1], [14, -14]);

  useEffect(() => {
    const timer = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % rotatingWords.length);
    }, 2600);
    return () => clearInterval(timer);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReduced || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    mouseX.set(x);
    mouseY.set(y);
  };

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative w-full bg-cream bg-studio-grid overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      {/* Decorative vibrant background blobs & shapes */}
      <FloatingElement
        duration={7}
        offset={14}
        rotate={6}
        className="pointer-events-none absolute -top-16 -right-16 w-64 h-64 rounded-full bg-yellow/60 border-[3px] border-navy/10 hidden md:block"
      >
        <div className="w-full h-full" />
      </FloatingElement>
      <FloatingElement
        duration={8}
        offset={12}
        rotate={-8}
        className="pointer-events-none absolute bottom-12 -left-16 w-48 h-48 rounded-3xl bg-pink/30 border-[3px] border-navy/10 rotate-12 hidden lg:block"
      >
        <div className="w-full h-full" />
      </FloatingElement>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* LEFT: Bold Editorial Copy */}
          <div className="lg:col-span-6 space-y-6 sm:space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white border-2 border-navy shadow-studio-sm"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-green animate-pulse" />
              <span className="font-ui text-xs sm:text-sm font-extrabold uppercase tracking-wider text-navy">
                Creative Label &amp; Packaging Manufacturing
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-display font-bold text-5xl sm:text-6xl lg:text-[4.6rem] xl:text-[5.2rem] leading-[0.94] tracking-[-0.03em] text-navy"
            >
              SMALL{" "}
              <span className="inline-block px-3 py-0.5 rounded-2xl bg-yellow border-[3px] border-navy shadow-studio-sm -rotate-1">
                DETAILS.
              </span>
              <br />
              <span className="text-electric">BIG</span>{" "}
              <span className="text-orange">BRAND</span>
              <br />
              ENERGY.
            </motion.h1>

            {/* Rotating tagline pill */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2 }}
              className="flex flex-wrap items-center gap-2 text-lg sm:text-xl font-display font-bold text-navy"
            >
              <span>Make every stitch</span>
              <span className="relative inline-flex h-9 min-w-[165px] items-center justify-center overflow-hidden rounded-full bg-pink px-4 text-white border-2 border-navy">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={rotatingWords[wordIndex]}
                    initial={{ y: 24, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -24, opacity: 0 }}
                    transition={{ duration: 0.35, ease: "easeInOut" }}
                    className="inline-block text-sm sm:text-base tracking-wide"
                  >
                    {rotatingWords[wordIndex]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.26 }}
              className="text-base sm:text-lg text-navy/80 leading-relaxed max-w-xl"
            >
              We create colorful, creative, and premium garment labels, custom
              tags, stickers, and branding solutions that make every product
              stand out — built for indie studios and global apparel brands.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.34 }}
              className="flex flex-wrap items-center gap-4 pt-1"
            >
              <MagneticWrap>
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-electric text-white font-ui text-sm sm:text-base font-extrabold border-2 border-navy shadow-studio hover:bg-orange hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all"
                >
                  Explore Products
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </MagneticWrap>

              <MagneticWrap>
                <Link
                  href="/quote"
                  className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-white text-navy font-ui text-sm sm:text-base font-extrabold border-2 border-navy shadow-studio hover:bg-yellow hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all"
                >
                  <Sparkles className="w-4 h-4 text-orange" />
                  Let&apos;s Create Together
                </Link>
              </MagneticWrap>
            </motion.div>

            {/* Quick trust row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.48 }}
              className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-3 text-xs sm:text-sm font-ui font-bold text-navy/70"
            >
              <span className="inline-flex items-center gap-1.5">
                <Tag className="w-4 h-4 text-electric" />
                10+ Product Categories
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-orange" />
                Low MOQ &amp; Bulk Runs
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Sticker className="w-4 h-4 text-pink" />
                Pantone Color Matching
              </span>
            </motion.div>
          </div>

          {/* RIGHT: Interactive Layered Product Collage */}
          <div className="lg:col-span-6 relative min-h-[430px] sm:min-h-[520px] lg:min-h-[560px] flex items-center justify-center">
            {/* Background bold geometric shape */}
            <motion.div
              style={{ x: layerSlowX, y: layerSlowY }}
              className="absolute w-[84%] h-[82%] rounded-[2.5rem] bg-electric border-[3px] border-navy shadow-studio-lg rotate-3"
            />

            {/* Main center studio photograph */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
              animate={{ opacity: 1, scale: 1, rotate: -2 }}
              transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              style={{ x: layerSlowX, y: layerSlowY }}
              className="relative w-[78%] aspect-[4/5] sm:aspect-[4/4.3] rounded-[2rem] overflow-hidden border-[3px] border-navy shadow-studio bg-white z-10"
            >
              <Image
                src={siteImages.wovenLabels.src}
                alt={siteImages.wovenLabels.alt}
                fill
                priority
                sizes="(max-width: 1024px) 85vw, 42vw"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-navy/85 via-navy/35 to-transparent">
                <span className="inline-block px-3 py-1 rounded-full bg-yellow text-navy font-ui text-[11px] font-extrabold uppercase tracking-wider border border-navy mb-1">
                  Signature Weave
                </span>
                <p className="font-display font-bold text-white text-lg leading-tight">
                  High-Density Woven Labels
                </p>
              </div>
            </motion.div>

            {/* Floating Hang Tag card (Top-Left) */}
            <motion.div
              initial={{ opacity: 0, x: -30, y: -20 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.7, delay: 0.32 }}
              style={{ x: layerFastX, y: layerFastY }}
              className="absolute -top-2 left-0 sm:left-2 w-36 sm:w-44 rounded-2xl bg-orange p-2 border-[3px] border-navy shadow-studio -rotate-6 z-20"
            >
              <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden border-2 border-navy bg-white">
                <Image
                  src={siteImages.hangTags.src}
                  alt={siteImages.hangTags.alt}
                  fill
                  sizes="180px"
                  className="object-cover"
                />
              </div>
              <div className="pt-2 px-1 flex items-center justify-between text-white">
                <span className="font-display font-bold text-xs sm:text-sm">
                  Hang Tags
                </span>
                <span className="w-2.5 h-2.5 rounded-full bg-yellow border border-navy" />
              </div>
            </motion.div>

            {/* Floating Sticker card (Bottom-Right) */}
            <motion.div
              initial={{ opacity: 0, x: 30, y: 20 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.7, delay: 0.42 }}
              style={{ x: layerFastX, y: layerFastY }}
              className="absolute -bottom-3 right-0 sm:right-2 w-40 sm:w-48 rounded-2xl bg-yellow p-2 border-[3px] border-navy shadow-studio rotate-6 z-20"
            >
              <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden border-2 border-navy bg-white">
                <Image
                  src={siteImages.customStickers.src}
                  alt={siteImages.customStickers.alt}
                  fill
                  sizes="200px"
                  className="object-cover"
                />
              </div>
              <div className="pt-2 px-1 flex items-center justify-between text-navy">
                <span className="font-display font-bold text-xs sm:text-sm">
                  Die-Cut Stickers
                </span>
                <span className="w-2.5 h-2.5 rounded-full bg-pink border border-navy" />
              </div>
            </motion.div>

            {/* Playful badge pill (Mid-Right) */}
            <FloatingElement
              duration={4.5}
              offset={8}
              rotate={4}
              className="absolute top-14 -right-2 sm:right-0 z-30"
            >
              <div className="px-4 py-2.5 rounded-2xl bg-green border-2 border-navy shadow-studio-sm font-display font-bold text-navy text-xs sm:text-sm flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" />
                500+ Wash Safe
              </div>
            </FloatingElement>

            {/* Playful swatch pill (Bottom-Left) */}
            <FloatingElement
              duration={5.8}
              offset={9}
              rotate={-3}
              className="absolute bottom-14 -left-1 sm:left-1 z-30"
            >
              <div className="px-3.5 py-2 rounded-full bg-white border-2 border-navy shadow-studio-sm flex items-center gap-1.5">
                {["#315BFF", "#FF6838", "#FFD84D", "#FF4FA3", "#8BCF63"].map(
                  (c) => (
                    <span
                      key={c}
                      className="w-4 h-4 rounded-full border border-navy"
                      style={{ backgroundColor: c }}
                    />
                  )
                )}
              </div>
            </FloatingElement>
          </div>
        </div>
      </div>
    </section>
  );
}
