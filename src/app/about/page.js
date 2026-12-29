import Link from "next/link";
import "./about.css";

export default function AboutPage() {
  return (
    <div className="vyro-about">
      <section className="vyro-about__hero">
        <div className="vyro-container">
          <span className="vyro-about__eyebrow">OUR STORY</span>
          <h1 className="vyro-about__title">ENGINEERED FOR FORWARD MOTION.</h1>
          <p className="vyro-about__lead">
            VYRO blends athletic engineering with bold street culture—crafted for runners, creators, and everyday movers across India.
          </p>
        </div>
      </section>

      <section className="vyro-container vyro-about__stats">
        <div className="vyro-about__stat">
          <strong>18,000+</strong>
          <span>Pin codes delivered across India</span>
        </div>
        <div className="vyro-about__stat">
          <strong>100%</strong>
          <span>Authentic performance gear</span>
        </div>
        <div className="vyro-about__stat">
          <strong>14 Days</strong>
          <span>Easy hassle-free returns</span>
        </div>
      </section>

      <section className="vyro-container vyro-about__cta-box">
        <h2>Ready to move?</h2>
        <Link href="/shop" className="vyro-about__cta">
          EXPLORE THE COLLECTION
        </Link>
      </section>
    </div>
  );
}
