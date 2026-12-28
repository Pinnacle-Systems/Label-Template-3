import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Palette, Scissors, Layers, Sparkles, CheckCircle2 } from "lucide-react";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Customization Guide — Materials, Folds & Finishes",
  description:
    "Explore our full range of woven fold styles, cardstock weights, hot foils, Pantone yarn matching, eco materials, cords, eyelets, and sticker finishes.",
};

const customBlocks = [
  {
    title: "Label Fold Styles",
    color: "#315BFF",
    textColor: "#FFFFFF",
    icon: Scissors,
    items: [
      "End Fold (classic clean side hems)",
      "Center Fold (ideal for necklines & pockets)",
      "Manhattan Fold (tucked top & bottom edges)",
      "Loop Fold (smooth U-bend care & size tabs)",
      "Straight Cut (heat or ultrasonic soft edge)",
      "Custom Die-Cut Shapes & Iron-On Backing",
    ],
  },
  {
    title: "Colors & Yarn Systems",
    color: "#FF6838",
    textColor: "#FFFFFF",
    icon: Palette,
    items: [
      "Up to 8 Pantone-matched jacquard thread colors",
      "Metallic gold, silver & iridescent lurex yarn",
      "Vibrant CMYK + Spot Pantone printing",
      "Soft-hand water-based eco inks",
      "Custom-dyed satin & cotton twill tape bases",
      "Neon & high-contrast streetwear palettes",
    ],
  },
  {
    title: "Materials & Eco Options",
    color: "#8BCF63",
    textColor: "#191D35",
    icon: Layers,
    items: [
      "High-Density Damask & Recycled Polyester Yarn",
      "100% Organic Unbleached Cotton Twill",
      "Double-Faced Pearl & Matte Satin Ribbon",
      "350–700 GSM Cotton & Kraft Cardstock",
      "Weatherproof Matte, Gloss & Holo Vinyl",
      "FSC-Certified Papers & Compostable Seals",
    ],
  },
  {
    title: "Premium Finishing Extras",
    color: "#FF4FA3",
    textColor: "#FFFFFF",
    icon: Sparkles,
    items: [
      "Hot Foil Stamping (Gold, Silver, Rose, Holo)",
      "Blind Emboss & Deep Letterpress Deboss",
      "Spot UV Gloss Highlighting",
      "Brass, Matte Black & Painted Metal Eyelets",
      "Waxed Cotton Cords, Grosgrain & Safety Pins",
      "Variable QR Codes, Serials & Barcode Data",
    ],
  },
];

export default function CustomizationPage() {
  return (
    <>
      <section className="py-16 sm:py-24 bg-cream bg-studio-grid border-b-[3px] border-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-14">
            <span className="inline-block px-3.5 py-1.5 rounded-full bg-pink text-white font-ui text-xs font-extrabold uppercase tracking-wider border-2 border-navy mb-4">
              Custom Lab
            </span>
            <h1 className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl leading-[0.95] tracking-tight text-navy mb-5">
              DIAL IN EVERY <span className="text-electric">THREAD,</span>{" "}
              <span className="text-orange">FOIL</span> &amp;{" "}
              <span className="text-purple">FOLD.</span>
            </h1>
            <p className="text-navy/80 text-base sm:text-lg leading-relaxed">
              Mix and match materials, textures, Pantone palettes, and finishing
              details to create a trim system that feels unmistakably yours.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {customBlocks.map((block) => {
              const Icon = block.icon;
              return (
                <div
                  key={block.title}
                  className="rounded-[2.25rem] border-[3px] border-navy shadow-studio p-7 sm:p-9"
                  style={{
                    backgroundColor: block.color,
                    color: block.textColor,
                  }}
                >
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-white text-navy border-2 border-navy shadow-studio-sm flex items-center justify-center">
                      <Icon className="w-7 h-7" />
                    </div>
                    <h2 className="font-display font-bold text-2xl sm:text-3xl">
                      {block.title}
                    </h2>
                  </div>

                  <ul className="space-y-3">
                    {block.items.map((it) => (
                      <li
                        key={it}
                        className="flex items-center gap-3 font-medium text-sm sm:text-base"
                      >
                        <CheckCircle2 className="w-5 h-5 shrink-0 opacity-90" />
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/quote"
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-navy text-white font-ui text-base font-extrabold border-2 border-navy shadow-studio hover:bg-yellow hover:text-navy transition-colors"
            >
              Request a Custom Spec Quote
              <ArrowUpRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
