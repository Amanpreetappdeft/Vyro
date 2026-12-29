"use client";

import { useRef, useState } from "react";
import "./ProductCarousel.css";

function formatINR(amount) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export default function ProductCarousel({ id, title, products = [] }) {
  const trackRef = useRef(null);
  const [wishlist, setWishlist] = useState({});

  const scrollTrack = (direction) => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({
      left: direction * 340,
      behavior: "smooth",
    });
  };

  const toggleWishlist = (productId) => {
    setWishlist((prev) => ({
      ...prev,
      [productId]: !prev[productId],
    }));
  };

  return (
    <section id={id} className="vyro-carousel">
      <div className="vyro-container">
        <div className="vyro-carousel__top">
          <h2 className="vyro-carousel__title">{title}</h2>
          <div className="vyro-carousel__controls">
            <button
              type="button"
              className="vyro-carousel__nav-btn"
              aria-label="Scroll left"
              onClick={() => scrollTrack(-1)}
            >
              ‹
            </button>
            <button
              type="button"
              className="vyro-carousel__nav-btn"
              aria-label="Scroll right"
              onClick={() => scrollTrack(1)}
            >
              ›
            </button>
          </div>
        </div>

        <div className="vyro-carousel__track" ref={trackRef}>
          {products.map((product) => {
            const isLiked = !!wishlist[product.id];
            return (
              <article key={product.id} className="vyro-card">
                <div className="vyro-card__media">
                  {product.badge && (
                    <span
                      className={`vyro-card__badge ${
                        product.badge === "SALE" ? "vyro-card__badge--sale" : ""
                      }`}
                    >
                      {product.badge}
                    </span>
                  )}

                  <button
                    type="button"
                    className={`vyro-card__wish ${isLiked ? "is-active" : ""}`}
                    aria-label={isLiked ? "Remove from wishlist" : "Add to wishlist"}
                    onClick={() => toggleWishlist(product.id)}
                  >
                    {isLiked ? "♥" : "♡"}
                  </button>

                  <img
                    src={product.image}
                    alt={product.name}
                    className="vyro-card__img"
                    onError={(e) => {
                      e.currentTarget.style.opacity = "0";
                    }}
                  />
                </div>

                <div className="vyro-card__body">
                  {product.colors?.length > 0 && (
                    <div className="vyro-card__swatches">
                      {product.colors.map((hex) => (
                        <span
                          key={hex}
                          className="vyro-card__swatch"
                          style={{ backgroundColor: hex }}
                          title={hex}
                        />
                      ))}
                    </div>
                  )}

                  <h3 className="vyro-card__name">{product.name}</h3>
                  <p className="vyro-card__cat">{product.category}</p>

                  <div className="vyro-card__price-row">
                    <span className="vyro-card__price">{formatINR(product.price)}</span>
                    {product.mrp && (
                      <span className="vyro-card__mrp">{formatINR(product.mrp)}</span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
