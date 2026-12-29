export const MEGA_MENU_DATA = [
  {
    id: "new",
    label: "New",
    href: "/shop?collection=new",
    featured: [
      { label: "New Arrivals", href: "/shop?collection=new" },
      { label: "VYRO NITRO™ 4", href: "/product/p1" },
      { label: "Palermo Suede OG", href: "/product/p2" },
      { label: "Speedcat Leather", href: "/product/p3" },
      { label: "Best Sellers", href: "/shop?collection=bestsellers" },
    ],
    columns: [
      {
        title: "Launch Calendar",
        links: [
          { label: "Latest Drops", href: "/shop?collection=new" },
          { label: "Limited Editions", href: "/shop?collection=limited" },
          { label: "Running Launches", href: "/shop?category=Running" },
          { label: "Motorsport Drops", href: "/shop?category=Motorsport" },
        ],
      },
      {
        title: "By Gender",
        links: [
          { label: "Men's New", href: "/shop?category=Men" },
          { label: "Women's New", href: "/shop?category=Women" },
          { label: "Kids' New", href: "/shop?category=Kids" },
          { label: "Unisex Sneakers", href: "/shop?category=Sneakers" },
        ],
      },
    ],
    promo: {
      tag: "JUST DROPPED",
      title: "VYRO NITRO™ 4",
      subtitle: "Maximal cushioning engineered for speed.",
      href: "/product/p1",
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80",
    },
  },
  {
    id: "men",
    label: "Men",
    href: "/shop?category=Men",
    featured: [
      { label: "Shop All Men", href: "/shop?category=Men" },
      { label: "New Arrivals", href: "/shop?collection=new" },
      { label: "Best Sellers", href: "/shop?collection=bestsellers" },
      { label: "Sale", href: "/shop?collection=sale" },
    ],
    columns: [
      {
        title: "Shoes",
        links: [
          { label: "Running", href: "/shop?category=Running" },
          { label: "Sneakers", href: "/shop?category=Sneakers" },
          { label: "Training & Gym", href: "/shop?category=Training" },
          { label: "Motorsport", href: "/shop?category=Motorsport" },
        ],
      },
      {
        title: "Clothing",
        links: [
          { label: "T-Shirts & Polos", href: "/shop?category=Apparel" },
          { label: "Hoodies & Jackets", href: "/shop?category=Apparel" },
          { label: "Shorts & Joggers", href: "/shop?category=Apparel" },
          { label: "Activewear", href: "/shop?category=Training" },
        ],
      },
      {
        title: "Accessories",
        links: [
          { label: "Bags & Backpacks", href: "/shop?category=Accessories" },
          { label: "Caps & Headwear", href: "/shop?category=Accessories" },
          { label: "Socks", href: "/shop?category=Accessories" },
        ],
      },
    ],
    promo: {
      tag: "MEN'S PICK",
      title: "UNSTOPPABLE FORM",
      subtitle: "High-output gear built for street and gym.",
      href: "/shop?category=Running",
      image:
        "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=600&q=80",
    },
  },
  {
    id: "women",
    label: "Women",
    href: "/shop?category=Women",
    featured: [
      { label: "Shop All Women", href: "/shop?category=Women" },
      { label: "New Arrivals", href: "/shop?collection=new" },
      { label: "Best Sellers", href: "/shop?collection=bestsellers" },
      { label: "Sale", href: "/shop?collection=sale" },
    ],
    columns: [
      {
        title: "Shoes",
        links: [
          { label: "Running", href: "/shop?category=Running" },
          { label: "Sneakers", href: "/shop?category=Sneakers" },
          { label: "Training & Studio", href: "/shop?category=Training" },
          { label: "Lifestyle", href: "/shop?category=Sneakers" },
        ],
      },
      {
        title: "Clothing",
        links: [
          { label: "Tops & Tees", href: "/shop?category=Apparel" },
          { label: "Sports Bras", href: "/shop?category=Training" },
          { label: "Leggings & Tights", href: "/shop?category=Apparel" },
          { label: "Jackets & Hoodies", href: "/shop?category=Apparel" },
        ],
      },
      {
        title: "Accessories",
        links: [
          { label: "Gym Bags", href: "/shop?category=Accessories" },
          { label: "Caps & Visors", href: "/shop?category=Accessories" },
        ],
      },
    ],
    promo: {
      tag: "WOMEN'S PICK",
      title: "MOVE WITH POWER",
      subtitle: "Sculpted silhouettes for studio and street.",
      href: "/shop?category=Training",
      image:
        "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=600&q=80",
    },
  },
  {
    id: "sports",
    label: "Sports",
    href: "/shop?category=Running",
    featured: [
      { label: "Running", href: "/shop?category=Running" },
      { label: "Training & Gym", href: "/shop?category=Training" },
      { label: "Football", href: "/shop?category=Sports" },
      { label: "Basketball", href: "/shop?category=Sneakers" },
    ],
    columns: [
      {
        title: "Running",
        links: [
          { label: "Road Running Shoes", href: "/shop?category=Running" },
          { label: "Race Day Carbon", href: "/product/p4" },
          { label: "Everyday Trainers", href: "/product/p1" },
        ],
      },
      {
        title: "Training",
        links: [
          { label: "HIIT & Cross Training", href: "/shop?category=Training" },
          { label: "Gym Bags & Gear", href: "/shop?category=Accessories" },
          { label: "Performance Apparel", href: "/shop?category=Apparel" },
        ],
      },
    ],
    promo: {
      tag: "PERFORMANCE",
      title: "DEVIATE ELITE 3",
      subtitle: "Carbon-plated propulsion for race day.",
      href: "/product/p4",
      image:
        "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=600&q=80",
    },
  },
  {
    id: "motorsport",
    label: "Motorsport",
    href: "/shop?category=Motorsport",
    featured: [
      { label: "Shop All Motorsport", href: "/shop?category=Motorsport" },
      { label: "Speedcat Collection", href: "/product/p3" },
      { label: "Track Jackets", href: "/shop?category=Apparel" },
    ],
    columns: [
      {
        title: "Collections",
        links: [
          { label: "VYRO Racing Division", href: "/shop?category=Motorsport" },
          { label: "Heritage Grid Series", href: "/shop?category=Motorsport" },
          { label: "Driver Footwear", href: "/product/p3" },
        ],
      },
      {
        title: "Apparel & Gear",
        links: [
          { label: "Graphic Tees", href: "/shop?category=Apparel" },
          { label: "Caps & Bags", href: "/shop?category=Accessories" },
        ],
      },
    ],
    promo: {
      tag: "GRID READY",
      title: "SPEEDCAT LEATHER",
      subtitle: "Low-profile racing icon reborn.",
      href: "/product/p3",
      image:
        "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=600&q=80",
    },
  },
  {
    id: "lifestyle",
    label: "Lifestyle",
    href: "/shop?category=Sneakers",
    featured: [
      { label: "Shop All Sneakers", href: "/shop?category=Sneakers" },
      { label: "Palermo OG", href: "/product/p2" },
      { label: "RS-X Efekt", href: "/product/p5" },
    ],
    columns: [
      {
        title: "Icons",
        links: [
          { label: "Terrace Classics", href: "/product/p2" },
          { label: "Chunky Retro Runners", href: "/product/p5" },
          { label: "Court Sneakers", href: "/shop?category=Sneakers" },
        ],
      },
      {
        title: "Streetwear",
        links: [
          { label: "Graphic Tees", href: "/shop?category=Apparel" },
          { label: "Everyday Bags", href: "/shop?category=Accessories" },
        ],
      },
    ],
    promo: {
      tag: "TERRACE ICON",
      title: "PALERMO SUEDE OG",
      subtitle: "Classic gum sole meets bold suede.",
      href: "/product/p2",
      image:
        "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=600&q=80",
    },
  },
  {
    id: "kids",
    label: "Kids",
    href: "/shop?category=Sneakers",
    featured: [
      { label: "Shop All Kids", href: "/shop?category=Sneakers" },
      { label: "School Shoes", href: "/shop?category=Sneakers" },
      { label: "Activewear", href: "/shop?category=Apparel" },
    ],
    columns: [
      {
        title: "By Category",
        links: [
          { label: "Kids' Sneakers", href: "/shop?category=Sneakers" },
          { label: "Kids' Running", href: "/shop?category=Running" },
          { label: "Backpacks", href: "/shop?category=Accessories" },
        ],
      },
    ],
    promo: {
      tag: "KIDS",
      title: "PLAY ALL DAY",
      subtitle: "Durable comfort for non-stop movement.",
      href: "/shop",
      image:
        "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&w=600&q=80",
    },
  },
  {
    id: "sale",
    label: "Sale",
    href: "/shop?collection=sale",
    highlight: true,
    featured: [
      { label: "Shop All Sale", href: "/shop?collection=sale" },
      { label: "Up to 40% Off Shoes", href: "/shop?category=Running" },
      { label: "Apparel Clearance", href: "/shop?category=Apparel" },
      { label: "Accessories Deals", href: "/shop?category=Accessories" },
    ],
    columns: [
      {
        title: "By Discount",
        links: [
          { label: "Flat 30% Off", href: "/shop" },
          { label: "Up to 50% Off", href: "/shop" },
          { label: "Last Sizes Left", href: "/shop" },
        ],
      },
    ],
    promo: {
      tag: "LIMITED TIME",
      title: "END OF SEASON SALE",
      subtitle: "Extra 5% off on prepaid orders.",
      href: "/shop",
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80",
    },
  },
];
