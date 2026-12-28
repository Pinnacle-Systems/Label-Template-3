import type { Metadata } from "next";
import Industries from "@/components/Industries";
import CTASection from "@/components/CTASection";
import Marquee from "@/components/Marquee";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description:
    "Custom garment labels, hang tags, care labels, barcode tags, and packaging solutions tailored for fashion brands, garment manufacturers, textile mills, exporters, and retail brands.",
};

export default function IndustriesPage() {
  return (
    <>
      <section className="py-16 sm:py-24 bg-yellow text-navy border-b-[3px] border-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-block px-3.5 py-1.5 rounded-full bg-white text-navy font-ui text-xs font-extrabold uppercase tracking-wider border-2 border-navy mb-4">
            Sectors &amp; Partners
          </span>
          <h1 className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl leading-[0.95] tracking-tight max-w-4xl">
            CRAFTED FOR <span className="text-electric">MAKERS,</span>{" "}
            <span className="text-orange">EXPORTERS</span> &amp; BOLD BRANDS.
          </h1>
          <p className="mt-5 text-navy/85 text-lg max-w-2xl leading-relaxed">
            Whether you&apos;re launching a 250-piece streetwear drop or running
            high-volume export lines across multiple retail territories, our
            trims fit seamlessly into your workflow.
          </p>
        </div>
      </section>

      <Marquee
        bgColor="#191D35"
        textColor="#FFFFFF"
        accentColor="#FFD84D"
        size="md"
        items={[
          "FASHION BRANDS",
          "GARMENT FACTORIES",
          "TEXTILE MILLS",
          "EXPORTERS",
          "RETAIL CHAINS",
          "PACKAGING STUDIOS",
        ]}
      />

      <Industries />
      <CTASection />
    </>
  );
}
