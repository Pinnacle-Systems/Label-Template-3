import { siteImages } from "./images";

export interface ProductItem {
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  heroDescription: string;
  accentColor: string;
  textColor: "#FFFFFF" | "#191D35";
  badgeColor: string;
  badgeTextColor: "#FFFFFF" | "#191D35";
  image: string;
  imageAlt: string;
  secondaryImage: string;
  secondaryImageAlt: string;
  galleryImages: { src: string; alt: string }[];
  gridSpan: "wide" | "tall" | "normal";
  moq: string;
  leadTime: string;
  materials: string[];
  finishing: string[];
  applications: string[];
  customization: string[];
  highlights: { label: string; value: string }[];
}

export const products: ProductItem[] = [
  {
    slug: "woven-labels",
    name: "Woven Labels",
    shortName: "Woven",
    tagline: "High-definition threadwork that lasts forever",
    description:
      "Rich damask, taffeta, and satin woven labels crafted with ultra-fine yarn density for crisp logos and soft skin contact.",
    heroDescription:
      "Turn every collar, hem, and pocket into a tactile brand moment. Our high-density jacquard looms weave up to 8 thread colors with laser-sharp edges and luxuriously soft backing.",
    accentColor: "#315BFF",
    textColor: "#FFFFFF",
    badgeColor: "#FFD84D",
    badgeTextColor: "#191D35",
    image: siteImages.wovenLabels.src,
    imageAlt: siteImages.wovenLabels.alt,
    secondaryImage: siteImages.manufacturingLoom.src,
    secondaryImageAlt: siteImages.manufacturingLoom.alt,
    galleryImages: [
      siteImages.wovenLabels,
      siteImages.manufacturingLoom,
      siteImages.studioFlatlay,
    ],
    gridSpan: "wide",
    moq: "500 pcs",
    leadTime: "7–10 days",
    materials: [
      "100% High-Density Damask",
      "Recycled Polyester Yarn",
      "Soft Satin Weave",
      "Crisp Taffeta Base",
    ],
    finishing: [
      "End Fold",
      "Center Fold",
      "Manhattan Fold",
      "Straight Cut (Heat/Laser)",
      "Die-Cut Custom Shapes",
      "Adhesive Iron-On Backing",
    ],
    applications: [
      "Neck labels for tees, shirts & outerwear",
      "Hem tabs & cuff branding",
      "Beanies, caps & knitwear patches",
      "Denim waistband labels",
    ],
    customization: [
      "Up to 8 Pantone-matched yarn colors",
      "Metallic gold, silver & neon lurex threads",
      "Custom fold dimensions & seam allowances",
      "Soft ultrasonic edge slitting",
    ],
    highlights: [
      { label: "Thread Density", value: "High / Ultra-HD" },
      { label: "Colors", value: "Up to 8 Yarns" },
      { label: "Wash Durability", value: "500+ Cycles" },
      { label: "MOQ", value: "500 Pieces" },
    ],
  },
  {
    slug: "hang-tags",
    name: "Hang Tags",
    shortName: "Hang Tags",
    tagline: "First impressions you can hold",
    description:
      "Thick textured cardstock tags with custom die-cuts, foil stamping, embossing, brass eyelets, and colorful cotton cords.",
    heroDescription:
      "Your hang tag is the handshake before the try-on. We print, die-cut, layer, foil, and string expressive swing tags that command attention on every rack.",
    accentColor: "#FF6838",
    textColor: "#FFFFFF",
    badgeColor: "#FFF9EF",
    badgeTextColor: "#191D35",
    image: siteImages.hangTags.src,
    imageAlt: siteImages.hangTags.alt,
    secondaryImage: siteImages.studioFlatlay.src,
    secondaryImageAlt: siteImages.studioFlatlay.alt,
    galleryImages: [
      siteImages.hangTags,
      siteImages.barcodeLabels,
      siteImages.packagingLabels,
    ],
    gridSpan: "tall",
    moq: "250 pcs",
    leadTime: "5–8 days",
    materials: [
      "350–700 GSM Cotton Cardstock",
      "Uncoated Kraft Board",
      "Soft-Touch Matte Laminated",
      "Recycled Seed & Hemp Paper",
    ],
    finishing: [
      "Hot Foil Stamping (Gold/Silver/Holo)",
      "Blind Emboss & Deboss",
      "Spot UV Gloss Accents",
      "Colored Metal Eyelets",
      "Waxed Cotton & Grosgrain Strings",
    ],
    applications: [
      "Boutique fashion & streetwear swing tags",
      "Multi-layer storytelling booklets",
      "Accessory & footwear hang cards",
      "Retail pricing & collection tags",
    ],
    customization: [
      "Any bespoke die-cut silhouette",
      "Duplexed color-edge sandwich boards",
      "Variable QR codes & serial numbers",
      "Pre-strung with safety pins or cords",
    ],
    highlights: [
      { label: "Stock Weight", value: "350–700 GSM" },
      { label: "Die-Cuts", value: "Unlimited Shapes" },
      { label: "Foil Options", value: "18+ Finishes" },
      { label: "MOQ", value: "250 Pieces" },
    ],
  },
  {
    slug: "custom-stickers",
    name: "Custom Stickers",
    shortName: "Stickers",
    tagline: "Stick your personality everywhere",
    description:
      "Die-cut vinyl, holographic, matte paper, and tissue-seal stickers engineered with vibrant ink and clean peel backings.",
    heroDescription:
      "Turn unboxing orders, shopping bags, and laptop lids into walking billboards. Our stickers pop with ultra-saturated color, weatherproof finishes, and razor-clean kiss-cuts.",
    accentColor: "#FFD84D",
    textColor: "#191D35",
    badgeColor: "#191D35",
    badgeTextColor: "#FFFFFF",
    image: siteImages.customStickers.src,
    imageAlt: siteImages.customStickers.alt,
    secondaryImage: siteImages.packagingLabels.src,
    secondaryImageAlt: siteImages.packagingLabels.alt,
    galleryImages: [
      siteImages.customStickers,
      siteImages.packagingLabels,
      siteImages.heroStudio,
    ],
    gridSpan: "normal",
    moq: "250 pcs",
    leadTime: "4–6 days",
    materials: [
      "Waterproof Matte/Gloss Vinyl",
      "Iridescent Holographic Film",
      "Uncoated Writable Paper",
      "Clear Transparent BOPP",
    ],
    finishing: [
      "Die-Cut Singles",
      "Kiss-Cut Sticker Sheets",
      "Roll Labels for Dispensers",
      "UV-Resistant Lamination",
    ],
    applications: [
      "Tissue paper & mailer box seals",
      "Brand merch freebies & drop packs",
      "Size strip & polybag stickers",
      "Event & pop-up swag",
    ],
    customization: [
      "Custom shape contours & crack-and-peel backs",
      "Metallic & neon spot ink layers",
      "Removable or permanent adhesives",
      "Eco-compostable sticker stocks",
    ],
    highlights: [
      { label: "Weatherproof", value: "Yes (Vinyl)" },
      { label: "Format", value: "Sheets / Rolls / Singles" },
      { label: "Color System", value: "CMYK + Pantone" },
      { label: "MOQ", value: "250 Pieces" },
    ],
  },
  {
    slug: "satin-labels",
    name: "Satin Labels",
    shortName: "Satin",
    tagline: "Silky softness with luminous sheen",
    description:
      "Ultra-smooth woven-edge satin ribbon labels designed for sensitive skin, luxury apparel, lingerie, and babywear.",
    heroDescription:
      "When comfort matters as much as aesthetics, satin delivers both. Glossy on one side and feather-soft on the skin, our satin labels carry crisp ink or woven motifs without itch.",
    accentColor: "#FF4FA3",
    textColor: "#FFFFFF",
    badgeColor: "#FFD84D",
    badgeTextColor: "#191D35",
    image: siteImages.satinLabels.src,
    imageAlt: siteImages.satinLabels.alt,
    secondaryImage: siteImages.cottonLabels.src,
    secondaryImageAlt: siteImages.cottonLabels.alt,
    galleryImages: [
      siteImages.satinLabels,
      siteImages.careSizeLabels,
      siteImages.studioFlatlay,
    ],
    gridSpan: "normal",
    moq: "500 pcs",
    leadTime: "6–9 days",
    materials: [
      "Double-Faced Silky Satin",
      "Single-Faced Pearl Satin",
      "Woven-Edge Polyester Satin",
      "Matte Eco-Satin Ribbon",
    ],
    finishing: [
      "Loop Fold",
      "End Fold",
      "Ultrasonic Soft Cut",
      "Center Fold",
    ],
    applications: [
      "Innerwear, loungewear & swimwear",
      "Baby & kids apparel",
      "Bridal, evening & resort collections",
      "Luxury scarves & silk accessories",
    ],
    customization: [
      "White, ivory, blush, black & custom-dyed bases",
      "Multi-color screen or rotary printing",
      "Anti-fray sealed edges",
      "Metallic foil text options",
    ],
    highlights: [
      { label: "Skin Feel", value: "Ultra-Soft" },
      { label: "Edge Type", value: "Woven / Sealed" },
      { label: "Ink Grade", value: "OEKO-TEX Safe" },
      { label: "MOQ", value: "500 Pieces" },
    ],
  },
  {
    slug: "cotton-labels",
    name: "Cotton Labels",
    shortName: "Cotton",
    tagline: "Natural texture for conscious brands",
    description:
      "Unbleached organic cotton twill and canvas labels with crisp eco-friendly inks for an authentic, tactile finish.",
    heroDescription:
      "Made for slow fashion, organic basics, and artisan collections. Our herringbone and flat-weave cotton tapes soften beautifully with every wash while keeping your print crisp.",
    accentColor: "#8BCF63",
    textColor: "#191D35",
    badgeColor: "#191D35",
    badgeTextColor: "#FFFFFF",
    image: siteImages.cottonLabels.src,
    imageAlt: siteImages.cottonLabels.alt,
    secondaryImage: siteImages.studioFlatlay.src,
    secondaryImageAlt: siteImages.studioFlatlay.alt,
    galleryImages: [
      siteImages.cottonLabels,
      siteImages.wovenLabels,
      siteImages.studioFlatlay,
    ],
    gridSpan: "wide",
    moq: "500 pcs",
    leadTime: "7–10 days",
    materials: [
      "100% Organic Cotton Twill",
      "Natural Unbleached Canvas",
      "Herringbone Cotton Tape",
      "Soft Recycled Cotton Blend",
    ],
    finishing: [
      "Straight Cut with Anti-Fray Coating",
      "Center Fold",
      "End Fold",
      "Continuous Roll Format",
    ],
    applications: [
      "Sustainable basics & linen apparel",
      "Artisan tote bags & home textiles",
      "Kids organic wear & blankets",
      "Handmade knitwear & studio goods",
    ],
    customization: [
      "Water-based eco ink printing",
      "Natural ecru, bright white, or custom dyed",
      "Widths from 10 mm to 50 mm",
      "Variable size & care symbol runs",
    ],
    highlights: [
      { label: "Material", value: "100% Cotton" },
      { label: "Ink Type", value: "Water-Based Eco" },
      { label: "Weaves", value: "Twill / Canvas / Flat" },
      { label: "MOQ", value: "500 Pieces" },
    ],
  },
  {
    slug: "printed-labels",
    name: "Printed Labels",
    shortName: "Printed",
    tagline: "Unlimited gradients and crisp micro-text",
    description:
      "Precision rotary, screen, and flexo printed fabric labels on canvas, nylon taffeta, and polyester with vibrant color fidelity.",
    heroDescription:
      "When your artwork has tiny typography, intricate illustrations, or bold multi-color gradients, printed labels give you absolute graphic freedom at scale.",
    accentColor: "#8257E5",
    textColor: "#FFFFFF",
    badgeColor: "#FFD84D",
    badgeTextColor: "#191D35",
    image: siteImages.printedLabels.src,
    imageAlt: siteImages.printedLabels.alt,
    secondaryImage: siteImages.careSizeLabels.src,
    secondaryImageAlt: siteImages.careSizeLabels.alt,
    galleryImages: [
      siteImages.printedLabels,
      siteImages.satinLabels,
      siteImages.studioFlatlay,
    ],
    gridSpan: "normal",
    moq: "500 pcs",
    leadTime: "5–8 days",
    materials: [
      "Nylon Taffeta",
      "Soft Coated Cotton",
      "Matte Polyester Satin",
      "Tyvek & Recycled Ribbon",
    ],
    finishing: [
      "Flat Cut Singles",
      "Loop Fold",
      "Supplied on Rolls",
      "Perforated Tear-Off Strips",
    ],
    applications: [
      "Sportswear & activewear neck prints",
      "Export compliance & content labels",
      "Graphic fashion brand inside labels",
      "Fast-turnaround capsule drops",
    ],
    customization: [
      "Pantone spot color matching",
      "Double-sided front & back printing",
      "Soft-hand non-cracking inks",
      "Multi-SKU batch runs in one order",
    ],
    highlights: [
      { label: "Detail Level", value: "Micro-Text Ready" },
      { label: "Double-Sided", value: "Available" },
      { label: "Print Tech", value: "Screen / Rotary / Flexo" },
      { label: "MOQ", value: "500 Pieces" },
    ],
  },
  {
    slug: "care-labels",
    name: "Care Labels",
    shortName: "Care",
    tagline: "Clear compliance that looks designed",
    description:
      "Sharp, wash-resistant fabric care and fiber composition labels compliant with international apparel standards.",
    heroDescription:
      "Even the laundry instructions deserve good typography. We manufacture crystal-clear care labels in satin, nylon taffeta, and cotton that stay legible wash after wash.",
    accentColor: "#191D35",
    textColor: "#FFFFFF",
    badgeColor: "#8BCF63",
    badgeTextColor: "#191D35",
    image: siteImages.careSizeLabels.src,
    imageAlt: siteImages.careSizeLabels.alt,
    secondaryImage: siteImages.printedLabels.src,
    secondaryImageAlt: siteImages.printedLabels.alt,
    galleryImages: [
      siteImages.careSizeLabels,
      siteImages.printedLabels,
      siteImages.satinLabels,
    ],
    gridSpan: "normal",
    moq: "500 pcs",
    leadTime: "4–7 days",
    materials: [
      "Non-Fray Nylon Taffeta",
      "Double-Sided Soft Satin",
      "Organic Cotton Tape",
      "Recycled Polyester Ribbon",
    ],
    finishing: [
      "Loop Fold",
      "Straight Cut",
      "Continuous Rolls",
      "Booklet Multi-Page Care Tabs",
    ],
    applications: [
      "Global garment export compliance",
      "Fiber composition & origin tags",
      "Multi-language wash care instructions",
      "Safety & batch code labeling",
    ],
    customization: [
      "ISO / ASTM / EU / UK care symbols",
      "Multi-language layouts up to 12 languages",
      "Custom brand header & RN numbers",
      "Industrial stone-wash ink resistance",
    ],
    highlights: [
      { label: "Standards", value: "ISO / ASTM / EU" },
      { label: "Languages", value: "Multi-Language" },
      { label: "Wash Rating", value: "Commercial Safe" },
      { label: "MOQ", value: "500 Pieces" },
    ],
  },
  {
    slug: "size-labels",
    name: "Size Labels",
    shortName: "Size Tabs",
    tagline: "Tiny tabs, unmistakable organization",
    description:
      "Color-coded woven and printed size tabs (XS–5XL, kids, numeric, and custom scales) folded and ready for fast sewing lines.",
    heroDescription:
      "Speed up garment assembly and help shoppers grab the right fit instantly with crisp, color-coded size pips and woven tabs built for seamless stitching.",
    accentColor: "#FF4FA3",
    textColor: "#FFFFFF",
    badgeColor: "#FFF9EF",
    badgeTextColor: "#191D35",
    image: siteImages.careSizeLabels.src,
    imageAlt: siteImages.careSizeLabels.alt,
    secondaryImage: siteImages.wovenLabels.src,
    secondaryImageAlt: siteImages.wovenLabels.alt,
    galleryImages: [
      siteImages.careSizeLabels,
      siteImages.wovenLabels,
      siteImages.cottonLabels,
    ],
    gridSpan: "normal",
    moq: "500 pcs",
    leadTime: "4–6 days",
    materials: [
      "High-Density Damask",
      "Printed Satin Ribbon",
      "Soft Cotton Tape",
      "Crisp Taffeta",
    ],
    finishing: [
      "Loop Fold Tabs",
      "Center Fold",
      "End Fold",
      "Bundle-Sorted by Size",
    ],
    applications: [
      "Neckline & seam size indicators",
      "Kids & baby age sizing",
      "Color-coded retail stock sorting",
      "Footwear & glove interior sizing",
    ],
    customization: [
      "Unique accent color per size",
      "Alpha, numeric, EU/US/UK scales",
      "Combined size + brand micro-tab",
      "Pre-sorted bundles for production floors",
    ],
    highlights: [
      { label: "Size Range", value: "XXS–6XL / Custom" },
      { label: "Sorting", value: "Pre-Bundled" },
      { label: "Width", value: "8 mm – 20 mm" },
      { label: "MOQ", value: "500 Pieces" },
    ],
  },
  {
    slug: "packaging-labels",
    name: "Packaging Labels",
    shortName: "Packaging",
    tagline: "Make every unboxing unforgettable",
    description:
      "Belly bands, mailer box seals, tissue stickers, garment bag labels, and woven pulls that elevate your entire delivery experience.",
    heroDescription:
      "Your packaging travels from your studio straight to your customer’s camera. Coordinate your boxes, polybags, and tissue wraps with bold, cohesive branding labels.",
    accentColor: "#315BFF",
    textColor: "#FFFFFF",
    badgeColor: "#FF6838",
    badgeTextColor: "#FFFFFF",
    image: siteImages.packagingLabels.src,
    imageAlt: siteImages.packagingLabels.alt,
    secondaryImage: siteImages.customStickers.src,
    secondaryImageAlt: siteImages.customStickers.alt,
    galleryImages: [
      siteImages.packagingLabels,
      siteImages.customStickers,
      siteImages.hangTags,
    ],
    gridSpan: "wide",
    moq: "250 pcs",
    leadTime: "5–9 days",
    materials: [
      "Textured Matte & Kraft Paper",
      "Glossy Foil Seal Stock",
      "Recycled Paper Belly Bands",
      "Clear Frost Polybag Labels",
    ],
    finishing: [
      "Custom Die-Cut Seals",
      "Metallic Foil Accents",
      "Perforated Tamper Strips",
      "Rolls or Cut Singles",
    ],
    applications: [
      "E-commerce mailer & rigid boxes",
      "Tissue paper wrap seals",
      "Garment polybag & kraft sleeves",
      "Boutique shopping bags",
    ],
    customization: [
      "Full-suite cohesive color kits",
      "Thank-you & care insert cards",
      "QR code loyalty & styling links",
      "Recyclable & FSC paper options",
    ],
    highlights: [
      { label: "Eco Options", value: "FSC / Recycled" },
      { label: "Finish", value: "Matte / Foil / Kraft" },
      { label: "Kit Pairing", value: "Available" },
      { label: "MOQ", value: "250 Pieces" },
    ],
  },
  {
    slug: "barcode-labels",
    name: "Barcode Labels",
    shortName: "Barcode",
    tagline: "Retail-ready precision with bold styling",
    description:
      "Scannable thermal, variable-data, and color-coded apparel barcode stickers and price tags built for seamless warehouse-to-retail flow.",
    heroDescription:
      "Logistics shouldn't look drab. Our crisp barcode tags and SKU labels deliver 100% scan accuracy across retail POS and fulfillment centers while matching your brand palette.",
    accentColor: "#191D35",
    textColor: "#FFFFFF",
    badgeColor: "#FFD84D",
    badgeTextColor: "#191D35",
    image: siteImages.barcodeLabels.src,
    imageAlt: siteImages.barcodeLabels.alt,
    secondaryImage: siteImages.hangTags.src,
    secondaryImageAlt: siteImages.hangTags.alt,
    galleryImages: [
      siteImages.barcodeLabels,
      siteImages.hangTags,
      siteImages.packagingLabels,
    ],
    gridSpan: "normal",
    moq: "500 pcs",
    leadTime: "4–6 days",
    materials: [
      "Semi-Gloss Coated Thermal",
      "Heavyweight Price Cardstock",
      "Removable Retail Adhesive",
      "Matte Scannable Sticker Rolls",
    ],
    finishing: [
      "Perforated Price Stubs",
      "Sequential Roll Numbering",
      "Removable Non-Residue Glue",
      "RFID-Ready Tag Integration",
    ],
    applications: [
      "Multi-store retail price tagging",
      "Warehouse SKU & carton tracking",
      "Export polybag barcode compliance",
      "E-commerce inventory sorting",
    ],
    customization: [
      "EAN-13, UPC-A, Code 128 & QR codes",
      "Variable Excel/CSV batch data printing",
      "Brand header logo & currency tiers",
      "Color-coded season or size strips",
    ],
    highlights: [
      { label: "Scan Accuracy", value: "100% Verified" },
      { label: "Data Formats", value: "EAN / UPC / QR" },
      { label: "Adhesive", value: "Removable / Perm" },
      { label: "MOQ", value: "500 Pieces" },
    ],
  },
];

export const getProductBySlug = (slug: string): ProductItem | undefined =>
  products.find((p) => p.slug === slug);

export const interactiveCategories = [
  {
    id: "woven",
    label: "Woven",
    color: "#315BFF",
    textColor: "#FFFFFF" as const,
    productSlug: "woven-labels",
    title: "High-Density Woven Art",
    description:
      "Ultra-fine jacquard threads turned into tactile, washable neck labels, hem tabs, and patches that anchor your brand identity.",
    specs: ["Up to 8 Pantone yarns", "Ultrasonic soft edges", "500+ wash cycles"],
    image: siteImages.wovenLabels.src,
    imageAlt: siteImages.wovenLabels.alt,
  },
  {
    id: "printed",
    label: "Printed",
    color: "#8257E5",
    textColor: "#FFFFFF" as const,
    productSlug: "printed-labels",
    title: "Crisp Graphic Precision",
    description:
      "Unlimited color gradients, razor-sharp typography, and double-sided care prints on silky satin, cotton twill, and nylon taffeta.",
    specs: ["Micro-text clarity", "OEKO-TEX safe inks", "Fast turnaround"],
    image: siteImages.printedLabels.src,
    imageAlt: siteImages.printedLabels.alt,
  },
  {
    id: "hang-tags",
    label: "Hang Tags",
    color: "#FF6838",
    textColor: "#FFFFFF" as const,
    productSlug: "hang-tags",
    title: "Statement Swing Tags",
    description:
      "Thick cotton cardstock, custom die-cut shapes, metallic foil stamping, brass eyelets, and bold cords that make racks pop.",
    specs: ["350–700 GSM stock", "Custom die-cuts", "Foil & emboss"],
    image: siteImages.hangTags.src,
    imageAlt: siteImages.hangTags.alt,
  },
  {
    id: "stickers",
    label: "Stickers",
    color: "#FFD84D",
    textColor: "#191D35" as const,
    productSlug: "custom-stickers",
    title: "Vibrant Die-Cut Stickers",
    description:
      "Weatherproof vinyl, iridescent holographic film, and crisp kiss-cut sheets made for tissue seals, drops, and brand merch.",
    specs: ["Waterproof vinyl", "Holographic options", "Singles, sheets & rolls"],
    image: siteImages.customStickers.src,
    imageAlt: siteImages.customStickers.alt,
  },
  {
    id: "packaging",
    label: "Packaging",
    color: "#8BCF63",
    textColor: "#191D35" as const,
    productSlug: "packaging-labels",
    title: "Complete Unboxing Kits",
    description:
      "Coordinated belly bands, box seals, polybag labels, and thank-you cards that turn every parcel into a shareable brand moment.",
    specs: ["FSC recycled papers", "Cohesive color suites", "Custom QR codes"],
    image: siteImages.packagingLabels.src,
    imageAlt: siteImages.packagingLabels.alt,
  },
];
