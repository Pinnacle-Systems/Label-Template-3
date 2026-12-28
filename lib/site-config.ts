export const siteConfig = {
  name: "ThreadPop",
  tagline: "Creative Garment Labels, Tags & Textile Branding Studio",
  description:
    "We design and manufacture colorful, high-precision woven labels, printed fabric labels, hang tags, custom stickers, care labels, and packaging branding for fashion labels and global apparel brands.",
  url: "https://threadpopstudio.com",
  email: "hello@threadpopstudio.com",
  phone: "+1 (555) 234-5678",
  whatsappNumber: "15552345678",
  whatsappMessage:
    "Hi ThreadPop! I would like to request a quote for custom garment labels / tags.",
  address: "Studio 12, Textile Design Quarter — Worldwide Shipping",
  hours: "Mon – Sat, 9:00 AM – 6:30 PM",
  social: {
    instagram: "https://instagram.com",
    linkedin: "https://linkedin.com",
    pinterest: "https://pinterest.com",
    behance: "https://behance.net",
  },
  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Products", href: "/products", hasDropdown: true },
    { label: "Industries", href: "/industries" },
    { label: "Customization", href: "/customization" },
    { label: "Contact", href: "/contact" },
  ],
  get whatsappUrl() {
    return `https://wa.me/${this.whatsappNumber}?text=${encodeURIComponent(
      this.whatsappMessage
    )}`;
  },
};
