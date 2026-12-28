import type { Metadata } from "next";
import ProductsFilterGrid from "@/components/ProductsFilterGrid";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "All Products — Garment Labels, Hang Tags & Stickers",
  description:
    "Browse all 10 customizable garment branding categories including woven labels, printed labels, satin labels, cotton labels, hang tags, care labels, size tabs, stickers, packaging, and barcode labels.",
};

export default function ProductsPage() {
  return (
    <>
      <section className="py-16 sm:py-24 bg-cream bg-studio-grid border-b-[3px] border-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="inline-block px-3.5 py-1.5 rounded-full bg-electric text-white font-ui text-xs font-extrabold uppercase tracking-wider border-2 border-navy mb-4">
              Full Catalog
            </span>
            <h1 className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl leading-[0.95] tracking-tight text-navy mb-5">
              LABELS, TAGS &amp;{" "}
              <span className="text-orange">STICKERS</span> BUILT TO POP.
            </h1>
            <p className="text-navy/80 text-base sm:text-lg leading-relaxed">
              Every category is fully customizable in size, material, Pantone
              color, fold style, and finishing — ready for small capsule drops
              or global apparel runs.
            </p>
          </div>

          <ProductsFilterGrid />
        </div>
      </section>

      <CTASection />
    </>
  );
}
