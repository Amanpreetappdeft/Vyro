"use client";

import { useEffect, useState } from "react";
import { motion, useSpring } from "framer-motion";
import "./CursorSpotlight.css";

export default function CursorSpotlight() {
  const [visible, setVisible] = useState(false);

  const springConfig = { stiffness: 220, damping: 28, mass: 0.4 };
  const x = useSpring(-200, springConfig);
  const y = useSpring(-200, springConfig);

  useEffect(() => {
    const handleMove = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
      if (!visible) setVisible(true);
    };
    const handleLeave = () => setVisible(false);

    window.addEventListener("pointermove", handleMove);
    document.addEventListener("mouseleave", handleLeave);
    return () => {
      window.removeEventListener("pointermove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [x, y, visible]);

  return (
    <motion.div
      className="vyro-cursor-glow"
      style={{ x, y, opacity: visible ? 1 : 0 }}
      aria-hidden="true"
    />
  );
}
