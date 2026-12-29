"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import "./HeroBanner.css";

export default function HeroBanner({
  id,
  eyebrow,
  title,
  subtitle,
  image,
  fallbackGradient,
  align = "left",
  primaryCta,
  secondaryCta,
}) {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Silky Locomotive-style damped scroll progress
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    mass: 0.35,
  });

  // Multi-speed depth layers
  const bgY = useTransform(smoothProgress, [0, 1], ["-14%", "16%"]);
  const bgScale = useTransform(smoothProgress, [0, 1], [1.06, 1.2]);
  const eyebrowY = useTransform(smoothProgress, [0, 1], [48, -56]);
  const titleY = useTransform(smoothProgress, [0, 1], [32, -36]);
  const subtitleY = useTransform(smoothProgress, [0, 1], [16, -16]);
  const actionsY = useTransform(smoothProgress, [0, 1], [6, 26]);

  return (
    <section
      ref={ref}
      id={id}
      className={`vyro-hero vyro-hero--${align}`}
      style={{ background: fallbackGradient }}
    >
      <motion.img
        src={image}
        alt={title}
        className="vyro-hero__bg"
        style={{ y: bgY, scale: bgScale }}
        onError={(e) => {
          e.currentTarget.style.display = "none";
        }}
      />
      <div className="vyro-hero__scrim" aria-hidden="true" />

      <div className="vyro-hero__inner">
        <div className="vyro-hero__content">
          {eyebrow && (
            <motion.span className="vyro-hero__eyebrow" style={{ y: eyebrowY }}>
              {eyebrow}
            </motion.span>
          )}
          <motion.h1 className="vyro-hero__title" style={{ y: titleY }}>
            {title}
          </motion.h1>
          {subtitle && (
            <motion.p className="vyro-hero__subtitle" style={{ y: subtitleY }}>
              {subtitle}
            </motion.p>
          )}

          <motion.div className="vyro-hero__actions" style={{ y: actionsY }}>
            {primaryCta && (
              <motion.a
                href={primaryCta.href}
                className="vyro-hero__btn vyro-hero__btn--primary"
                whileHover={{ scale: 1.07, y: -3, boxShadow: "0 14px 28px rgba(0,0,0,0.35)" }}
                whileTap={{ scale: 0.93 }}
                transition={{ type: "spring", stiffness: 420, damping: 16 }}
              >
                {primaryCta.label}
              </motion.a>
            )}
            {secondaryCta && (
              <motion.a
                href={secondaryCta.href}
                className="vyro-hero__btn vyro-hero__btn--secondary"
                whileHover={{ scale: 1.07, y: -3 }}
                whileTap={{ scale: 0.93 }}
                transition={{ type: "spring", stiffness: 420, damping: 16 }}
              >
                {secondaryCta.label}
              </motion.a>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
