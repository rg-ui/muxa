import catalogData from "@/data/catalog.json";

export interface ProductVariant {
  sku: string;
  colorName: string;
  colorHex: string;
  price: number;
  mrp: number;
  images: string[];
}

export interface Product {
  id: string;
  slug: string;
  title: string;
  collection: string;
  sourceCategory: string;
  mrp: number;
  price: number;
  discountPercent: number;
  dimensions: {
    width: string;
    height: string;
    depth: string;
  };
  rating: number;
  reviewCount: number;
  inStock: boolean;
  variants: ProductVariant[];
}

export interface CollectionMeta {
  slug: string;
  name: string;
  tagline: string;
  image: string;
}

const PRODUCTS = catalogData as Product[];

export const COLLECTIONS: CollectionMeta[] = [
  {
    slug: "all",
    name: "All Products",
    tagline: "Complete Muxa Ergonomic, Executive & Cafe Seating Collection",
    image: "/images/chairs/ambition-high-back-ergonomic-chair-black/01-copy-of-ambition-executive-chair.png",
  },
  {
    slug: "ergonomic-office-chairs",
    name: "Ergonomic Office Chairs",
    tagline: "Breathable mesh, dynamic lumbar support & all-day WFH comfort",
    image: "/images/chairs/ambition-high-back-ergonomic-chair-black/01-copy-of-ambition-executive-chair.png",
  },
  {
    slug: "executive-leatherette",
    name: "Executive & Leatherette",
    tagline: "Plush high-back leadership & CEO chairs engineered for authority",
    image: "/images/chairs/emperor-highback-leatherette-chair/01-copy-of-emperor-boss-chair-by-muxa.png",
  },
  {
    slug: "cafe-dining-chairs",
    name: "Cafe & Dining Chairs",
    tagline: "Vibrant polypropylene & metal seating for modern cafes and homes",
    image: "/images/chairs/charlie-cafe-chair-orange.jpeg",
  },
  {
    slug: "bar-stools-lounge",
    name: "Bar Stools & Lounge",
    tagline: "Elevated counter stools & statement lounge seating",
    image: "/images/chairs/cozy-bar-stool-black.jpeg",
  },
];

export function getAllProducts(): Product[] {
  return PRODUCTS;
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductsByCollectionSlug(slug: string): Product[] {
  if (!slug || slug === "all" || slug === "bestsellers") {
    return PRODUCTS;
  }
  const map: Record<string, string> = {
    "ergonomic-office-chairs": "Ergonomic Office Chairs",
    "executive-leatherette": "Executive & Leatherette",
    "cafe-dining-chairs": "Cafe & Dining Chairs",
    "bar-stools-lounge": "Bar Stools & Lounge",
  };
  const target = map[slug];
  if (!target) return PRODUCTS;
  return PRODUCTS.filter((p) => p.collection === target);
}

export function searchProducts(query: string): Product[] {
  const q = query.trim().toLowerCase();
  if (!q) return PRODUCTS;
  return PRODUCTS.filter(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      p.collection.toLowerCase().includes(q) ||
      p.id.toLowerCase().includes(q) ||
      p.variants.some((v) => v.colorName.toLowerCase().includes(q))
  );
}

export function formatINR(amount: number): string {
  return `Rs. ${amount.toLocaleString("en-IN")}.00`;
}

export function formatINRCompact(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function calculateEmi(price: number): number {
  return Math.max(299, Math.round(price / 6));
}

export function getProductSpecs(product: Product) {
  const isExecutive = product.collection === "Executive & Leatherette";
  const isCafe =
    product.collection === "Cafe & Dining Chairs" ||
    product.collection === "Bar Stools & Lounge";

  if (isCafe) {
    return [
      { label: "Frame Material", value: "Heavy-Duty Virgin Polypropylene / Powder-Coated Steel" },
      { label: "Dimensions (W × H × D)", value: `${product.dimensions.width} × ${product.dimensions.height} × ${product.dimensions.depth} cm` },
      { label: "Weight Capacity", value: "120 Kg" },
      { label: "Stackable", value: "Yes (Space-Saving Design)" },
      { label: "Usage", value: "Indoor Cafe, Dining, Studio & Balcony" },
      { label: "Warranty", value: "1 Year Manufacturing Warranty" },
    ];
  }

  return [
    {
      label: "Upholstery",
      value: isExecutive
        ? "Premium Breathable Leatherette + High-Density Moulded Foam"
        : "Korean Breathable Mesh Back + Moulded Foam Seat",
    },
    { label: "Lumbar Support", value: "Yes (Ergonomic Contoured Support)" },
    {
      label: "Back Support",
      value: product.title.toLowerCase().includes("mid") ? "Mid Back" : "High Back",
    },
    { label: "Armrests", value: isExecutive ? "Padded / Chrome Designer Armrests" : "Adjustable Ergonomic Armrests" },
    { label: "Mechanism", value: "Heavy-Duty Tilt & Lock Synchro Mechanism" },
    { label: "Gas Lift", value: "BIFMA Certified Class 4 Hydraulic" },
    { label: "Dimensions (W × H × D)", value: `${product.dimensions.width} × ${product.dimensions.height} × ${product.dimensions.depth} cm` },
    { label: "Capacity", value: "135 Kg" },
    { label: "Hours of Usage", value: "10–12+ Hours Daily" },
    { label: "Warranty", value: "3 Years Comprehensive Warranty" },
  ];
}
