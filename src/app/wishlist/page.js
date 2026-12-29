"use client";

import { useState } from "react";
import Link from "next/link";
import { ALL_PRODUCTS } from "@/data/products";
import "./wishlist.css";

function formatINR(amount) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export default function WishlistPage() {
  const [items, setItems] = useState(ALL_PRODUCTS.slice(0, 3));

  const removeItem = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="vyro-wish">
      <div className="vyro-container">
        <h1 className="vyro-wish__title">MY WISHLIST ({items.length})</h1>

        {items.length === 0 ? (
          <div className="vyro-wish__empty">
            <p>You haven&apos;t saved any items yet.</p>
            <Link href="/shop" className="vyro-wish__btn">
              EXPLORE PRODUCTS
            </Link>
          </div>
        ) : (
          <div className="vyro-wish__grid">
            {items.map((item) => (
              <article key={item.id} className="vyro-wish-card">
                <Link href={`/product/${item.id}`} className="vyro-wish-card__media">
                  <img src={item.image} alt={item.name} />
                </Link>
                <div className="vyro-wish-card__body">
                  <h2 className="vyro-wish-card__name">{item.name}</h2>
                  <p className="vyro-wish-card__cat">{item.subtitle}</p>
                  <p className="vyro-wish-card__price">{formatINR(item.price)}</p>
                  <div className="vyro-wish-card__actions">
                    <Link href={`/product/${item.id}`} className="vyro-wish-card__add">
                      VIEW ITEM
                    </Link>
                    <button
                      type="button"
                      className="vyro-wish-card__remove"
                      onClick={() => removeItem(item.id)}
                    >
                      REMOVE
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
