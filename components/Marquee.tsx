"use client";

import React from "react";
import { marqueeItems } from "@/lib/data";

interface MarqueeProps {
  items?: string[];
  bgColor?: string;
  textColor?: string;
  accentColor?: string;
  direction?: "left" | "right";
  rotate?: string;
  size?: "md" | "lg";
}

export default function Marquee({
  items = marqueeItems,
  bgColor = "#FFD84D",
  textColor = "#191D35",
  accentColor = "#FF4FA3",
  direction = "left",
  rotate = "",
  size = "lg",
}: MarqueeProps) {
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div
      className={`relative w-full overflow-hidden border-y-[3px] border-navy ${rotate}`}
      style={{ backgroundColor: bgColor, color: textColor }}
    >
      <div
        className={`${
          direction === "left"
            ? "animate-marquee-left"
            : "animate-marquee-right"
        } items-center py-4 sm:py-5`}
      >
        {repeated.map((label, idx) => (
          <span
            key={idx}
            className={`inline-flex items-center font-display font-bold uppercase tracking-tight whitespace-nowrap ${
              size === "lg"
                ? "text-2xl sm:text-4xl md:text-5xl px-5 sm:px-8"
                : "text-lg sm:text-2xl px-4 sm:px-6"
            }`}
          >
            {label}
            <span
              className="ml-5 sm:ml-8 inline-block select-none"
              style={{ color: accentColor }}
              aria-hidden="true"
            >
              ✳
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
