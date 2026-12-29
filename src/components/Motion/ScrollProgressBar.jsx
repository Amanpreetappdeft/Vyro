"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import "./ScrollProgressBar.css";

export default function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="vyro-scroll-bar"
      style={{ scaleX }}
      aria-hidden="true"
    />
  );
}
