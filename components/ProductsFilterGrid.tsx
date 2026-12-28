"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { products } from "@/lib/products";

const filterGroups = [
  { id: "all", label: "All Products (10)" },
  {
    id: "fabric",
    label: "Fabric & Neck Labels",
    slugs: ["woven-labels", "printed-labels", "satin-labels", "cotton-labels"],
  },
  {
    id: "tags",
    label: "Hang Tags & Compliance",
    slugs: ["hang-tags", "care-labels", "size-labels", "barcode-labels"],
  },
  {
    id: "stickers",
    label: "Stickers & Packaging",
    slugs: ["custom-stickers", "packaging-labels"],
  },
];

export default function ProductsFilterGrid() {
  const [activeGroup, setActiveGroup] = useState("all");

  const filtered =
    activeGroup === "all"
      ? products
      : products.filter((p) => {
          const group = filterGroups.find((g) => g.id === activeGroup);
          return group?.slugs?.includes(p.slug);
        });

  return (
    <div>
      {/* Filter Pills */}
      <div className="flex flex-wrap gap-2.5 mb-10">
        {filterGroups.map((g) => {
          const active = activeGroup === g.id;
          return (
            <button
              key={g.id}
              type="button"
              onClick={() => setActiveGroup(g.id)}
              className={`px-5 py-2.5 rounded-full font-ui text-sm font-extrabold border-2 border-navy transition-all cursor-pointer ${
                active
                  ? "bg-navy text-white shadow-studio-sm -translate-y-0.5"
                  : "bg-white text-navy hover:bg-yellow"
              }`}
            >
              {g.label}
            </button>
          );
        })}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((product, idx) => (
          <motion.article
            key={product.slug}
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: idx * 0.04 }}
            className="group rounded-[2rem] border-[3px] border-navy shadow-studio overflow-hidden flex flex-col justify-between p-5 sm:p-6 transition-transform hover:-translate-y-1"
            style={{
              backgroundColor: product.accentColor,
              color: product.textColor,
            }}
          >
            <div>
              <div className="relative aspect-[16/11] w-full rounded-2xl overflow-hidden border-2 border-navy bg-white mb-5">
                <Image
                  src={product.image}
                  alt={product.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="flex items-center justify-between gap-2 mb-2">
                <span
                  className="inline-block px-3 py-1 rounded-full font-ui text-[11px] font-extrabold uppercase tracking-wider border-2 border-navy"
                  style={{
                    backgroundColor: product.badgeColor,
                    color: product.badgeTextColor,
                  }}
                >
                  MOQ {product.moq}
                </span>
                <span className="font-ui text-xs font-bold opacity-80">
                  {product.leadTime}
                </span>
              </div>

              <h2 className="font-display font-bold text-2xl sm:text-3xl mb-2">
                {product.name}
              </h2>
              <p
                className="text-sm leading-relaxed mb-5"
                style={{
                  color:
                    product.textColor === "#FFFFFF"
                      ? "rgba(255,255,255,0.9)"
                      : "rgba(25,29,53,0.82)",
                }}
              >
                {product.description}
              </p>
            </div>

            <Link
              href={`/products/${product.slug}`}
              className="inline-flex items-center justify-between w-full px-5 py-3 rounded-full bg-white text-navy font-ui text-sm font-extrabold border-2 border-navy hover:bg-yellow transition-colors"
            >
              <span>Explore {product.shortName}</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:rotate-45" />
            </Link>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
