import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Sparkles, CheckCircle2 } from "lucide-react";
import { siteImages } from "@/lib/images";
import { stats } from "@/lib/data";
import ManufacturingProcess from "@/components/ManufacturingProcess";
import WhyChooseUs from "@/components/WhyChooseUs";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "About Our Creative Label Studio & Factory",
  description:
    "Discover how ThreadPop blends creative branding studio aesthetics with high-precision garment label, hang tag, sticker, and textile printing manufacturing.",
};

export default function AboutPage() {
  return (
    <>
      <section className="py-16 sm:py-24 bg-cream bg-studio-grid border-b-[3px] border-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple text-white font-ui text-xs font-extrabold uppercase tracking-wider border-2 border-navy">
                <Sparkles className="w-3.5 h-3.5" />
                About ThreadPop
              </span>
              <h1 className="font-display font-bold text-5xl sm:text-6xl leading-[0.95] tracking-tight text-navy">
                HALF <span className="text-electric">DESIGN STUDIO.</span> HALF{" "}
                <span className="text-orange">LOOM LAB.</span>
              </h1>
              <p className="text-navy/80 text-base sm:text-lg leading-relaxed">
                Most garment label suppliers look like a dusty catalog from
                1999. We built ThreadPop to feel like a vibrant creative partner
                — obsessing over Pantone yarns, paper grain, foil luster, and
                soft ultrasonic edges while delivering factory-grade consistency
                at scale.
              </p>
              <ul className="space-y-2.5 text-navy font-ui font-bold text-sm sm:text-base">
                {[
                  "In-house prepress artwork & dieline preparation",
                  "Modern jacquard looms & high-speed rotary presses",
                  "Eco-conscious recycled yarns, organic cotton & FSC papers",
                  "Tracked global dispatch for indie brands & export houses",
                ].map((pt) => (
                  <li key={pt} className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-green shrink-0" />
                    {pt}
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <Link
                  href="/quote"
                  className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-electric text-white font-ui text-sm sm:text-base font-extrabold border-2 border-navy shadow-studio hover:bg-orange transition-colors"
                >
                  Work With Our Studio
                  <ArrowUpRight className="w-5 h-5" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="relative aspect-[3/4] rounded-[2rem] overflow-hidden border-[3px] border-navy shadow-studio bg-white">
                <Image
                  src={siteImages.manufacturingLoom.src}
                  alt={siteImages.manufacturingLoom.alt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[3/4] rounded-[2rem] overflow-hidden border-[3px] border-navy shadow-studio bg-white mt-8">
                <Image
                  src={siteImages.heroStudio.src}
                  alt={siteImages.heroStudio.alt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mt-14">
            {stats.map((s) => (
              <div
                key={s.label}
                className="rounded-3xl bg-white border-[3px] border-navy shadow-studio-sm p-6"
              >
                <p
                  className="font-display font-bold text-4xl sm:text-5xl"
                  style={{ color: s.color }}
                >
                  {s.value}
                </p>
                <p className="font-ui text-sm font-bold text-navy/75 mt-1">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <WhyChooseUs />
      <ManufacturingProcess />
      <CTASection />
    </>
  );
}
