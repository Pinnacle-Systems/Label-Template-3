"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { industries } from "@/lib/data";
import { ScrollReveal } from "./MotionPrimitives";

export default function Industries() {
  return (
    <section className="relative py-20 sm:py-28 bg-white border-b-[3px] border-navy">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="max-w-3xl">
            <span className="inline-block px-3.5 py-1.5 rounded-full bg-orange text-white font-ui text-xs font-extrabold uppercase tracking-wider border-2 border-navy mb-4">
              Who We Craft For
            </span>
            <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-[0.98] tracking-tight text-navy">
              BUILT FOR EVERY CORNER OF{" "}
              <span className="text-purple">APPAREL.</span>
            </h2>
          </div>

          <Link
            href="/industries"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-cream text-navy font-ui text-sm font-extrabold border-2 border-navy shadow-studio-sm hover:bg-yellow transition-colors self-start md:self-auto"
          >
            Explore All Industries
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((ind, idx) => (
            <motion.div
              key={ind.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.5, delay: (idx % 3) * 0.08 }}
              className="group rounded-[2rem] border-[3px] border-navy shadow-studio overflow-hidden flex flex-col justify-between p-5 sm:p-6 transition-transform duration-300 hover:-translate-y-1.5"
              style={{
                backgroundColor: ind.color,
                color: ind.textColor,
              }}
            >
              <div>
                <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border-2 border-navy bg-white mb-5">
                  <Image
                    src={ind.image}
                    alt={ind.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <h3 className="font-display font-bold text-2xl sm:text-3xl mb-2">
                  {ind.name}
                </h3>
                <p
                  className="text-sm sm:text-base leading-relaxed mb-4"
                  style={{
                    color:
                      ind.textColor === "#FFFFFF"
                        ? "rgba(255,255,255,0.88)"
                        : "rgba(25,29,53,0.82)",
                  }}
                >
                  {ind.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {ind.products.map((p) => (
                  <span
                    key={p}
                    className="px-3 py-1 rounded-full bg-white text-navy font-ui text-[11px] font-extrabold border border-navy"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
