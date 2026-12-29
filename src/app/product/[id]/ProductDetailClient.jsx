"use client";

import { useState } from "react";
import Link from "next/link";
import ProductCarousel from "@/components/ProductCarousel/ProductCarousel";
import "./product.css";

function formatINR(amount) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export default function ProductDetailClient({ product, related }) {
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="vyro-pdp">
      <div className="vyro-container">
        <nav className="vyro-pdp__crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span>/</span>
          <Link href="/shop">Shop</Link>
          <span>/</span>
          <span>{product.name}</span>
        </nav>

        <div className="vyro-pdp__grid">
          <div className="vyro-pdp__gallery">
            <div className="vyro-pdp__main-img-wrap">
              {product.badge && <span className="vyro-pdp__badge">{product.badge}</span>}
              <img src={product.image} alt={product.name} className="vyro-pdp__main-img" />
            </div>
          </div>

          <div className="vyro-pdp__details">
            <p className="vyro-pdp__category">{product.subtitle}</p>
            <h1 className="vyro-pdp__title">{product.name}</h1>

            <div className="vyro-pdp__rating">
              <span>★ {product.rating}</span>
              <span className="vyro-pdp__reviews">({product.reviews} reviews)</span>
            </div>

            <div className="vyro-pdp__prices">
              <span className="vyro-pdp__price">{formatINR(product.price)}</span>
              {product.mrp && (
                <span className="vyro-pdp__mrp">{formatINR(product.mrp)}</span>
              )}
              <span className="vyro-pdp__tax">Inclusive of all taxes</span>
            </div>

            <p className="vyro-pdp__desc">{product.description}</p>

            <div className="vyro-pdp__group">
              <span className="vyro-pdp__label">Color</span>
              <div className="vyro-pdp__colors">
                {product.colors.map((hex) => (
                  <button
                    key={hex}
                    type="button"
                    aria-label={`Select color ${hex}`}
                    className={`vyro-pdp__color ${selectedColor === hex ? "is-active" : ""}`}
                    style={{ backgroundColor: hex }}
                    onClick={() => setSelectedColor(hex)}
                  />
                ))}
              </div>
            </div>

            <div className="vyro-pdp__group">
              <span className="vyro-pdp__label">Select Size</span>
              <div className="vyro-pdp__sizes">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    className={`vyro-pdp__size ${selectedSize === size ? "is-active" : ""}`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="vyro-pdp__actions">
              <button type="button" className="vyro-pdp__add" onClick={handleAdd}>
                {added ? "ADDED TO CART ✓" : "ADD TO CART"}
              </button>
              <Link href="/wishlist" className="vyro-pdp__wish">
                ♡ WISHLIST
              </Link>
            </div>
          </div>
        </div>
      </div>

      <ProductCarousel id="related" title="YOU MAY ALSO LIKE" products={related} />
    </div>
  );
}
