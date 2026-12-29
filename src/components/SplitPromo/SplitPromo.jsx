"use client";

import "./SplitPromo.css";

export default function SplitPromo({ items = [] }) {
  return (
    <section id="men" className="vyro-split">
      <div className="vyro-container">
        <div className="vyro-split__grid">
          {items.map((item) => (
            <article
              key={item.id}
              id={item.id}
              className="vyro-split__card"
              style={{ background: item.fallback }}
            >
              <img
                src={item.image}
                alt={item.title}
                className="vyro-split__img"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
              <div className="vyro-split__overlay" aria-hidden="true" />
              <div className="vyro-split__content">
                <span className="vyro-split__eyebrow">{item.eyebrow}</span>
                <h2 className="vyro-split__title">{item.title}</h2>
                <p className="vyro-split__subtitle">{item.subtitle}</p>
                <a href={item.href} className="vyro-split__btn">
                  {item.cta}
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
