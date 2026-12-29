"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import "./StackedShowcase.css";

function formatINR(amount) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

function StackCard({ product, index, total, progress }) {
  const start = index / total;
  const end = Math.min(1, (index + 1) / total);

  const y = useTransform(progress, [start, end], index === 0 ? ["0%", "0%"] : ["115%", "0%"]);
  const scale = useTransform(
    progress,
    [end, 1],
    [1, Math.max(0.86, 1 - (total - 1 - index) * 0.035)]
  );
  const rotate = useTransform(
    progress,
    [start, end],
    [index % 2 === 0 ? -4 : 4, index % 2 === 0 ? -1.5 : 1.5]
  );

  return (
    <motion.article
      className="vyro-stack-card"
      style={{
        y,
        scale,
        rotate,
        zIndex: index + 10,
      }}
    >
      <Link href={`/product/${product.id}`} className="vyro-stack-card__link">
        <div className="vyro-stack-card__media">
          {product.badge && (
            <span
              className={`vyro-stack-card__badge ${
                product.badge === "SALE" ? "is-sale" : ""
              }`}
            >
              {product.badge}
            </span>
          )}
          <img src={product.image} alt={product.name} />
        </div>

        <div className="vyro-stack-card__body">
          <p className="vyro-stack-card__num">0{index + 1}</p>
          <h3 className="vyro-stack-card__name">{product.name}</h3>
          <p className="vyro-stack-card__cat">{product.category}</p>
          <div className="vyro-stack-card__prices">
            <span className="vyro-stack-card__price">{formatINR(product.price)}</span>
            {product.mrp && (
              <span className="vyro-stack-card__mrp">{formatINR(product.mrp)}</span>
            )}
          </div>
        </div>
      </Link>
    </motion.article>
  );
}

export default function StackedShowcase({ id, title = "TRENDING NOW", products = [] }) {
  const trackRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const textX = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section
      id={id}
      ref={trackRef}
      className="vyro-stack"
      style={{ height: `${Math.max(200, products.length * 58)}vh` }}
    >
      <div className="vyro-stack__sticky">
        <div className="vyro-stack__bigtext" aria-hidden="true">
          {title}
        </div>

        <div className="vyro-stack__deck">
          {products.map((product, index) => (
            <StackCard
              key={product.id}
              product={product}
              index={index}
              total={products.length}
              progress={scrollYProgress}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
