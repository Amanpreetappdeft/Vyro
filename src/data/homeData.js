export const ANNOUNCEMENTS = [
  "EXTRA 5% OFF & FREE SHIPPING ON ALL PREPAID ORDERS*",
  "NEW SEASON DROP: VYRO NITRO™ SERIES — ENGINEERED FOR SPEED",
  "FREE & EASY 14-DAY RETURNS ON ALL ONLINE ORDERS",
];

export const NAV_LINKS = [
  { label: "New", href: "#new" },
  { label: "Men", href: "#men" },
  { label: "Women", href: "#women" },
  { label: "Sports", href: "#sports" },
  { label: "Motorsport", href: "#motorsport" },
  { label: "Lifestyle", href: "#lifestyle" },
  { label: "Kids", href: "#kids" },
  { label: "Sale", href: "#sale", highlight: true },
];

export const PRIMARY_HERO = {
  id: "hero-primary",
  eyebrow: "VYRO NITRO™ 4",
  title: "GO WILD.",
  subtitle:
    "Maximal cushioning meets featherweight propulsion. Built for Indian roads and everyday breakthroughs.",
  image:
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1800&q=85",
  fallbackGradient: "linear-gradient(135deg, #0f172a 0%, #7f1d1d 55%, #111111 100%)",
  align: "left",
  theme: "dark",
  primaryCta: { label: "SHOP NOW", href: "#trending" },
  secondaryCta: { label: "EXPLORE NITRO", href: "#sports" },
};

export const SECONDARY_HERO = {
  id: "hero-secondary",
  eyebrow: "LIMITED EDITION",
  title: "PALERMO OG",
  subtitle:
    "The 80s terrace icon returns in bold new colourways. Suede upper, classic gum sole, unmistakable attitude.",
  image:
    "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=1800&q=85",
  fallbackGradient: "linear-gradient(120deg, #1c1917 0%, #44403c 50%, #0c0a09 100%)",
  align: "right",
  theme: "dark",
  primaryCta: { label: "SHOP PALERMO", href: "#bestsellers" },
  secondaryCta: { label: "VIEW LOOKBOOK", href: "#lifestyle" },
};

export const STORY_BANNER = {
  id: "motorsport",
  eyebrow: "VYRO MOTORSPORT",
  title: "BUILT FOR THE GRID",
  subtitle:
    "Track-inspired silhouettes crafted with aerodynamic lines and heritage racing accents.",
  image:
    "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&w=1800&q=85",
  fallbackGradient: "linear-gradient(135deg, #0a0a0a 0%, #262626 50%, #991b1b 100%)",
  primaryCta: { label: "SHOP MOTORSPORT", href: "#trending" },
};

export const CATEGORY_ITEMS = [
  {
    id: "running",
    label: "RUNNING",
    image:
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=700&q=80",
    fallback: "linear-gradient(160deg, #1e293b, #0f172a)",
    href: "#trending",
  },
  {
    id: "sneakers",
    label: "SNEAKERS",
    image:
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=700&q=80",
    fallback: "linear-gradient(160deg, #27272a, #09090b)",
    href: "#bestsellers",
  },
  {
    id: "training",
    label: "TRAINING",
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=700&q=80",
    fallback: "linear-gradient(160deg, #3f3f46, #18181b)",
    href: "#sports",
  },
  {
    id: "football",
    label: "FOOTBALL",
    image:
      "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=700&q=80",
    fallback: "linear-gradient(160deg, #14532d, #052e16)",
    href: "#sports",
  },
  {
    id: "apparel",
    label: "APPAREL",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=80",
    fallback: "linear-gradient(160deg, #334155, #0f172a)",
    href: "#men",
  },
  {
    id: "accessories",
    label: "ACCESSORIES",
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=80",
    fallback: "linear-gradient(160deg, #44403c, #1c1917)",
    href: "#lifestyle",
  },
];

export const TRENDING_PRODUCTS = [
  {
    id: "p1",
    name: "VYRO Velocity Nitro 4",
    category: "Men's Running Shoes",
    price: 11999,
    mrp: 13999,
    badge: "NEW",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
    colors: ["#c8102e", "#111111", "#ffffff"],
  },
  {
    id: "p2",
    name: "VYRO Palermo Suede OG",
    category: "Unisex Sneakers",
    price: 6999,
    mrp: null,
    badge: "TRENDING",
    image:
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80",
    colors: ["#1e3a8a", "#e11d48", "#16a34a"],
  },
  {
    id: "p3",
    name: "VYRO Speedcat Leather",
    category: "Motorsport Shoes",
    price: 9999,
    mrp: 10999,
    badge: "SALE",
    image:
      "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=800&q=80",
    colors: ["#000000", "#c8102e"],
  },
  {
    id: "p4",
    name: "VYRO Deviate Elite 3",
    category: "Women's Running Shoes",
    price: 15999,
    mrp: null,
    badge: "NEW",
    image:
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=800&q=80",
    colors: ["#f97316", "#0f172a", "#e5e5e5"],
  },
  {
    id: "p5",
    name: "VYRO RS-X Efekt",
    category: "Lifestyle Sneakers",
    price: 8999,
    mrp: 10999,
    badge: "SALE",
    image:
      "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&w=800&q=80",
    colors: ["#27272a", "#a3a3a3"],
  },
];

export const BESTSELLER_PRODUCTS = [
  {
    id: "b1",
    name: "VYRO Classic Tee",
    category: "Men's Everyday Apparel",
    price: 1499,
    mrp: 1999,
    badge: "BESTSELLER",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80",
    colors: ["#111111", "#ffffff", "#4b5563"],
  },
  {
    id: "b2",
    name: "VYRO Pro Training Duffle",
    category: "Gym & Travel Bag",
    price: 2799,
    mrp: null,
    badge: "NEW",
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80",
    colors: ["#000000", "#1f2937"],
  },
  {
    id: "b3",
    name: "VYRO Ultraride Knit",
    category: "Unisex Running Shoes",
    price: 7499,
    mrp: 8999,
    badge: "SALE",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
    colors: ["#dc2626", "#111827"],
  },
  {
    id: "b4",
    name: "VYRO Court Rider",
    category: "Basketball Sneakers",
    price: 9499,
    mrp: null,
    badge: "TRENDING",
    image:
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80",
    colors: ["#2563eb", "#ffffff", "#111111"],
  },
  {
    id: "b5",
    name: "VYRO Street Jogger",
    category: "Women's Activewear",
    price: 3299,
    mrp: 3999,
    badge: "SALE",
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=800&q=80",
    colors: ["#18181b", "#71717a"],
  },
];

export const SPLIT_PROMOS_GENDER = [
  {
    id: "men",
    eyebrow: "MEN'S COLLECTION",
    title: "UNSTOPPABLE FORM",
    subtitle: "High-output footwear and everyday streetwear essentials.",
    cta: "SHOP MEN",
    href: "#trending",
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1000&q=80",
    fallback: "linear-gradient(135deg, #111827, #374151)",
  },
  {
    id: "women",
    eyebrow: "WOMEN'S COLLECTION",
    title: "MOVE WITH POWER",
    subtitle: "Sculpted silhouettes engineered for studio, street, and track.",
    cta: "SHOP WOMEN",
    href: "#bestsellers",
    image:
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1000&q=80",
    fallback: "linear-gradient(135deg, #3f1d2e, #18181b)",
  },
];

export const FEATURES = [
  {
    title: "FREE SHIPPING",
    desc: "On all prepaid orders across India.",
  },
  {
    title: "EASY 14-DAY RETURNS",
    desc: "Hassle-free returns & quick refunds.",
  },
  {
    title: "EXPRESS DELIVERY",
    desc: "Fast dispatch to 18,000+ pin codes.",
  },
  {
    title: "OFFICIAL VYRO STORE",
    desc: "100% authentic performance gear.",
  },
];
