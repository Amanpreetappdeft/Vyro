"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import "./SplitPromo.css";

export default function SplitPromo({ items = [] }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });

  const leftX = useTransform(scrollYProgress, [0, 1], [-120, 0]);
  const rightX = useTransform(scrollYProgress, [0, 1], [120, 0]);
  const cardOpacity = useTransform(scrollYProgress, [0, 0.4, 1], [0.2, 0.85, 1]);

  return (
    <section ref={ref} id="men" className="vyro-split">
      <div className="vyro-container">
        <div className="vyro-split__grid">
          {items.map((item, idx) => (
            <motion.article
              key={item.id}
              id={item.id}
              className="vyro-split__card"
              style={{
                background: item.fallback,
                x: idx % 2 === 0 ? leftX : rightX,
                opacity: cardOpacity,
              }}
              whileHover={{ scale: 1.018 }}
              transition={{ type: "spring", stiffness: 280, damping: 24 }}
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
                <motion.a
                  href={item.href}
                  className="vyro-split__btn"
                  whileHover={{ scale: 1.06, x: 4 }}
                  whileTap={{ scale: 0.94 }}
                  transition={{ type: "spring", stiffness: 400, damping: 18 }}
                >
                  {item.cta}
                </motion.a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
