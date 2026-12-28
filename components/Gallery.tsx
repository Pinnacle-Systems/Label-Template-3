"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { galleryItems } from "@/lib/data";
import { ScrollReveal } from "./MotionPrimitives";

export default function Gallery() {
  return (
    <section className="relative py-20 sm:py-28 bg-cream bg-studio-dots border-b-[3px] border-navy">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="max-w-3xl">
            <span className="inline-block px-3.5 py-1.5 rounded-full bg-electric text-white font-ui text-xs font-extrabold uppercase tracking-wider border-2 border-navy mb-4">
              Lookbook Gallery
            </span>
            <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-[0.98] tracking-tight text-navy">
              CLOSE-UPS, TEXTURES &amp;{" "}
              <span className="text-pink">FRESH</span> DROPS.
            </h2>
          </div>
          <p className="text-navy/75 text-sm sm:text-base max-w-sm">
            Macro details across woven damask, satin ribbons, custom hang tags,
            stickers, and unboxing kits.
          </p>
        </ScrollReveal>

        {/* Responsive Masonry-style Grid using CSS columns */}
        <div className="columns-1 sm:columns-2 lg:columns-4 gap-5 space-y-5">
          {galleryItems.map((item, idx) => (
            <motion.figure
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, delay: (idx % 4) * 0.06 }}
              className="break-inside-avoid group relative rounded-[1.75rem] border-[3px] border-navy shadow-studio-sm overflow-hidden bg-white p-2.5"
            >
              <div
                className={`relative w-full ${item.aspect} rounded-2xl overflow-hidden border-2 border-navy bg-cream`}
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                />
              </div>
              <figcaption className="pt-3 pb-1 px-1 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="font-display font-bold text-base text-navy truncate">
                    {item.title}
                  </p>
                  <p className="font-ui text-xs font-bold text-navy/60">
                    {item.category}
                  </p>
                </div>
                <span
                  className="w-4 h-4 rounded-full border-2 border-navy shrink-0"
                  style={{ backgroundColor: item.color }}
                />
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
