"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import "./ProductCarousel.css";

function formatINR(amount) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export default function ProductCarousel({ id, title, products = [] }) {
  const [wishlist, setWishlist] = useState({});

  const toggleWishlist = (productId) => {
    setWishlist((prev) => ({
      ...prev,
      [productId]: !prev[productId],
    }));
  };

  const loopItems = [...products, ...products];

  return (
    <section id={id} className="vyro-carousel">
      <div className="vyro-container">
        <div className="vyro-carousel__top">
          <h2 className="vyro-carousel__title">{title}</h2>
        </div>
      </div>

      <div className="vyro-carousel__viewport">
        <div className="vyro-carousel__loop">
          {loopItems.map((product, idx) => {
            const isLiked = !!wishlist[product.id];
            return (
              <motion.article
                key={`${product.id}-${idx}`}
                className="vyro-card"
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 320, damping: 22 }}
              >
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

                  <motion.button
                    type="button"
                    className={`vyro-card__wish ${isLiked ? "is-active" : ""}`}
                    aria-label={isLiked ? "Remove from wishlist" : "Add to wishlist"}
                    onClick={() => toggleWishlist(product.id)}
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.78 }}
                  >
                    {isLiked ? "♥" : "♡"}
                  </motion.button>

                  <Link href={`/product/${product.id}`}>
                    <img
                      src={product.image}
                      alt={product.name}
                      className="vyro-card__img"
                      onError={(e) => {
                        e.currentTarget.style.opacity = "0";
                      }}
                    />
                  </Link>
                </div>

                <Link href={`/product/${product.id}`} className="vyro-card__body">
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
                </Link>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
