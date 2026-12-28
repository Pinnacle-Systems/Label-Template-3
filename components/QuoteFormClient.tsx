"use client";

import React from "react";
import { useSearchParams } from "next/navigation";
import ContactForm from "./ContactForm";

export default function QuoteFormClient() {
  const searchParams = useSearchParams();
  const product = searchParams.get("product") ?? undefined;
  return <ContactForm defaultCategory={product} />;
}
