"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Sparkles, Tag, MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { FloatingElement, MagneticWrap, ScrollReveal } from "./MotionPrimitives";

export default function CTASection() {
  return (
    <section className="relative py-20 sm:py-28 bg-orange text-white border-b-[3px] border-navy overflow-hidden">
      {/* Floating playful decorative elements */}
      <FloatingElement
        duration={5.5}
        offset={14}
        rotate={10}
        className="pointer-events-none absolute top-10 left-8 hidden lg:flex w-20 h-20 rounded-3xl bg-yellow text-navy border-[3px] border-navy shadow-studio-sm items-center justify-center"
      >
        <Tag className="w-9 h-9 -rotate-12" />
      </FloatingElement>

      <FloatingElement
        duration={6.5}
        offset={12}
        rotate={-12}
        className="pointer-events-none absolute bottom-10 right-10 hidden lg:flex w-20 h-20 rounded-full bg-pink text-white border-[3px] border-navy shadow-studio-sm items-center justify-center"
      >
        <Sparkles className="w-9 h-9" />
      </FloatingElement>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <ScrollReveal className="space-y-7">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white text-navy font-ui text-xs sm:text-sm font-extrabold uppercase tracking-wider border-2 border-navy shadow-studio-sm">
            Let&apos;s Build Something Memorable
          </span>

          <h2 className="font-display font-bold text-4xl sm:text-6xl lg:text-7xl leading-[0.96] tracking-tight">
            READY TO GIVE YOUR BRAND ITS{" "}
            <span className="inline-block px-3 py-0.5 rounded-2xl bg-yellow text-navy border-[3px] border-navy -rotate-1">
              OWN
            </span>{" "}
            IDENTITY?
          </h2>

          <p className="text-lg sm:text-xl text-white/95 max-w-2xl mx-auto leading-relaxed">
            Let&apos;s create labels, tags, and stickers that people remember.
            Share your idea and receive a tailored quote and digital proof.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <MagneticWrap>
              <Link
                href="/quote"
                className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-navy text-white font-ui text-base font-extrabold border-2 border-navy shadow-studio hover:bg-yellow hover:text-navy transition-colors"
              >
                START YOUR PROJECT
                <ArrowUpRight className="w-5 h-5" />
              </Link>
            </MagneticWrap>
            <a
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-green text-navy font-ui text-base font-extrabold border-2 border-navy shadow-studio hover:bg-white transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp Enquiry
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
