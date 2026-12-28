"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { products } from "@/lib/products";
import { ScrollReveal } from "./MotionPrimitives";

export default function ProductShowcase() {
  return (
    <section
      id="products"
      className="relative py-20 sm:py-28 bg-white border-b-[3px] border-navy"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-pink text-white font-ui text-xs font-extrabold uppercase tracking-wider border-2 border-navy mb-4">
              Product Universe
            </span>
            <h2 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl leading-[0.98] tracking-tight text-navy">
              GOOD PRODUCTS DESERVE{" "}
              <span className="text-electric underline decoration-yellow decoration-[6px] underline-offset-4">
                GREAT LABELS.
              </span>
            </h2>
          </div>

          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-navy text-white font-ui text-sm font-extrabold border-2 border-navy shadow-studio-sm hover:bg-orange transition-colors self-start md:self-auto"
          >
            View All 10 Products
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </ScrollReveal>

        {/* Asymmetrical Bento / Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 auto-rows-[340px] sm:auto-rows-[360px]">
          {products.map((product, index) => {
            // Varied asymmetrical column spans across 12-col desktop grid
            const spanClasses =
              index === 0
                ? "lg:col-span-7"
                : index === 1
                ? "lg:col-span-5"
                : index === 2
                ? "lg:col-span-4"
                : index === 3
                ? "lg:col-span-4"
                : index === 4
                ? "lg:col-span-4"
                : index === 5
                ? "lg:col-span-5"
                : index === 6
                ? "lg:col-span-7"
                : index === 7
                ? "lg:col-span-4"
                : index === 8
                ? "lg:col-span-4"
                : "lg:col-span-4";

            return (
              <motion.article
                key={product.slug}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.55,
                  delay: (index % 3) * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`group relative rounded-[2rem] border-[3px] border-navy shadow-studio overflow-hidden flex flex-col justify-between p-5 sm:p-6 transition-transform duration-300 hover:-translate-x-1 hover:-translate-y-1 ${spanClasses}`}
                style={{
                  backgroundColor: product.accentColor,
                  color: product.textColor,
                }}
              >
                {/* Top Meta */}
                <div className="flex items-start justify-between gap-3 relative z-10">
                  <div className="max-w-[75%]">
                    <span
                      className="inline-block px-3 py-1 rounded-full font-ui text-[11px] font-extrabold uppercase tracking-wider border-2 border-navy mb-2.5"
                      style={{
                        backgroundColor: product.badgeColor,
                        color: product.badgeTextColor,
                      }}
                    >
                      MOQ {product.moq}
                    </span>
                    <h3 className="font-display font-bold text-2xl sm:text-3xl leading-tight">
                      {product.name}
                    </h3>
                    <p
                      className="mt-1.5 text-sm leading-snug line-clamp-2"
                      style={{
                        color:
                          product.textColor === "#FFFFFF"
                            ? "rgba(255,255,255,0.88)"
                            : "rgba(25,29,53,0.82)",
                      }}
                    >
                      {product.description}
                    </p>
                  </div>

                  <Link
                    href={`/products/${product.slug}`}
                    aria-label={`Explore ${product.name}`}
                    className="w-11 h-11 rounded-full bg-white text-navy border-2 border-navy flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:rotate-45 group-hover:scale-110"
                  >
                    <ArrowUpRight className="w-5 h-5" />
                  </Link>
                </div>

                {/* Bottom Product Photo Window */}
                <Link
                  href={`/products/${product.slug}`}
                  className="relative mt-4 flex-1 w-full rounded-2xl overflow-hidden border-2 border-navy bg-white min-h-[150px]"
                >
                  <Image
                    src={product.image}
                    alt={product.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                  />
                </Link>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
