export const MEGA_MENU_DATA = [
  {
    id: "new",
    label: "New",
    href: "/shop?collection=new",
    featured: [
      { label: "New Arrivals", href: "/shop?collection=new" },
      { label: "280 GSM Oversized Tees", href: "/shop?category=Tees" },
      { label: "420 GSM Fleece Hoodies", href: "/shop?category=Hoodies" },
      { label: "Best Sellers", href: "/shop?collection=bestsellers" },
    ],
    columns: [
      {
        title: "Latest Drops",
        links: [
          { label: "AW'26 Menswear", href: "/shop?collection=new" },
          { label: "Limited Editions", href: "/shop?collection=limited" },
          { label: "Monochrome Co-ords", href: "/shop?category=Co-ords" },
        ],
      },
      {
        title: "Shop By Fit",
        links: [
          { label: "Oversized", href: "/shop?category=Tees" },
          { label: "Relaxed", href: "/shop?category=Shirts" },
          { label: "Tapered", href: "/shop?category=Bottoms" },
        ],
      },
    ],
    promo: {
      tag: "JUST DROPPED",
      title: "AW'26 COLLECTION",
      subtitle: "Heavyweight fabrics crafted for modern menswear.",
      href: "/shop?collection=new",
      image:
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80",
    },
  },
  {
    id: "tees",
    label: "Tees",
    href: "/shop?category=Tees",
    featured: [
      { label: "All T-Shirts", href: "/shop?category=Tees" },
      { label: "Heavyweight Boxy Tee", href: "/product/p1" },
      { label: "Graphic Back-Prints", href: "/shop?category=Tees" },
    ],
    columns: [
      {
        title: "Styles",
        links: [
          { label: "Oversized Tees", href: "/shop?category=Tees" },
          { label: "Solid Essentials", href: "/shop?category=Tees" },
          { label: "Drop-Shoulder", href: "/shop?category=Tees" },
        ],
      },
    ],
    promo: {
      tag: "ESSENTIAL",
      title: "280 GSM BOXY TEE",
      subtitle: "Thick collar, zero-shrink combed cotton.",
      href: "/product/p1",
      image:
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80",
    },
  },
  {
    id: "hoodies",
    label: "Hoodies",
    href: "/shop?category=Hoodies",
    featured: [
      { label: "All Hoodies", href: "/shop?category=Hoodies" },
      { label: "Essential Fleece Hoodie", href: "/product/p2" },
      { label: "Core Zip Hoodie", href: "/product/b3" },
    ],
    columns: [
      {
        title: "Styles",
        links: [
          { label: "Pullover Hoodies", href: "/shop?category=Hoodies" },
          { label: "Zip Hoodies", href: "/shop?category=Hoodies" },
          { label: "Sweatshirts", href: "/shop?category=Hoodies" },
        ],
      },
    ],
    promo: {
      tag: "420 GSM",
      title: "FLEECE HOODIES",
      subtitle: "Brushed interior with boxy drop shoulders.",
      href: "/product/p2",
      image:
        "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=600&q=80",
    },
  },
  {
    id: "shirts",
    label: "Shirts",
    href: "/shop?category=Shirts",
    featured: [
      { label: "All Shirts", href: "/shop?category=Shirts" },
      { label: "Relaxed Oxford Shirt", href: "/product/p4" },
      { label: "Structured Overshirt", href: "/product/b2" },
    ],
    columns: [
      {
        title: "Styles",
        links: [
          { label: "Casual Shirts", href: "/shop?category=Shirts" },
          { label: "Overshirts", href: "/shop?category=Shirts" },
          { label: "Oxford Cotton", href: "/shop?category=Shirts" },
        ],
      },
    ],
    promo: {
      tag: "SMART CASUAL",
      title: "OXFORD SHIRTS",
      subtitle: "Crisp cotton tailored in a relaxed cut.",
      href: "/product/p4",
      image:
        "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=600&q=80",
    },
  },
  {
    id: "jackets",
    label: "Jackets",
    href: "/shop?category=Jackets",
    featured: [
      { label: "All Jackets", href: "/shop?category=Jackets" },
      { label: "Stealth Leather Bomber", href: "/product/p3" },
    ],
    columns: [
      {
        title: "Outerwear",
        links: [
          { label: "Bomber Jackets", href: "/shop?category=Jackets" },
          { label: "Leather Jackets", href: "/shop?category=Jackets" },
        ],
      },
    ],
    promo: {
      tag: "OUTERWEAR",
      title: "LEATHER BOMBER",
      subtitle: "Matte finish with quilted lining.",
      href: "/product/p3",
      image:
        "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=600&q=80",
    },
  },
  {
    id: "bottoms",
    label: "Bottoms",
    href: "/shop?category=Bottoms",
    featured: [
      { label: "All Bottoms", href: "/shop?category=Bottoms" },
      { label: "Utility Cargo Denim", href: "/product/p5" },
    ],
    columns: [
      {
        title: "Styles",
        links: [
          { label: "Cargo Pants", href: "/shop?category=Bottoms" },
          { label: "Straight & Tapered Denim", href: "/shop?category=Bottoms" },
        ],
      },
    ],
    promo: {
      tag: "BOTTOMS",
      title: "CARGO DENIM",
      subtitle: "Articulated fit for everyday movement.",
      href: "/product/p5",
      image:
        "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=600&q=80",
    },
  },
  {
    id: "coords",
    label: "Co-ords",
    href: "/shop?category=Co-ords",
    featured: [
      { label: "All Co-ords", href: "/shop?category=Co-ords" },
      { label: "Monochrome Co-ord Set", href: "/product/b1" },
    ],
    columns: [
      {
        title: "Sets",
        links: [
          { label: "Two-Piece Sets", href: "/shop?category=Co-ords" },
          { label: "Resort Sets", href: "/shop?category=Co-ords" },
        ],
      },
    ],
    promo: {
      tag: "BESTSELLER",
      title: "CO-ORD SETS",
      subtitle: "Matched tailoring for instant styling.",
      href: "/product/b1",
      image:
        "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=600&q=80",
    },
  },
  {
    id: "sale",
    label: "Sale",
    href: "/shop?collection=sale",
    highlight: true,
    featured: [
      { label: "Shop All Sale", href: "/shop?collection=sale" },
      { label: "Up to 40% Off Apparel", href: "/shop?collection=sale" },
    ],
    columns: [
      {
        title: "Deals",
        links: [
          { label: "Tees & Hoodies", href: "/shop?category=Tees" },
          { label: "Jackets & Bottoms", href: "/shop?category=Jackets" },
        ],
      },
    ],
    promo: {
      tag: "LIMITED TIME",
      title: "SEASON SALE",
      subtitle: "Extra 10% off on prepaid orders.",
      href: "/shop?collection=sale",
      image:
        "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=600&q=80",
    },
  },
];
