"use client";

import "./CategoryStrip.css";

export default function CategoryStrip({ title = "SHOP BY CATEGORY", items = [] }) {
  return (
    <section id="sports" className="vyro-cats">
      <div className="vyro-container">
        <div className="vyro-cats__header">
          <h2 className="vyro-cats__title">{title}</h2>
        </div>

        <div className="vyro-cats__grid">
          {items.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="vyro-cats__card"
              style={{ background: item.fallback }}
            >
              <img
                src={item.image}
                alt={item.label}
                className="vyro-cats__img"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
              <div className="vyro-cats__overlay" />
              <span className="vyro-cats__label">{item.label}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
