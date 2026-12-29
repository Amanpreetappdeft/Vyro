"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import "./HeroSlider.css";

const DEFAULT_SLIDES = [
  {
    id: "slide-1",
    eyebrow: "VYRO OUTERWEAR",
    title: "STEALTH BOMBERS",
    subtitle:
      "Minimalist matte-finish leather bomber jackets with brushed metal hardware and quilted lining.",
    image:
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=1800&q=85",
    fallback: "linear-gradient(135deg, #0a0a0a 0%, #262626 50%, #450a0a 100%)",
    primaryCta: { label: "SHOP JACKETS", href: "/shop?category=Jackets" },
    secondaryCta: { label: "VIEW BOMBER", href: "/product/p3" },
  },
  {
    id: "slide-2",
    eyebrow: "VYRO AW'26",
    title: "BUILT TO STAND OUT.",
    subtitle:
      "Heavyweight 280 GSM cotton tees, structured overshirts, and utility cargos tailored for modern menswear.",
    image:
      "https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&w=1800&q=85",
    fallback: "linear-gradient(135deg, #0b0b0b 0%, #27272a 55%, #111111 100%)",
    primaryCta: { label: "SHOP NEW DROP", href: "/shop?collection=new" },
    secondaryCta: { label: "SHOP TEES", href: "/shop?category=Tees" },
  },
  {
    id: "slide-3",
    eyebrow: "SMART CASUAL",
    title: "ELEVATED LAYERS",
    subtitle:
      "Crisp oxford shirts and structured overshirts tailored in a modern relaxed cut.",
    image:
      "https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?auto=format&fit=crop&w=1800&q=85",
    fallback: "linear-gradient(120deg, #1c1917 0%, #44403c 50%, #0c0a09 100%)",
    primaryCta: { label: "SHOP SHIRTS", href: "/shop?category=Shirts" },
    secondaryCta: { label: "VIEW ALL", href: "/shop" },
  },
];

const SLIDE_DURATION_MS = 4500;

export default function HeroSlider({ slides = DEFAULT_SLIDES }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, SLIDE_DURATION_MS);
    return () => clearInterval(timer);
  }, [slides.length]);

  const goPrev = () => setIndex((prev) => (prev - 1 + slides.length) % slides.length);
  const goNext = () => setIndex((prev) => (prev + 1) % slides.length);

  return (
    <section className="vyro-slider" aria-label="Featured campaigns">
      {slides.map((slide, i) => {
        const isActive = i === index;
        return (
          <motion.div
            key={slide.id}
            className="vyro-slider__slide"
            style={{
              background: slide.fallback,
              zIndex: isActive ? 2 : 1,
              pointerEvents: isActive ? "auto" : "none",
            }}
            initial={false}
            animate={{
              opacity: isActive ? 1 : 0,
              scale: isActive ? 1 : 1.04,
            }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden={!isActive}
          >
            <motion.img
              src={slide.image}
              alt={slide.title}
              className="vyro-slider__img"
              loading="eager"
              initial={false}
              animate={{ scale: isActive ? 1.0 : 1.16 }}
              transition={{ duration: isActive ? 4.5 : 0.8, ease: "easeOut" }}
            />
            <div className="vyro-slider__scrim" aria-hidden="true" />

            <div className="vyro-slider__inner">
              <div className="vyro-slider__content">
                <motion.span
                  className="vyro-slider__eyebrow"
                  initial={false}
                  animate={{ opacity: isActive ? 1 : 0, x: isActive ? 0 : -24 }}
                  transition={{ duration: 0.45, delay: isActive ? 0.15 : 0 }}
                >
                  {slide.eyebrow}
                </motion.span>
                <motion.h1
                  className="vyro-slider__title"
                  initial={false}
                  animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 28 }}
                  transition={{ duration: 0.55, delay: isActive ? 0.22 : 0 }}
                >
                  {slide.title}
                </motion.h1>
                <motion.p
                  className="vyro-slider__subtitle"
                  initial={false}
                  animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 18 }}
                  transition={{ duration: 0.5, delay: isActive ? 0.32 : 0 }}
                >
                  {slide.subtitle}
                </motion.p>

                <motion.div
                  className="vyro-slider__actions"
                  initial={false}
                  animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 16 }}
                  transition={{ duration: 0.45, delay: isActive ? 0.4 : 0 }}
                >
                  <motion.a
                    href={slide.primaryCta.href}
                    className="vyro-slider__btn vyro-slider__btn--primary"
                    whileHover={{ scale: 1.07, y: -2 }}
                    whileTap={{ scale: 0.94 }}
                  >
                    {slide.primaryCta.label}
                  </motion.a>
                  <motion.a
                    href={slide.secondaryCta.href}
                    className="vyro-slider__btn vyro-slider__btn--secondary"
                    whileHover={{ scale: 1.07, y: -2 }}
                    whileTap={{ scale: 0.94 }}
                  >
                    {slide.secondaryCta.label}
                  </motion.a>
                </motion.div>
              </div>
            </div>
          </motion.div>
        );
      })}

      <div className="vyro-slider__controls">
        <div className="vyro-slider__bars">
          {slides.map((slide, i) => (
            <button
              key={slide.id}
              type="button"
              className={`vyro-slider__bar ${i === index ? "is-active" : ""}`}
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => setIndex(i)}
            >
              {i === index && (
                <motion.span
                  key={`bar-${index}`}
                  className="vyro-slider__bar-fill"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: SLIDE_DURATION_MS / 1000, ease: "linear" }}
                />
              )}
            </button>
          ))}
        </div>

        <div className="vyro-slider__meta">
          <span className="vyro-slider__counter">
            0{index + 1} / 0{slides.length}
          </span>
          <div className="vyro-slider__arrows">
            <button type="button" onClick={goPrev} aria-label="Previous slide">
              ‹
            </button>
            <button type="button" onClick={goNext} aria-label="Next slide">
              ›
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
