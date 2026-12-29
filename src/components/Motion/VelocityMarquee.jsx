"use client";

import "./VelocityMarquee.css";

const ITEMS = [
  "VYRO MENSWEAR",
  "280 GSM OVERSIZED TEES",
  "420 GSM FLEECE HOODIES",
  "CARGOS & DENIM",
  "STRUCTURED OVERSHIRTS",
  "FREE SHIPPING ON PREPAID",
];

export default function VelocityMarquee() {
  return (
    <div className="vyro-marquee" aria-hidden="true">
      <div className="vyro-marquee__track">
        {[...ITEMS, ...ITEMS, ...ITEMS].map((text, idx) => (
          <span key={`${text}-${idx}`} className="vyro-marquee__item">
            {text} <em className="vyro-marquee__dot">✦</em>
          </span>
        ))}
      </div>
    </div>
  );
}
