"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import "./EditorialFooterBanner.css";

export default function EditorialFooterBanner() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const bgTextX = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const lineScale = useTransform(scrollYProgress, [0.1, 0.55], [0, 1]);
  const titleY = useTransform(scrollYProgress, [0, 0.6], [70, 0]);
  const titleOpacity = useTransform(scrollYProgress, [0.05, 0.5], [0, 1]);

  return (
    <section ref={ref} className="vyro-editorial">
      <motion.div
        className="vyro-editorial__watermark"
        style={{ x: bgTextX }}
        aria-hidden="true"
      >
        VYRO • MOTION • CRAFT
      </motion.div>

      <div className="vyro-editorial__inner">
        <motion.div
          className="vyro-editorial__rule"
          style={{ scaleX: lineScale }}
          aria-hidden="true"
        />

        <motion.p
          className="vyro-editorial__eyebrow"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          THE ART OF PERFORMANCE
        </motion.p>

        <div className="vyro-editorial__mask">
          <motion.h2
            className="vyro-editorial__title"
            style={{ y: titleY, opacity: titleOpacity }}
          >
            SCULPTED FOR
            <br />
            PURE VELOCITY.
          </motion.h2>
        </div>

        <motion.div
          className="vyro-editorial__actions"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div whileHover={{ scale: 1.06, y: -2 }} whileTap={{ scale: 0.94 }}>
            <Link href="/shop" className="vyro-editorial__btn vyro-editorial__btn--primary">
              EXPLORE COLLECTION
            </Link>
          </motion.div>
          <motion.div whileHover={{ scale: 1.06, y: -2 }} whileTap={{ scale: 0.94 }}>
            <Link href="/about" className="vyro-editorial__btn vyro-editorial__btn--ghost">
              OUR STORY
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
