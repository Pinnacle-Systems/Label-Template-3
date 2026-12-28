/**
 * Centralized external image configuration.
 * All URLs are verified Unsplash/Pexels photography links and can be easily
 * replaced with custom studio photos or local /public/images/ assets anytime.
 */
export const siteImages = {
  heroStudio: {
    src: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=1400&q=85",
    alt: "Curated fashion boutique apparel rack featuring branded garments and tags",
  },
  wovenLabels: {
    src: "https://images.unsplash.com/photo-1711452961300-86b759eb25c3?auto=format&fit=crop&w=1200&q=85",
    alt: "Close-up of a woven garment label stitched onto a dark jacket",
  },
  printedLabels: {
    src: "https://images.unsplash.com/photo-1698934219783-3c002a192aab?auto=format&fit=crop&w=1200&q=85",
    alt: "Minimal printed white clothing label on a vibrant red sweatshirt",
  },
  satinLabels: {
    src: "https://images.unsplash.com/photo-1797009594858-d7ce4c4c11b8?auto=format&fit=crop&w=1200&q=85",
    alt: "Curled lustrous satin ribbons arranged for garment branding",
  },
  cottonLabels: {
    src: "https://images.unsplash.com/photo-1797009707295-cfcc8baa8a19?auto=format&fit=crop&w=1200&q=85",
    alt: "Interlocking soft fabric ribbons highlighting tactile textile finish",
  },
  hangTags: {
    src: "https://images.unsplash.com/photo-1775740396818-782b84979f4f?auto=format&fit=crop&w=1200&q=85",
    alt: "Row of crisp clothing hang tags displayed on retail hangers",
  },
  careSizeLabels: {
    src: "https://images.unsplash.com/photo-1768056423512-ad808053041f?auto=format&fit=crop&w=1200&q=85",
    alt: "Clothing tag with crisp wash care instructions and branding",
  },
  customStickers: {
    src: "https://images.unsplash.com/photo-1715969980107-d0c117bda086?auto=format&fit=crop&w=1200&q=85",
    alt: "Colorful pile of custom graphic die-cut stickers",
  },
  packagingLabels: {
    src: "https://images.unsplash.com/photo-1656543802898-41c8c46683a7?auto=format&fit=crop&w=1200&q=85",
    alt: "Apparel shipping parcel boxes with custom printed labels",
  },
  barcodeLabels: {
    src: "https://images.unsplash.com/photo-1612011214249-0b8f42af5ceb?auto=format&fit=crop&w=1200&q=85",
    alt: "Clean kraft shipping box prepared for retail barcode labeling",
  },
  manufacturingLoom: {
    src: "https://images.unsplash.com/photo-1760328715296-9714daa8a737?auto=format&fit=crop&w=1200&q=85",
    alt: "Close-up of a precision weaving loom with tightly aligned textile threads",
  },
  studioFlatlay: {
    src: "https://images.unsplash.com/photo-1794667758186-9b1a37cb39e7?auto=format&fit=crop&w=1200&q=85",
    alt: "Vibrant yellow, red, and blue textile threads tensioned on a loom",
  },
  denimTags: {
    src: "https://images.unsplash.com/photo-1772985451338-6bbc32aeedf1?auto=format&fit=crop&w=1200&q=85",
    alt: "Denim jacket displaying retail brand hang tags",
  },
  stickerSheet: {
    src: "https://images.unsplash.com/photo-1753430708971-892048584cf3?auto=format&fit=crop&w=1200&q=85",
    alt: "Custom graphic sticker sheet with playful colorful shapes",
  },
} as const;

export type ImageKey = keyof typeof siteImages;
