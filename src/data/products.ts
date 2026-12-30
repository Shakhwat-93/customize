export type ProductCategory = "All" | "Apparel" | "Bags" | "Hospitality";

export interface PricingTier {
  minQty: number;
  maxQty: number;
  unitPrice: number;
  label: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  category: Exclude<ProductCategory, "All">;
  image: string;
  tagline: string;
  description: string;
  moq: number;
  maxQty: number;
  leadTime: string;
  customizationOptions: string[];
  material: string;
  pricingTiers: PricingTier[];
  featuredAccent: "sky" | "lime" | "dark";
}

export const PRODUCTS: Product[] = [
  {
    id: "prod-1",
    slug: "custom-cap",
    name: "Custom Cap",
    shortName: "Caps",
    category: "Apparel",
    image: "/images/custom-cap.jpg",
    tagline: "Structured 6-panel twill caps built for crisp embroidery.",
    description:
      "Heavyweight cotton twill baseball caps with reinforced front panels, contrast stitching options, and adjustable metal or strap closures ready for your logo.",
    moq: 100,
    maxQty: 50000,
    leadTime: "10–14 days",
    material: "100% Brushed Cotton Twill (280 GSM)",
    customizationOptions: ["3D Puff Embroidery", "Woven Patch", "Custom Brim Tape", "Interior Brand Label"],
    pricingTiers: [
      { minQty: 100, maxQty: 499, unitPrice: 4.8, label: "Starter" },
      { minQty: 500, maxQty: 2499, unitPrice: 3.6, label: "Growth" },
      { minQty: 2500, maxQty: 50000, unitPrice: 2.75, label: "Enterprise" },
    ],
    featuredAccent: "dark",
  },
  {
    id: "prod-2",
    slug: "custom-t-shirt",
    name: "Custom T-Shirt",
    shortName: "T-Shirts",
    category: "Apparel",
    image: "/images/custom-tshirt.jpg",
    tagline: "Heavyweight combed cotton blanks with retail-grade finish.",
    description:
      "Soft, durable crew-neck tees engineered for vibrant screen prints, DTG graphics, and clean neckline relabeling across any custom Pantone shade.",
    moq: 100,
    maxQty: 100000,
    leadTime: "12–16 days",
    material: "100% Combed Ring-Spun Cotton (220–260 GSM)",
    customizationOptions: ["Screen Printing", "DTG / DTF Print", "Custom Neck Tag", "Sleeve Embroidery"],
    pricingTiers: [
      { minQty: 100, maxQty: 499, unitPrice: 6.2, label: "Starter" },
      { minQty: 500, maxQty: 4999, unitPrice: 4.65, label: "Growth" },
      { minQty: 5000, maxQty: 100000, unitPrice: 3.4, label: "Enterprise" },
    ],
    featuredAccent: "sky",
  },
  {
    id: "prod-3",
    slug: "custom-jersey",
    name: "Custom Jersey",
    shortName: "Jerseys",
    category: "Apparel",
    image: "/images/custom-jersey.jpg",
    tagline: "Breathable moisture-wicking athletic jerseys with full sublimation.",
    description:
      "Performance mesh sports and team jerseys with vibrant edge-to-edge dye sublimation, contrast collar piping, and custom player numbering.",
    moq: 50,
    maxQty: 50000,
    leadTime: "10–15 days",
    material: "Breathable Micro-Mesh Polyester (160 GSM)",
    customizationOptions: ["All-Over Sublimation", "Custom Piping", "Names & Numbers", "Heat-Transfer Crest"],
    pricingTiers: [
      { minQty: 50, maxQty: 299, unitPrice: 9.5, label: "Starter" },
      { minQty: 300, maxQty: 1999, unitPrice: 7.4, label: "Growth" },
      { minQty: 2000, maxQty: 50000, unitPrice: 5.6, label: "Enterprise" },
    ],
    featuredAccent: "lime",
  },
  {
    id: "prod-4",
    slug: "custom-trouser",
    name: "Custom Trouser",
    shortName: "Trousers",
    category: "Apparel",
    image: "/images/custom-trouser.jpg",
    tagline: "Tailored utility & cargo trousers for teams and apparel labels.",
    description:
      "Reinforced cotton twill utility trousers with clean pocket architecture, branded hardware, and size grading from XS to 3XL.",
    moq: 100,
    maxQty: 30000,
    leadTime: "18–22 days",
    material: "Heavyweight Stretch Twill (310 GSM)",
    customizationOptions: ["Custom Button/Zipper Pulls", "Woven Waist Labels", "Pocket Embroidery", "Custom Fit Grading"],
    pricingTiers: [
      { minQty: 100, maxQty: 499, unitPrice: 14.5, label: "Starter" },
      { minQty: 500, maxQty: 1999, unitPrice: 11.8, label: "Growth" },
      { minQty: 2000, maxQty: 30000, unitPrice: 9.2, label: "Enterprise" },
    ],
    featuredAccent: "dark",
  },
  {
    id: "prod-5",
    slug: "custom-beer-mug-sleeve",
    name: "Custom Beer Mug Sleeve / Cover",
    shortName: "Mug Sleeves",
    category: "Hospitality",
    image: "/images/custom-beer-mug-sleeve.jpg",
    tagline: "Insulated neoprene mug wraps for breweries, bars & events.",
    description:
      "Snug-fit stitched neoprene beverage sleeves designed to keep drinks cold, prevent condensation, and showcase wrap-around brand artwork.",
    moq: 250,
    maxQty: 100000,
    leadTime: "8–12 days",
    material: "4mm High-Density Insulated Neoprene",
    customizationOptions: ["Full-Wrap Sublimation", "Zig-Zag Contrast Stitch", "Velcro or Zip Fit", "Pantone Match"],
    pricingTiers: [
      { minQty: 250, maxQty: 999, unitPrice: 2.1, label: "Starter" },
      { minQty: 1000, maxQty: 9999, unitPrice: 1.45, label: "Growth" },
      { minQty: 10000, maxQty: 100000, unitPrice: 0.98, label: "Enterprise" },
    ],
    featuredAccent: "sky",
  },
  {
    id: "prod-6",
    slug: "custom-food-delivery-bag",
    name: "Custom Food Delivery Bag",
    shortName: "Delivery Bags",
    category: "Hospitality",
    image: "/images/custom-food-delivery-bag.jpg",
    tagline: "Heavy-duty thermal insulated backpacks built for high-volume fleets.",
    description:
      "Waterproof commercial-grade delivery backpacks with thick thermal foil lining, reflective safety piping, internal dividers, and bold front logo panels.",
    moq: 50,
    maxQty: 20000,
    leadTime: "15–20 days",
    material: "1680D Waterproof Oxford + PE Foam + Foil",
    customizationOptions: ["Reflective Logo Print", "Custom Trim Color", "Divider Layout", "Receipt Sleeve Window"],
    pricingTiers: [
      { minQty: 50, maxQty: 249, unitPrice: 18.5, label: "Starter" },
      { minQty: 250, maxQty: 999, unitPrice: 14.9, label: "Growth" },
      { minQty: 1000, maxQty: 20000, unitPrice: 11.75, label: "Enterprise" },
    ],
    featuredAccent: "lime",
  },
  {
    id: "prod-7",
    slug: "custom-restaurant-uniform",
    name: "Custom Restaurant Uniform",
    shortName: "Uniforms",
    category: "Hospitality",
    image: "/images/custom-restaurant-uniform.jpg",
    tagline: "Cohesive polo & canvas apron sets tailored for hospitality teams.",
    description:
      "Stain-resistant collared polos paired with reinforced waist or bib aprons featuring brass hardware, multi-slot pockets, and crisp embroidered logos.",
    moq: 50,
    maxQty: 25000,
    leadTime: "14–18 days",
    material: "Pique Cotton Polo + Heavyweight Canvas Apron",
    customizationOptions: ["Chest & Apron Embroidery", "Brass/Matte Hardware", "Color-Matched Ties", "Staff Name Tags"],
    pricingTiers: [
      { minQty: 50, maxQty: 299, unitPrice: 16.0, label: "Starter" },
      { minQty: 300, maxQty: 1499, unitPrice: 12.8, label: "Growth" },
      { minQty: 1500, maxQty: 25000, unitPrice: 10.1, label: "Enterprise" },
    ],
    featuredAccent: "dark",
  },
  {
    id: "prod-8",
    slug: "custom-crossbody-bag",
    name: "Custom Crossbody Bag",
    shortName: "Crossbody Bags",
    category: "Bags",
    image: "/images/custom-crossbody-bag.jpg",
    tagline: "Everyday waxed canvas sling bags with durable webbing hardware.",
    description:
      "Compact ergonomic crossbody sling bags crafted for lifestyle brands, corporate gifting, and retail drops with custom zip pulls and interior lining.",
    moq: 100,
    maxQty: 40000,
    leadTime: "14–18 days",
    material: "16oz Waxed Cotton Canvas + Nylon Webbing",
    customizationOptions: ["Leather/Rubber Patch", "Branded Lining", "Custom Buckle Color", "Screen Print / Emboss"],
    pricingTiers: [
      { minQty: 100, maxQty: 499, unitPrice: 11.4, label: "Starter" },
      { minQty: 500, maxQty: 2499, unitPrice: 8.9, label: "Growth" },
      { minQty: 2500, maxQty: 40000, unitPrice: 6.75, label: "Enterprise" },
    ],
    featuredAccent: "sky",
  },
  {
    id: "prod-9",
    slug: "custom-short-bag",
    name: "Custom Short Bag",
    shortName: "Short Bags",
    category: "Bags",
    image: "/images/custom-short-bag.jpg",
    tagline: "Structured mini canvas totes with reinforced short handles.",
    description:
      "Compact, boxy short-handle canvas bags with contrast base trim, wide print-ready panels, and heavy-duty stitching for events and retail packaging.",
    moq: 150,
    maxQty: 80000,
    leadTime: "10–14 days",
    material: "14oz Natural Cotton Duck Canvas",
    customizationOptions: ["Silk Screen Print", "Contrast Base Piping", "Custom Handle Color", "Woven Side Tag"],
    pricingTiers: [
      { minQty: 150, maxQty: 999, unitPrice: 4.5, label: "Starter" },
      { minQty: 1000, maxQty: 4999, unitPrice: 3.25, label: "Growth" },
      { minQty: 5000, maxQty: 80000, unitPrice: 2.35, label: "Enterprise" },
    ],
    featuredAccent: "lime",
  },
];

export const CLIENT_LOGOS = [
  "NORTHLINE",
  "BREWHAUS",
  "VELO EATS",
  "KINETIC CLUB",
  "URBAN TABLE",
  "PORTWAY",
  "CRAFT CO.",
  "MODA LAB",
];

export function getTierForQuantity(product: Product, qty: number): PricingTier {
  const clamped = Math.max(product.moq, Math.min(product.maxQty, qty));
  for (let i = product.pricingTiers.length - 1; i >= 0; i--) {
    if (clamped >= product.pricingTiers[i].minQty) {
      return product.pricingTiers[i];
    }
  }
  return product.pricingTiers[0];
}
