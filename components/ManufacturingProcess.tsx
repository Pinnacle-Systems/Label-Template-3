"use client";

import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { processSteps } from "@/lib/data";
import { ScrollReveal } from "./MotionPrimitives";

export default function ManufacturingProcess() {
  const sectionRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !progressRef.current || !sectionRef.current) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        progressRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            end: "bottom 75%",
            scrub: 0.6,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-20 sm:py-28 bg-navy text-white border-b-[3px] border-navy overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-3xl">
            <span className="inline-block px-3.5 py-1.5 rounded-full bg-yellow text-navy font-ui text-xs font-extrabold uppercase tracking-wider border-2 border-white/20 mb-4">
              How It Happens
            </span>
            <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-[0.98] tracking-tight">
              FROM YOUR <span className="text-yellow">IDEA</span> TO THE{" "}
              <span className="text-pink">FINISHED</span> DETAIL.
            </h2>
          </div>
          <p className="text-white/75 text-sm sm:text-base max-w-sm">
            A transparent, six-step workflow built for speed, color fidelity,
            and stress-free global dispatch.
          </p>
        </ScrollReveal>

        {/* Animated GSAP ScrollTrigger Progress Bar (Desktop) */}
        <div className="hidden lg:block relative h-3 rounded-full bg-white/15 border border-white/20 mb-10 overflow-hidden">
          <div
            ref={progressRef}
            className="h-full w-full origin-left bg-gradient-to-r from-electric via-yellow via-pink to-green"
            style={{ transform: "scaleX(0)" }}
          />
        </div>

        {/* 6 Step Timeline Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {processSteps.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.5,
                delay: (idx % 3) * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -5 }}
              className="rounded-[2rem] bg-white/5 border-2 border-white/15 p-6 sm:p-7 flex flex-col gap-4 hover:bg-white/10 transition-colors"
            >
              <div className="flex items-center justify-between">
                <span
                  className="inline-flex items-center justify-center w-14 h-14 rounded-2xl font-display font-bold text-2xl border-2 border-navy shadow-studio-sm"
                  style={{
                    backgroundColor: step.color,
                    color: step.textColor,
                  }}
                >
                  {step.number}
                </span>
                <span className="font-ui text-xs font-bold uppercase tracking-widest text-white/45">
                  Step {step.number} / 06
                </span>
              </div>

              <div>
                <h3 className="font-display font-bold text-2xl sm:text-3xl mb-2">
                  {step.title}
                </h3>
                <p className="text-white/75 text-sm sm:text-base leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
