"use client";

import { motion } from "framer-motion";

const VARIANTS = {
  zoom: {
    hidden: { opacity: 0, scale: 0.88 },
    visible: { opacity: 1, scale: 1 },
  },
  "rise-zoom": {
    hidden: { opacity: 0, y: 110, scale: 0.84 },
    visible: { opacity: 1, y: 0, scale: 1 },
  },
  "slide-left": {
    hidden: { opacity: 0, x: -70, scale: 0.96 },
    visible: { opacity: 1, x: 0, scale: 1 },
  },
  "slide-right": {
    hidden: { opacity: 0, x: 70, scale: 0.96 },
    visible: { opacity: 1, x: 0, scale: 1 },
  },
  rise: {
    hidden: { opacity: 0, y: 60, scale: 0.95 },
    visible: { opacity: 1, y: 0, scale: 1 },
  },
  flip: {
    hidden: { opacity: 0, rotateX: 16, y: 40, scale: 0.94 },
    visible: { opacity: 1, rotateX: 0, y: 0, scale: 1 },
  },
};

export default function ScrollReveal({
  children,
  variant = "zoom",
  delay = 0,
  duration = 0.72,
}) {
  const chosen = VARIANTS[variant] || VARIANTS.zoom;

  return (
    <motion.div
      variants={chosen}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      style={{ willChange: "transform, opacity", perspective: 1000 }}
    >
      {children}
    </motion.div>
  );
}
