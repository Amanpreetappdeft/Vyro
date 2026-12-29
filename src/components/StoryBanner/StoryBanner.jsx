"use client";

import "./StoryBanner.css";

export default function StoryBanner({
  id,
  eyebrow,
  title,
  subtitle,
  image,
  fallbackGradient,
  primaryCta,
}) {
  return (
    <section
      id={id}
      className="vyro-story"
      style={{ background: fallbackGradient }}
    >
      <img
        src={image}
        alt={title}
        className="vyro-story__bg"
        onError={(e) => {
          e.currentTarget.style.display = "none";
        }}
      />
      <div className="vyro-story__scrim" aria-hidden="true" />
      <div className="vyro-story__inner">
        {eyebrow && <span className="vyro-story__eyebrow">{eyebrow}</span>}
        <h2 className="vyro-story__title">{title}</h2>
        {subtitle && <p className="vyro-story__subtitle">{subtitle}</p>}
        {primaryCta && (
          <a href={primaryCta.href} className="vyro-story__btn">
            {primaryCta.label}
          </a>
        )}
      </div>
    </section>
  );
}
