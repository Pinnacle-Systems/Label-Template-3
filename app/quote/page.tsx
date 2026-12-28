import type { Metadata } from "next";
import { Suspense } from "react";
import QuoteFormClient from "@/components/QuoteFormClient";
import ContactForm from "@/components/ContactForm";
import FAQ from "@/components/FAQ";

export const metadata: Metadata = {
  title: "Get a Custom Quote",
  description:
    "Request a tailored quote for custom woven labels, printed fabric labels, hang tags, custom stickers, care labels, size tabs, and packaging branding.",
};

export default function QuotePage() {
  return (
    <>
      <section className="py-16 sm:py-24 bg-purple text-white border-b-[3px] border-navy">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-block px-4 py-1.5 rounded-full bg-yellow text-navy font-ui text-xs font-extrabold uppercase tracking-wider border-2 border-navy mb-4">
              Free Quote &amp; Proof Guidance
            </span>
            <h1 className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl leading-[0.95] tracking-tight mb-4">
              START YOUR <span className="text-yellow">PROJECT.</span>
            </h1>
            <p className="text-white/90 text-base sm:text-lg leading-relaxed">
              Share your label category, estimated quantity, and finishing
              wishes. We&apos;ll help you pick the right material and prepare a
              crisp production proof.
            </p>
          </div>

          <Suspense fallback={<ContactForm />}>
            <QuoteFormClient />
          </Suspense>
        </div>
      </section>

      <FAQ />
    </>
  );
}
