"use client";

import React from "react";
import { Sparkles } from "lucide-react";

const items = [
  "CREATIVE LABELS",
  "CUSTOM TAGS",
  "PREMIUM STICKERS",
  "MADE FOR YOUR BRAND",
  "WORLDWIDE DISPATCH",
  "LOW MOQ & BULK RUNS",
];

export default function AnnouncementBar() {
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div
      className="relative w-full overflow-hidden bg-navy text-white border-b-2 border-navy py-2.5 z-50"
      aria-label="Studio highlights"
    >
      <div className="animate-marquee-left items-center gap-8">
        {repeated.map((text, idx) => (
          <span
            key={idx}
            className="inline-flex items-center gap-3 font-ui text-xs sm:text-sm font-bold tracking-[0.14em] uppercase whitespace-nowrap"
          >
            <span
              className="inline-block w-2 h-2 rounded-full"
              style={{
                backgroundColor:
                  idx % 5 === 0
                    ? "#FFD84D"
                    : idx % 5 === 1
                    ? "#FF4FA3"
                    : idx % 5 === 2
                    ? "#8BCF63"
                    : idx % 5 === 3
                    ? "#FF6838"
                    : "#315BFF",
              }}
            />
            {text}
            {idx % 2 === 0 && (
              <Sparkles className="w-3.5 h-3.5 text-yellow inline-block" />
            )}
          </span>
        ))}
      </div>
    </div>
  );
}
