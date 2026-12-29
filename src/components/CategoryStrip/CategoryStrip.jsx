"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import "./CategoryStrip.css";

export default function CategoryStrip({ title = "SHOP BY CATEGORY", items = [] }) {
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (!items.length) return;
    const clamped = Math.min(0.999, Math.max(0, (latest - 0.15) / 0.7));
    const nextIdx = Math.floor(clamped * items.length);
    setActiveIndex(nextIdx);
  });

  const activeItem = items[activeIndex] || items[0];

  return (
    <section ref={sectionRef} id="categories" className="vyro-cats">
      <div className="vyro-container">
        <div className="vyro-cats__header">
          <span className="vyro-cats__muted">{title}</span>{" "}
          <strong className="vyro-cats__active-name">
            {activeItem?.label}
          </strong>
        </div>

        <div className="vyro-cats__row">
          {items.map((item, idx) => {
            const dist = Math.abs(idx - activeIndex);
            const isActive = dist === 0;
            const scale = Math.max(0.46, 1 - dist * 0.17);
            const height = isActive ? 560 : Math.max(200, Math.round(560 * scale));
            const flexGrow = isActive ? 3.2 : Math.max(0.45, 1.5 - dist * 0.28);

            return (
              <motion.div
                key={item.id}
                className={`vyro-cats__slot ${isActive ? "is-active" : ""}`}
                onMouseEnter={() => setActiveIndex(idx)}
                onFocus={() => setActiveIndex(idx)}
                animate={{ flexGrow, height, opacity: Math.max(0.55, 1 - dist * 0.12) }}
                transition={{ type: "spring", stiffness: 260, damping: 24 }}
              >
                <Link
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
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
