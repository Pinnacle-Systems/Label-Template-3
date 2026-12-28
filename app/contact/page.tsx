import type { Metadata } from "next";
import { Mail, Phone, MapPin, Clock, MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us — ThreadPop Studio",
  description:
    "Get in touch with ThreadPop for custom garment label samples, bulk production quotes, artwork support, and worldwide shipping inquiries.",
};

export default function ContactPage() {
  return (
    <section className="py-16 sm:py-24 bg-cream bg-studio-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <span className="inline-block px-3.5 py-1.5 rounded-full bg-green text-navy font-ui text-xs font-extrabold uppercase tracking-wider border-2 border-navy mb-4">
            Say Hello
          </span>
          <h1 className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl leading-[0.95] tracking-tight text-navy mb-4">
            LET&apos;S TALK <span className="text-electric">LABELS.</span>
          </h1>
          <p className="text-navy/80 text-base sm:text-lg leading-relaxed">
            Questions about materials, MOQs, artwork proofs, or global export
            timelines? Drop us a line or start a WhatsApp chat directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Info Cards */}
          <div className="lg:col-span-4 space-y-5">
            <div className="rounded-[2rem] bg-electric text-white border-[3px] border-navy shadow-studio p-6 space-y-4">
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-yellow shrink-0 mt-0.5" />
                <div>
                  <p className="font-ui text-xs font-extrabold uppercase tracking-wider opacity-75">
                    Email
                  </p>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="font-display font-bold text-lg hover:underline break-all"
                  >
                    {siteConfig.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-yellow shrink-0 mt-0.5" />
                <div>
                  <p className="font-ui text-xs font-extrabold uppercase tracking-wider opacity-75">
                    Phone
                  </p>
                  <a
                    href={`tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`}
                    className="font-display font-bold text-lg hover:underline"
                  >
                    {siteConfig.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-yellow shrink-0 mt-0.5" />
                <div>
                  <p className="font-ui text-xs font-extrabold uppercase tracking-wider opacity-75">
                    Studio
                  </p>
                  <p className="font-body text-sm leading-relaxed">
                    {siteConfig.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-yellow shrink-0 mt-0.5" />
                <div>
                  <p className="font-ui text-xs font-extrabold uppercase tracking-wider opacity-75">
                    Hours
                  </p>
                  <p className="font-body text-sm">{siteConfig.hours}</p>
                </div>
              </div>
            </div>

            <a
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3 rounded-[2rem] bg-green text-navy border-[3px] border-navy shadow-studio p-6 hover:bg-yellow transition-colors"
            >
              <div>
                <p className="font-ui text-xs font-extrabold uppercase tracking-wider">
                  Instant Chat
                </p>
                <p className="font-display font-bold text-2xl">
                  WhatsApp Enquiry
                </p>
              </div>
              <span className="w-12 h-12 rounded-2xl bg-white border-2 border-navy flex items-center justify-center shrink-0">
                <MessageCircle className="w-6 h-6" />
              </span>
            </a>
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-8">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
