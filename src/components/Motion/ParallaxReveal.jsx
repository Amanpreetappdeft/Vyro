"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import "./ParallaxReveal.css";

export default function ParallaxReveal({ children }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });

  const clipPath = useTransform(
    scrollYProgress,
    [0, 1],
    ["inset(20% 4% 0% 4% round 16px)", "inset(0% 0% 0% 0% round 0px)"]
  );
  const y = useTransform(scrollYProgress, [0, 1], [100, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.88, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.35, 1], [0.35, 0.9, 1]);

  return (
    <div ref={ref} className="vyro-parallax-reveal">
      <motion.div
        className="vyro-parallax-reveal__inner"
        style={{ clipPath, y, scale, opacity }}
      >
        {children}
      </motion.div>
    </div>
  );
}
