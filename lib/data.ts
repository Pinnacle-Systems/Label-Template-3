import { siteImages } from "./images";

export const whyChooseUsItems = [
  {
    id: "customization",
    title: "Creative Customization",
    description:
      "Bespoke shapes, Pantone-matched threads, bold foils, and fold styles tailored to your exact brand personality.",
    color: "#315BFF",
    textColor: "#FFFFFF",
    icon: "Palette",
  },
  {
    id: "materials",
    title: "Premium Materials",
    description:
      "High-density damask, silky double satin, unbleached organic cotton, and FSC-certified heavy cardstocks.",
    color: "#FF6838",
    textColor: "#FFFFFF",
    icon: "Layers",
  },
  {
    id: "printing",
    title: "Precision Printing",
    description:
      "Crisp micro-typography, rich ink saturation, clean barcodes, and sharp registration across every run.",
    color: "#FFD84D",
    textColor: "#191D35",
    icon: "Sparkles",
  },
  {
    id: "manufacturing",
    title: "Quality Manufacturing",
    description:
      "Modern jacquard looms, rotary presses, and multi-stage inspection ensure zero fraying and durable finish.",
    color: "#FF4FA3",
    textColor: "#FFFFFF",
    icon: "Factory",
  },
  {
    id: "production",
    title: "Flexible Production",
    description:
      "From indie capsule drops at low MOQs to high-volume export orders running into the hundreds of thousands.",
    color: "#8BCF63",
    textColor: "#191D35",
    icon: "Gauge",
  },
  {
    id: "delivery",
    title: "Reliable Delivery",
    description:
      "Clear production schedules, pre-bundled sizing, and tracked worldwide dispatch straight to your factory or studio.",
    color: "#8257E5",
    textColor: "#FFFFFF",
    icon: "Truck",
  },
];

export const processSteps = [
  {
    number: "01",
    title: "Discover",
    description:
      "Share your garment type, brand colors, quantities, and finish goals. We recommend the ideal material pairings.",
    color: "#315BFF",
    textColor: "#FFFFFF",
  },
  {
    number: "02",
    title: "Design",
    description:
      "Our artwork team prepares crisp dielines, thread-color maps, fold specs, and digital mockups ready for review.",
    color: "#FF6838",
    textColor: "#FFFFFF",
  },
  {
    number: "03",
    title: "Approve",
    description:
      "Approve your digital proof or request a physical pre-production sample photo so every detail is spot-on.",
    color: "#FFD84D",
    textColor: "#191D35",
  },
  {
    number: "04",
    title: "Manufacture",
    description:
      "Your labels, tags, or stickers roll into production on calibrated looms, presses, and precision die-cutters.",
    color: "#FF4FA3",
    textColor: "#FFFFFF",
  },
  {
    number: "05",
    title: "Quality Check",
    description:
      "Every batch passes color-accuracy, edge-softness, print-legibility, barcode-scan, and count verification.",
    color: "#8BCF63",
    textColor: "#191D35",
  },
  {
    number: "06",
    title: "Deliver",
    description:
      "Neatly bundled, sorted by size or SKU, and dispatched on schedule to your studio or apparel factory worldwide.",
    color: "#8257E5",
    textColor: "#FFFFFF",
  },
];

export const galleryItems = [
  {
    id: "g1",
    title: "Damask Woven Colorway",
    category: "Woven Labels",
    color: "#315BFF",
    image: siteImages.wovenLabels.src,
    alt: siteImages.wovenLabels.alt,
    aspect: "aspect-[4/3]",
  },
  {
    id: "g2",
    title: "Die-Cut Swing Tags",
    category: "Hang Tags",
    color: "#FF6838",
    image: siteImages.hangTags.src,
    alt: siteImages.hangTags.alt,
    aspect: "aspect-[3/4]",
  },
  {
    id: "g3",
    title: "Glossy Vinyl Drop Stickers",
    category: "Custom Stickers",
    color: "#FFD84D",
    image: siteImages.customStickers.src,
    alt: siteImages.customStickers.alt,
    aspect: "aspect-square",
  },
  {
    id: "g4",
    title: "Silky Pearl Satin Rolls",
    category: "Satin Labels",
    color: "#FF4FA3",
    image: siteImages.satinLabels.src,
    alt: siteImages.satinLabels.alt,
    aspect: "aspect-[4/5]",
  },
  {
    id: "g5",
    title: "Organic Cotton Twill",
    category: "Cotton Labels",
    color: "#8BCF63",
    image: siteImages.cottonLabels.src,
    alt: siteImages.cottonLabels.alt,
    aspect: "aspect-[4/3]",
  },
  {
    id: "g6",
    title: "Precision Jacquard Loom",
    category: "Manufacturing",
    color: "#8257E5",
    image: siteImages.manufacturingLoom.src,
    alt: siteImages.manufacturingLoom.alt,
    aspect: "aspect-[4/3]",
  },
  {
    id: "g7",
    title: "Unboxing Mailer Suite",
    category: "Packaging",
    color: "#315BFF",
    image: siteImages.packagingLabels.src,
    alt: siteImages.packagingLabels.alt,
    aspect: "aspect-[4/3]",
  },
  {
    id: "g8",
    title: "Retail Barcode & SKU Tags",
    category: "Barcode Labels",
    color: "#191D35",
    image: siteImages.barcodeLabels.src,
    alt: siteImages.barcodeLabels.alt,
    aspect: "aspect-square",
  },
];

export const industries = [
  {
    id: "fashion-brands",
    name: "Fashion Brands",
    description:
      "Signature woven neck labels, foil swing tags, and cohesive packaging kits for streetwear, couture, and indie labels.",
    color: "#315BFF",
    textColor: "#FFFFFF",
    image: siteImages.wovenLabels.src,
    alt: "Woven labels for fashion brands",
    products: ["Woven Labels", "Hang Tags", "Custom Stickers"],
  },
  {
    id: "garment-manufacturers",
    name: "Garment Manufacturers",
    description:
      "High-volume, pre-sorted size tabs, care labels, and consistent dye-lot runs built to keep sewing lines moving fast.",
    color: "#FF6838",
    textColor: "#FFFFFF",
    image: siteImages.manufacturingLoom.src,
    alt: "Jacquard loom for garment manufacturers",
    products: ["Care Labels", "Size Labels", "Printed Labels"],
  },
  {
    id: "textile-companies",
    name: "Textile Companies",
    description:
      "Natural cotton twill, woven fabric swatch cards, and durable branding trims for home textiles, linens, and mills.",
    color: "#8BCF63",
    textColor: "#191D35",
    image: siteImages.cottonLabels.src,
    alt: "Organic cotton labels for textile companies",
    products: ["Cotton Labels", "Woven Labels", "Printed Labels"],
  },
  {
    id: "clothing-exporters",
    name: "Clothing Exporters",
    description:
      "ISO/ASTM/EU compliant multi-language care labels, scannable barcode tags, and reliable export-schedule dispatch.",
    color: "#191D35",
    textColor: "#FFFFFF",
    image: siteImages.barcodeLabels.src,
    alt: "Barcode and compliance labels for clothing exporters",
    products: ["Barcode Labels", "Care Labels", "Size Labels"],
  },
  {
    id: "retail-brands",
    name: "Retail Brands",
    description:
      "Shelf-stopping hang tags, promotional stickers, price tags, and seasonal trims designed to boost visual merchandising.",
    color: "#FF4FA3",
    textColor: "#FFFFFF",
    image: siteImages.hangTags.src,
    alt: "Colorful hang tags for retail brands",
    products: ["Hang Tags", "Barcode Labels", "Custom Stickers"],
  },
  {
    id: "packaging-businesses",
    name: "Packaging Businesses",
    description:
      "Vibrant mailer seals, paper belly bands, die-cut vinyl stickers, and custom print add-ons for unboxing excellence.",
    color: "#FFD84D",
    textColor: "#191D35",
    image: siteImages.packagingLabels.src,
    alt: "Custom packaging labels for packaging businesses",
    products: ["Packaging Labels", "Custom Stickers", "Hang Tags"],
  },
];

/**
 * Editable testimonial placeholders — replace with real verified client quotes before publishing.
 */
export const testimonialPlaceholders = [
  {
    id: "t1",
    quote:
      "Replace this placeholder with a verified quote from a fashion brand partner praising your woven label crispness, color accuracy, and turnaround speed.",
    name: "Client Name (Placeholder)",
    role: "Creative Director",
    company: "Fashion Studio Co.",
    color: "#315BFF",
    textColor: "#FFFFFF" as const,
  },
  {
    id: "t2",
    quote:
      "Replace this placeholder with a verified quote from a garment manufacturing lead highlighting pre-sorted size bundles and consistent batch quality.",
    name: "Production Lead (Placeholder)",
    role: "Head of Sourcing",
    company: "Apparel Export House",
    color: "#FF6838",
    textColor: "#FFFFFF" as const,
  },
  {
    id: "t3",
    quote:
      "Replace this placeholder with a verified quote from an independent retail brand sharing how your hang tags and stickers elevated their unboxing.",
    name: "Founder Name (Placeholder)",
    role: "Brand Founder",
    company: "Independent Label",
    color: "#FFD84D",
    textColor: "#191D35" as const,
  },
];

export const faqs = [
  {
    question: "What types of garment labels do you manufacture?",
    answer:
      "We manufacture a complete range of textile and apparel branding: high-density woven damask labels, printed fabric labels, silky satin labels, organic cotton twill labels, custom die-cut hang tags, ISO/ASTM wash care labels, woven size tabs, die-cut vinyl stickers, packaging belly bands/seals, and retail barcode tags.",
  },
  {
    question: "Can I customize the size and material?",
    answer:
      "Yes — every label and tag is made to order. You can choose exact dimensions, fold types (end fold, center fold, loop fold, straight cut, die-cut), Pantone-matched yarn or ink colors, cardstock weights (350–700 GSM), foil finishes, cords, eyelets, and sustainable recycled or organic materials.",
  },
  {
    question: "Do you accept bulk orders?",
    answer:
      "Absolutely. We run both agile small-batch production for emerging labels and high-volume manufacturing lines capable of fulfilling tens or hundreds of thousands of labels with strict dye-lot consistency and pre-sorted packaging for garment factories.",
  },
  {
    question: "Can I provide my own artwork?",
    answer:
      "Yes! Upload or send your vector files (AI, PDF, SVG, EPS) or high-resolution PNGs when requesting a quote. Our prepress design team will convert your artwork into a production-ready proof with exact seam allowances and thread or ink color callouts before manufacturing begins.",
  },
  {
    question: "What is the minimum order quantity?",
    answer:
      "Typical MOQs start at 250 pieces for custom hang tags, stickers, and packaging labels, and 500 pieces for woven, printed, satin, cotton, care, size, and barcode labels. Multi-size or multi-SKU orders can often be combined — just ask us in your quote request.",
  },
  {
    question: "How long does production take?",
    answer:
      "Standard production takes 4–10 business days after artwork proof approval, depending on the product category and finishing complexity. Express dispatch options are available for urgent drop dates and export deadlines.",
  },
];

export const marqueeItems = [
  "WOVEN LABELS",
  "HANG TAGS",
  "CARE LABELS",
  "CUSTOM STICKERS",
  "PACKAGING LABELS",
  "SATIN LABELS",
  "COTTON LABELS",
  "SIZE TABS",
];

export const stats = [
  { value: "10+", label: "Label & Tag Categories", color: "#315BFF" },
  { value: "8", label: "Pantone Yarn Colors / Label", color: "#FF6838" },
  { value: "4–10", label: "Days Typical Turnaround", color: "#FF4FA3" },
  { value: "100%", label: "Batch Quality Checked", color: "#8BCF63" },
];
