"use client";

import { useRef } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import "./StoryBanner.css";

export default function StoryBanner({
  id,
  eyebrow,
  title,
  subtitle,
  image,
  primaryCta,
}) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const textX = useTransform(scrollYProgress, [0, 1], ["-18%", "18%"]);
  const productScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.78, 1.05, 1.12]);
  const productY = useTransform(scrollYProgress, [0, 0.55], [90, 0]);
  const starRotate = useTransform(scrollYProgress, [0, 1], [0, 180]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 160, damping: 22 });
  const smoothY = useSpring(mouseY, { stiffness: 160, damping: 22 });

  const handleMove = (e) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(((e.clientX - rect.left) / rect.width - 0.5) * 34);
    mouseY.set(((e.clientY - rect.top) / rect.height - 0.5) * 24);
  };

  const handleLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      ref={ref}
      id={id}
      className="vyro-story"
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <div className="vyro-story__halftone" aria-hidden="true" />

      <motion.div
        className="vyro-story__bigtext"
        style={{ x: textX }}
        aria-hidden="true"
      >
        {title} • {title}
      </motion.div>

      <motion.div
        className="vyro-story__star"
        style={{ rotate: starRotate, x: smoothX, y: smoothY }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M50 0C52.5 31 69 47.5 100 50C69 52.5 52.5 69 50 100C47.5 69 31 52.5 0 50C31 47.5 47.5 31 50 0Z"
            fill="#ae946d"
            fillOpacity="0.88"
          />
        </svg>
      </motion.div>

      <motion.img
        src={image}
        alt={title}
        className="vyro-story__product"
        style={{
          scale: productScale,
          y: productY,
          x: smoothX,
        }}
        onError={(e) => {
          e.currentTarget.style.display = "none";
        }}
      />

      <div className="vyro-story__inner">
        {eyebrow && <span className="vyro-story__eyebrow">{eyebrow}</span>}
        <h2 className="vyro-story__title">{title}</h2>
        {subtitle && <p className="vyro-story__subtitle">{subtitle}</p>}
        {primaryCta && (
          <motion.a
            href={primaryCta.href}
            className="vyro-story__btn"
            whileHover={{ scale: 1.08, y: -3 }}
            whileTap={{ scale: 0.94 }}
            transition={{ type: "spring", stiffness: 420, damping: 16 }}
          >
            {primaryCta.label}
          </motion.a>
        )}
      </div>
    </section>
  );
}
