"use client";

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
  return (
    <section
      id={id}
      className={`vyro-hero vyro-hero--${align}`}
      style={{ background: fallbackGradient }}
    >
      <img
        src={image}
        alt={title}
        className="vyro-hero__bg"
        onError={(e) => {
          e.currentTarget.style.display = "none";
        }}
      />
      <div className="vyro-hero__scrim" aria-hidden="true" />

      <div className="vyro-hero__inner">
        <div className="vyro-hero__content">
          {eyebrow && <span className="vyro-hero__eyebrow">{eyebrow}</span>}
          <h1 className="vyro-hero__title">{title}</h1>
          {subtitle && <p className="vyro-hero__subtitle">{subtitle}</p>}

          <div className="vyro-hero__actions">
            {primaryCta && (
              <a href={primaryCta.href} className="vyro-hero__btn vyro-hero__btn--primary">
                {primaryCta.label}
              </a>
            )}
            {secondaryCta && (
              <a href={secondaryCta.href} className="vyro-hero__btn vyro-hero__btn--secondary">
                {secondaryCta.label}
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
