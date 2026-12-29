export const ANNOUNCEMENTS = [
  "EXTRA 10% OFF & FREE SHIPPING ON ALL PREPAID ORDERS*",
  "NEW DROP: VYRO HEAVYWEIGHT 280 GSM OVERSIZED TEES",
  "FREE & EASY 14-DAY RETURNS & EXCHANGES ACROSS INDIA",
];

export const NAV_LINKS = [
  { label: "New", href: "/shop?collection=new" },
  { label: "Tees", href: "/shop?category=Tees" },
  { label: "Hoodies", href: "/shop?category=Hoodies" },
  { label: "Shirts", href: "/shop?category=Shirts" },
  { label: "Jackets", href: "/shop?category=Jackets" },
  { label: "Bottoms", href: "/shop?category=Bottoms" },
  { label: "Co-ords", href: "/shop?category=Co-ords" },
  { label: "Sale", href: "/shop?collection=sale", highlight: true },
];

export const PRIMARY_HERO = {
  id: "hero-primary",
  eyebrow: "VYRO AW'26",
  title: "BUILT TO STAND OUT.",
  subtitle:
    "Heavyweight cotton tees, structured overshirts, and utility cargos tailored for modern menswear.",
  image:
    "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1800&q=85",
  fallbackGradient: "linear-gradient(135deg, #0b0b0b 0%, #27272a 55%, #111111 100%)",
  align: "left",
  theme: "dark",
  primaryCta: { label: "SHOP NEW DROP", href: "/shop?collection=new" },
  secondaryCta: { label: "EXPLORE TEES", href: "/shop?category=Tees" },
};

export const SECONDARY_HERO = {
  id: "hero-secondary",
  eyebrow: "LIMITED EDITION",
  title: "HEAVYWEIGHT HOODIES",
  subtitle:
    "420 GSM brushed fleece crafted with drop-shoulder silhouettes, tonal embroidery, and zero-shrink finish.",
  image:
    "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=1800&q=85",
  fallbackGradient: "linear-gradient(120deg, #1c1917 0%, #44403c 50%, #0c0a09 100%)",
  align: "right",
  theme: "dark",
  primaryCta: { label: "SHOP HOODIES", href: "/shop?category=Hoodies" },
  secondaryCta: { label: "VIEW LOOKBOOK", href: "/shop" },
};

export const STORY_BANNER = {
  id: "outerwear",
  eyebrow: "VYRO OUTERWEAR",
  title: "CRAFTED FOR THE STREETS",
  subtitle:
    "Structured bomber jackets, textured overshirts, and layered silhouettes engineered for all-day presence.",
  image:
    "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=1800&q=85",
  fallbackGradient: "linear-gradient(135deg, #0a0a0a 0%, #262626 50%, #450a0a 100%)",
  primaryCta: { label: "SHOP JACKETS", href: "/shop?category=Jackets" },
};

export const CATEGORY_ITEMS = [
  {
    id: "tees",
    label: "OVERSIZED TEES",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=80",
    fallback: "linear-gradient(160deg, #1e293b, #0f172a)",
    href: "/shop?category=Tees",
  },
  {
    id: "hoodies",
    label: "HOODIES",
    image:
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=700&q=80",
    fallback: "linear-gradient(160deg, #27272a, #09090b)",
    href: "/shop?category=Hoodies",
  },
  {
    id: "shirts",
    label: "SHIRTS",
    image:
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=700&q=80",
    fallback: "linear-gradient(160deg, #3f3f46, #18181b)",
    href: "/shop?category=Shirts",
  },
  {
    id: "jackets",
    label: "JACKETS",
    image:
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=700&q=80",
    fallback: "linear-gradient(160deg, #1c1917, #09090b)",
    href: "/shop?category=Jackets",
  },
  {
    id: "bottoms",
    label: "CARGOS & DENIM",
    image:
      "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=700&q=80",
    fallback: "linear-gradient(160deg, #334155, #0f172a)",
    href: "/shop?category=Bottoms",
  },
  {
    id: "coords",
    label: "CO-ORDS",
    image:
      "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=700&q=80",
    fallback: "linear-gradient(160deg, #44403c, #1c1917)",
    href: "/shop?category=Co-ords",
  },
];

export const TRENDING_PRODUCTS = [
  {
    id: "p1",
    name: "VYRO Heavyweight Boxy Tee",
    category: "Men's Oversized T-Shirt",
    price: 1499,
    mrp: 1999,
    badge: "NEW",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80",
    colors: ["#111111", "#ffffff", "#4b5563"],
  },
  {
    id: "p2",
    name: "VYRO Essential Fleece Hoodie",
    category: "Men's 420 GSM Hoodie",
    price: 3499,
    mrp: null,
    badge: "TRENDING",
    image:
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80",
    colors: ["#18181b", "#71717a", "#ae946d"],
  },
  {
    id: "p3",
    name: "VYRO Stealth Leather Bomber",
    category: "Men's Outerwear Jacket",
    price: 6999,
    mrp: 8499,
    badge: "SALE",
    image:
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80",
    colors: ["#000000", "#3f3f46"],
  },
  {
    id: "p4",
    name: "VYRO Relaxed Oxford Shirt",
    category: "Men's Casual Shirt",
    price: 2499,
    mrp: null,
    badge: "NEW",
    image:
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=800&q=80",
    colors: ["#e5e5e5", "#1e3a8a", "#111111"],
  },
  {
    id: "p5",
    name: "VYRO Utility Cargo Denim",
    category: "Men's Tapered Bottoms",
    price: 3299,
    mrp: 3999,
    badge: "SALE",
    image:
      "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&q=80",
    colors: ["#1f2937", "#000000"],
  },
];

export const BESTSELLER_PRODUCTS = [
  {
    id: "b1",
    name: "VYRO Monochrome Co-ord Set",
    category: "Men's Two-Piece Set",
    price: 4299,
    mrp: 4999,
    badge: "BESTSELLER",
    image:
      "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=800&q=80",
    colors: ["#111111", "#4b5563"],
  },
  {
    id: "b2",
    name: "VYRO Structured Overshirt",
    category: "Men's Layering Shirt",
    price: 2999,
    mrp: null,
    badge: "NEW",
    image:
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80",
    colors: ["#000000", "#1f2937"],
  },
  {
    id: "b3",
    name: "VYRO Core Zip Hoodie",
    category: "Men's Fleece Layer",
    price: 3699,
    mrp: 4299,
    badge: "SALE",
    image:
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80",
    colors: ["#27272a", "#111827"],
  },
  {
    id: "b4",
    name: "VYRO Graphic Back-Print Tee",
    category: "Men's Streetwear Tee",
    price: 1699,
    mrp: null,
    badge: "TRENDING",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80",
    colors: ["#000000", "#ffffff", "#c8102e"],
  },
  {
    id: "b5",
    name: "VYRO Straight-Fit Jeans",
    category: "Men's Denim",
    price: 2999,
    mrp: 3599,
    badge: "SALE",
    image:
      "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&q=80",
    colors: ["#1e293b", "#09090b"],
  },
];

export const SPLIT_PROMOS_GENDER = [
  {
    id: "streetwear",
    eyebrow: "EVERYDAY STREETWEAR",
    title: "SHARP & EFFORTLESS",
    subtitle: "Relaxed-fit tees, structured cargos, and heavyweight essentials.",
    cta: "SHOP STREETWEAR",
    href: "/shop?category=Tees",
    image:
      "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=1000&q=80",
    fallback: "linear-gradient(135deg, #111827, #374151)",
  },
  {
    id: "tailored",
    eyebrow: "SMART CASUAL",
    title: "ELEVATED LAYERS",
    subtitle: "Crisp oxford shirts, overshirts, and clean-cut bombers for every occasion.",
    cta: "SHOP SHIRTS & JACKETS",
    href: "/shop?category=Shirts",
    image:
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=1000&q=80",
    fallback: "linear-gradient(135deg, #1c1917, #27272a)",
  },
];

export const FEATURES = [
  {
    title: "FREE SHIPPING",
    desc: "On all prepaid menswear orders across India.",
  },
  {
    title: "EASY 14-DAY RETURNS",
    desc: "Hassle-free size exchanges & quick refunds.",
  },
  {
    title: "HEAVYWEIGHT FABRICS",
    desc: "Premium combed cotton & 420 GSM fleece.",
  },
  {
    title: "OFFICIAL VYRO STORE",
    desc: "100% authentic modern men's clothing.",
  },
];
