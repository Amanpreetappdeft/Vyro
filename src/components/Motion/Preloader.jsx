"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import "./Preloader.css";

export default function Preloader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="vyro-preloader"
          initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
          transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
          aria-hidden="true"
        >
          <div className="vyro-preloader__content">
            <motion.svg
              width="58"
              height="58"
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              initial={{ scale: 0.5, opacity: 0, rotate: -15 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <path d="M4 6L16 26L28 6H22.2L16 16.8L9.8 6H4Z" fill="#ffffff" />
              <path d="M13 6L16 11.2L19 6H13Z" fill="#c8102e" />
            </motion.svg>

            <motion.span
              className="vyro-preloader__brand"
              initial={{ opacity: 0, letterSpacing: "0.5em", y: 12 }}
              animate={{ opacity: 1, letterSpacing: "0.22em", y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            >
              VYRO
            </motion.span>

            <div className="vyro-preloader__track">
              <motion.div
                className="vyro-preloader__bar"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.15, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
