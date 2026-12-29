"use client";

import { motion } from "framer-motion";
import "./FeatureStrip.css";

export default function FeatureStrip({ items = [] }) {
  return (
    <section className="vyro-features">
      <div className="vyro-container">
        <div className="vyro-features__grid">
          {items.map((item, idx) => (
            <motion.div
              key={item.title}
              className="vyro-features__item"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={{ x: 6 }}
            >
              <h3 className="vyro-features__title">{item.title}</h3>
              <p className="vyro-features__desc">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
