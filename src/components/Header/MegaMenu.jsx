"use client";

import Link from "next/link";
import "./MegaMenu.css";

export default function MegaMenu({ item, onClose }) {
  if (!item) return null;

  return (
    <div
      className="vyro-mega"
      role="region"
      aria-label={`${item.label} menu`}
    >
      <div className="vyro-mega__inner">
        <div className="vyro-mega__featured">
          <p className="vyro-mega__heading">Featured</p>
          <ul>
            {item.featured.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="vyro-mega__featured-link"
                  onClick={onClose}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="vyro-mega__columns">
          {item.columns.map((col) => (
            <div key={col.title} className="vyro-mega__col">
              <p className="vyro-mega__heading">{col.title}</p>
              <ul>
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="vyro-mega__link"
                      onClick={onClose}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {item.promo && (
          <Link
            href={item.promo.href}
            className="vyro-mega__promo"
            onClick={onClose}
          >
            <div className="vyro-mega__promo-media">
              <img src={item.promo.image} alt={item.promo.title} />
              <span className="vyro-mega__promo-tag">{item.promo.tag}</span>
            </div>
            <h4 className="vyro-mega__promo-title">{item.promo.title}</h4>
            <p className="vyro-mega__promo-sub">{item.promo.subtitle}</p>
          </Link>
        )}
      </div>
    </div>
  );
}
