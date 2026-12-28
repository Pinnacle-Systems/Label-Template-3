import type { Metadata } from "next";
import { MotionConfig } from "framer-motion";
import "./globals.css";
import { siteConfig } from "@/lib/site-config";
import { siteImages } from "@/lib/images";
import AnnouncementBar from "@/components/AnnouncementBar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — Colorful Garment Labels, Hang Tags & Custom Printing`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "garment labels manufacturer",
    "custom woven labels",
    "clothing hang tags",
    "satin labels",
    "cotton labels",
    "custom stickers",
    "care labels",
    "size labels",
    "packaging labels",
    "textile branding studio",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — Small Details. Big Brand Energy.`,
    description: siteConfig.description,
    images: [
      {
        url: siteImages.heroStudio.src,
        width: 1200,
        height: 630,
        alt: siteImages.heroStudio.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — Creative Garment Labels & Tags`,
    description: siteConfig.description,
    images: [siteImages.heroStudio.src],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Manrope:wght@500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-cream text-navy selection:bg-yellow selection:text-navy">
        <MotionConfig reducedMotion="user">
          <AnnouncementBar />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </MotionConfig>
      </body>
    </html>
  );
}
