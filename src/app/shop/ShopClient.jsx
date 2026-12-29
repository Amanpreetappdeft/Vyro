"use client";

import { useMemo, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { ALL_PRODUCTS, SHOP_CATEGORIES } from "@/data/products";
import "./shop.css";

function formatINR(amount) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

const BANNER_COPY = {
  All: {
    eyebrow: "VYRO COLLECTION",
    title: "ALL PRODUCTS",
    subtitle: "Performance footwear, street-ready sneakers, and everyday training essentials.",
  },
  Running: {
    eyebrow: "PERFORMANCE",
    title: "RUNNING",
    subtitle: "Engineered with Nitro™ foam for speed, cushioning, and everyday mileage.",
  },
  Sneakers: {
    eyebrow: "LIFESTYLE",
    title: "SNEAKERS",
    subtitle: "Archival terrace icons and bold retro silhouettes built for the streets.",
  },
  Motorsport: {
    eyebrow: "VYRO RACING",
    title: "MOTORSPORT",
    subtitle: "Low-profile racing silhouettes inspired by heritage grand prix engineering.",
  },
  Training: {
    eyebrow: "GYM & STUDIO",
    title: "TRAINING",
    subtitle: "Responsive trainers and active gear built for HIIT, strength, and movement.",
  },
  Apparel: {
    eyebrow: "EVERYDAY WEAR",
    title: "APPAREL",
    subtitle: "Breathable tees, joggers, and athletic staples crafted for all-day comfort.",
  },
  Accessories: {
    eyebrow: "GEAR UP",
    title: "ACCESSORIES",
    subtitle: "Durable bags, caps, and everyday carry essentials.",
  },
  Men: {
    eyebrow: "MEN'S COLLECTION",
    title: "MEN",
    subtitle: "High-output footwear, streetwear staples, and training essentials for men.",
  },
  Women: {
    eyebrow: "WOMEN'S COLLECTION",
    title: "WOMEN",
    subtitle: "Sculpted silhouettes engineered for studio, street, and track.",
  },
  Kids: {
    eyebrow: "KIDS' COLLECTION",
    title: "KIDS",
    subtitle: "Durable comfort and playful style built for non-stop movement.",
  },
  Sports: {
    eyebrow: "ALL SPORTS",
    title: "SPORTS",
    subtitle: "Performance gear across running, training, football, and court.",
  },
  new: {
    eyebrow: "JUST DROPPED",
    title: "NEW ARRIVALS",
    subtitle: "The latest seasonal launches and fresh colourways from VYRO.",
  },
  bestsellers: {
    eyebrow: "MOST LOVED",
    title: "BESTSELLERS",
    subtitle: "Our top-rated silhouettes and everyday community favourites.",
  },
  sale: {
    eyebrow: "LIMITED TIME",
    title: "END OF SEASON SALE",
    subtitle: "Save big on selected footwear, apparel, and accessories.",
  },
  limited: {
    eyebrow: "ARCHIVE & COLLABS",
    title: "LIMITED EDITIONS",
    subtitle: "Small-batch releases and collector drops.",
  },
};

export default function ShopClient() {
  const searchParams = useSearchParams();
  const paramCategory = searchParams.get("category");
  const paramCollection = searchParams.get("collection");

  const [activeCategory, setActiveCategory] = useState(paramCategory || "All");
  const [activeCollection, setActiveCollection] = useState(paramCollection || "");
  const [sortBy, setSortBy] = useState("featured");

  useEffect(() => {
    setActiveCategory(paramCategory || "All");
    setActiveCollection(paramCollection || "");
  }, [paramCategory, paramCollection]);

  const bannerKey = activeCollection || activeCategory || "All";
  const banner = BANNER_COPY[bannerKey] || {
    eyebrow: "VYRO COLLECTION",
    title: bannerKey.toUpperCase(),
    subtitle: `Explore our latest ${bannerKey.toLowerCase()} picks crafted for performance and style.`,
  };

  const filteredProducts = useMemo(() => {
    let base = ALL_PRODUCTS;

    if (activeCollection === "sale") {
      base = base.filter((p) => p.badge === "SALE" || p.mrp !== null);
    } else if (activeCollection === "new") {
      base = base.filter((p) => p.badge === "NEW" || p.badge === "TRENDING");
    } else if (activeCollection === "bestsellers") {
      base = base.filter((p) => p.rating >= 4.7 || p.badge === "BESTSELLER");
    } else if (activeCategory && activeCategory !== "All") {
      const cat = activeCategory.toLowerCase();
      if (cat === "men") {
        base = base.filter((p) =>
          p.subtitle.toLowerCase().includes("men") || p.subtitle.toLowerCase().includes("unisex")
        );
      } else if (cat === "women") {
        base = base.filter((p) =>
          p.subtitle.toLowerCase().includes("women") || p.subtitle.toLowerCase().includes("unisex")
        );
      } else if (cat === "sports") {
        base = base.filter((p) =>
          ["Running", "Training", "Motorsport"].includes(p.category)
        );
      } else if (cat === "kids") {
        base = base.filter((p) => ["Sneakers", "Running", "Apparel"].includes(p.category));
      } else {
        base = base.filter((p) => p.category.toLowerCase() === cat);
      }
    }

    if (sortBy === "price-asc") {
      return [...base].sort((a, b) => a.price - b.price);
    }
    if (sortBy === "price-desc") {
      return [...base].sort((a, b) => b.price - a.price);
    }
    return base;
  }, [activeCategory, activeCollection, sortBy]);

  return (
    <div className="vyro-shop">
      <div className="vyro-shop__banner">
        <div className="vyro-container">
          <span className="vyro-shop__eyebrow">{banner.eyebrow}</span>
          <h1 className="vyro-shop__title">{banner.title}</h1>
          <p className="vyro-shop__subtitle">{banner.subtitle}</p>
        </div>
      </div>

      <div className="vyro-container vyro-shop__body">
        <div className="vyro-shop__toolbar">
          <div className="vyro-shop__filters" role="tablist" aria-label="Filter by category">
            {SHOP_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat && !activeCollection}
                className={`vyro-shop__pill ${
                  activeCategory === cat && !activeCollection ? "is-active" : ""
                }`}
                onClick={() => {
                  setActiveCollection("");
                  setActiveCategory(cat);
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="vyro-shop__meta">
            <span className="vyro-shop__count">{filteredProducts.length} Items</span>
            <select
              className="vyro-shop__sort"
              aria-label="Sort products"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        <div className="vyro-shop__grid">
          {filteredProducts.map((product) => (
            <Link
              key={product.id}
              href={`/product/${product.id}`}
              className="vyro-shop-card"
            >
              <div className="vyro-shop-card__media">
                {product.badge && (
                  <span
                    className={`vyro-shop-card__badge ${
                      product.badge === "SALE" ? "is-sale" : ""
                    }`}
                  >
                    {product.badge}
                  </span>
                )}
                <img
                  src={product.image}
                  alt={product.name}
                  className="vyro-shop-card__img"
                />
              </div>

              <div className="vyro-shop-card__info">
                <div className="vyro-shop-card__swatches">
                  {product.colors.map((hex) => (
                    <span
                      key={hex}
                      className="vyro-shop-card__swatch"
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </div>
                <h2 className="vyro-shop-card__name">{product.name}</h2>
                <p className="vyro-shop-card__cat">{product.subtitle}</p>
                <div className="vyro-shop-card__prices">
                  <span className="vyro-shop-card__price">{formatINR(product.price)}</span>
                  {product.mrp && (
                    <span className="vyro-shop-card__mrp">{formatINR(product.mrp)}</span>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
