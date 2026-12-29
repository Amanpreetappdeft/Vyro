"use client";

import { useState } from "react";
import Link from "next/link";
import { ALL_PRODUCTS } from "@/data/products";
import "./cart.css";

function formatINR(amount) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export default function CartPage() {
  const [items, setItems] = useState([
    { ...ALL_PRODUCTS[0], size: "UK 9", qty: 1 },
    { ...ALL_PRODUCTS[5], size: "L", qty: 1 },
  ]);

  const updateQty = (id, delta) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, qty: Math.max(1, item.qty + delta) } : item
      )
    );
  };

  const removeItem = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="vyro-cart">
      <div className="vyro-container">
        <h1 className="vyro-cart__title">MY SHOPPING CART ({items.length})</h1>

        {items.length === 0 ? (
          <div className="vyro-cart__empty">
            <p>Your shopping cart is currently empty.</p>
            <Link href="/shop" className="vyro-cart__cta">
              CONTINUE SHOPPING
            </Link>
          </div>
        ) : (
          <div className="vyro-cart__grid">
            <div className="vyro-cart__list">
              {items.map((item) => (
                <article key={item.id} className="vyro-cart-item">
                  <Link href={`/product/${item.id}`} className="vyro-cart-item__media">
                    <img src={item.image} alt={item.name} />
                  </Link>

                  <div className="vyro-cart-item__body">
                    <div className="vyro-cart-item__top">
                      <div>
                        <h2 className="vyro-cart-item__name">{item.name}</h2>
                        <p className="vyro-cart-item__meta">
                          {item.subtitle} · Size {item.size}
                        </p>
                      </div>
                      <span className="vyro-cart-item__price">
                        {formatINR(item.price * item.qty)}
                      </span>
                    </div>

                    <div className="vyro-cart-item__actions">
                      <div className="vyro-cart-item__qty">
                        <button type="button" onClick={() => updateQty(item.id, -1)}>
                          −
                        </button>
                        <span>{item.qty}</span>
                        <button type="button" onClick={() => updateQty(item.id, 1)}>
                          +
                        </button>
                      </div>

                      <button
                        type="button"
                        className="vyro-cart-item__remove"
                        onClick={() => removeItem(item.id)}
                      >
                        REMOVE
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <aside className="vyro-cart__summary">
              <h2 className="vyro-cart__summary-title">ORDER SUMMARY</h2>
              <div className="vyro-cart__row">
                <span>Subtotal</span>
                <span>{formatINR(subtotal)}</span>
              </div>
              <div className="vyro-cart__row">
                <span>Shipping</span>
                <span>FREE</span>
              </div>
              <div className="vyro-cart__row vyro-cart__row--total">
                <span>Estimated Total</span>
                <span>{formatINR(subtotal)}</span>
              </div>
              <button type="button" className="vyro-cart__checkout">
                PROCEED TO CHECKOUT
              </button>
              <Link href="/shop" className="vyro-cart__continue">
                Continue Shopping
              </Link>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
