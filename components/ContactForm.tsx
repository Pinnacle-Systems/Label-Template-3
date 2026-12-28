"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Send,
  CheckCircle2,
  Loader2,
  MessageCircle,
  AlertCircle,
} from "lucide-react";
import { products } from "@/lib/products";
import { siteConfig } from "@/lib/site-config";

interface FormState {
  name: string;
  company: string;
  email: string;
  phone: string;
  category: string;
  quantity: string;
  customization: string;
  message: string;
}

const initialState: FormState = {
  name: "",
  company: "",
  email: "",
  phone: "",
  category: products[0].name,
  quantity: "",
  customization: "",
  message: "",
};

export default function ContactForm({
  defaultCategory,
}: {
  defaultCategory?: string;
}) {
  const [form, setForm] = useState<FormState>({
    ...initialState,
    category: defaultCategory ?? products[0].name,
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "ready">("idle");

  const validate = () => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = "Please enter a valid email address.";
    }
    if (!form.quantity.trim()) next.quantity = "Please estimate your quantity.";
    if (!form.message.trim()) {
      next.message = "Tell us briefly about your project or artwork.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("submitting");
    // Simulate client-side validation & preparation (ready for backend/API integration)
    setTimeout(() => {
      setStatus("ready");
    }, 650);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const whatsappSummary = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    `Hi ${siteConfig.name}! Enquiry from ${form.name} (${form.company || "Independent Brand"}).\nProduct: ${form.category}\nQuantity: ${form.quantity}\nCustomization: ${form.customization || "Standard"}\nEmail: ${form.email}\nNotes: ${form.message}`
  )}`;

  if (status === "ready") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="rounded-[2.5rem] bg-green/25 border-[3px] border-navy shadow-studio-lg p-8 sm:p-10 text-navy space-y-5"
      >
        <div className="w-16 h-16 rounded-2xl bg-green border-2 border-navy shadow-studio-sm flex items-center justify-center">
          <CheckCircle2 className="w-9 h-9 text-navy" />
        </div>
        <h3 className="font-display font-bold text-3xl sm:text-4xl">
          Enquiry Validated &amp; Prepared!
        </h3>
        <p className="text-navy/80 text-base leading-relaxed">
          Thank you, <strong>{form.name}</strong>. Because this template is not
          yet connected to a live email/CRM backend, your request has{" "}
          <strong>not</strong> been transmitted automatically. Connect an API
          endpoint (e.g. Resend, Formspree, or custom backend) in{" "}
          <code className="px-1.5 py-0.5 rounded bg-white border border-navy/20 text-sm">
            components/ContactForm.tsx
          </code>{" "}
          to receive live submissions, or send your prepared summary directly on
          WhatsApp below:
        </p>

        <div className="flex flex-wrap gap-3 pt-2">
          <a
            href={whatsappSummary}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-green text-navy font-ui text-sm font-extrabold border-2 border-navy shadow-studio-sm hover:bg-yellow transition-colors"
          >
            <MessageCircle className="w-5 h-5" />
            Send Summary via WhatsApp
          </a>
          <button
            type="button"
            onClick={() => {
              setForm(initialState);
              setStatus("idle");
            }}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-navy font-ui text-sm font-extrabold border-2 border-navy hover:bg-cream transition-colors cursor-pointer"
          >
            Submit Another Request
          </button>
        </div>
      </motion.div>
    );
  }

  const inputClass =
    "w-full px-4 py-3.5 rounded-2xl bg-cream border-2 border-navy font-body text-sm sm:text-base text-navy placeholder:text-navy/45 focus:outline-none focus:ring-2 focus:ring-electric transition-shadow";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-[2.5rem] bg-white border-[3px] border-navy shadow-studio-lg p-6 sm:p-10 space-y-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b-2 border-navy/10">
        <div>
          <h3 className="font-display font-bold text-2xl sm:text-3xl text-navy">
            Tell Us What You&apos;re Making
          </h3>
          <p className="text-sm text-navy/65">
            Fields marked * are required. Demo form ready for backend integration.
          </p>
        </div>
        <span className="px-3.5 py-1 rounded-full bg-yellow border-2 border-navy font-ui text-xs font-extrabold text-navy">
          Fast Response
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className="block font-ui text-xs font-extrabold uppercase tracking-wider text-navy mb-1.5">
            Name *
          </label>
          <input
            id="name"
            name="name"
            type="text"
            value={form.name}
            onChange={handleChange}
            placeholder="Your full name"
            className={inputClass}
          />
          {errors.name && (
            <p className="mt-1.5 text-xs font-bold text-orange flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" /> {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="company" className="block font-ui text-xs font-extrabold uppercase tracking-wider text-navy mb-1.5">
            Company / Brand
          </label>
          <input
            id="company"
            name="company"
            type="text"
            value={form.company}
            onChange={handleChange}
            placeholder="e.g. Studio North Apparel"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="email" className="block font-ui text-xs font-extrabold uppercase tracking-wider text-navy mb-1.5">
            Email *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@yourbrand.com"
            className={inputClass}
          />
          {errors.email && (
            <p className="mt-1.5 text-xs font-bold text-orange flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" /> {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="block font-ui text-xs font-extrabold uppercase tracking-wider text-navy mb-1.5">
            Phone / WhatsApp
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={form.phone}
            onChange={handleChange}
            placeholder="+1 (555) 000-0000"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="category" className="block font-ui text-xs font-extrabold uppercase tracking-wider text-navy mb-1.5">
            Product Category
          </label>
          <select
            id="category"
            name="category"
            value={form.category}
            onChange={handleChange}
            className={inputClass}
          >
            {products.map((p) => (
              <option key={p.slug} value={p.name}>
                {p.name}
              </option>
            ))}
            <option value="Full Branding Kit (Multiple Items)">
              Full Branding Kit (Multiple Items)
            </option>
          </select>
        </div>

        <div>
          <label htmlFor="quantity" className="block font-ui text-xs font-extrabold uppercase tracking-wider text-navy mb-1.5">
            Estimated Quantity *
          </label>
          <input
            id="quantity"
            name="quantity"
            type="text"
            value={form.quantity}
            onChange={handleChange}
            placeholder="e.g. 1,000 pcs per SKU"
            className={inputClass}
          />
          {errors.quantity && (
            <p className="mt-1.5 text-xs font-bold text-orange flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" /> {errors.quantity}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="customization" className="block font-ui text-xs font-extrabold uppercase tracking-wider text-navy mb-1.5">
          Customization Requirements
        </label>
        <input
          id="customization"
          name="customization"
          type="text"
          value={form.customization}
          onChange={handleChange}
          placeholder="e.g. End fold, 40×60mm, matte cotton cardstock, gold foil, cotton cord..."
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="message" className="block font-ui text-xs font-extrabold uppercase tracking-wider text-navy mb-1.5">
          Message &amp; Artwork Details *
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          value={form.message}
          onChange={handleChange}
          placeholder="Tell us about your brand colors, target delivery date, or attach/mention artwork links..."
          className={inputClass}
        />
        {errors.message && (
          <p className="mt-1.5 text-xs font-bold text-orange flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5" /> {errors.message}
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-4 pt-2">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-electric text-white font-ui text-base font-extrabold border-2 border-navy shadow-studio hover:bg-orange transition-colors disabled:opacity-60 cursor-pointer"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Preparing Enquiry...
            </>
          ) : (
            <>
              <Send className="w-5 h-5" />
              Prepare Quote Request
            </>
          )}
        </button>

        <a
          href={siteConfig.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-4 rounded-full bg-green text-navy font-ui text-sm sm:text-base font-extrabold border-2 border-navy shadow-studio-sm hover:bg-yellow transition-colors"
        >
          <MessageCircle className="w-5 h-5" />
          WhatsApp Direct
        </a>
      </div>
    </form>
  );
}
