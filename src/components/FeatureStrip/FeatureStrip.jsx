import "./FeatureStrip.css";

export default function FeatureStrip({ items = [] }) {
  return (
    <section className="vyro-features">
      <div className="vyro-container">
        <div className="vyro-features__grid">
          {items.map((item) => (
            <div key={item.title} className="vyro-features__item">
              <h3 className="vyro-features__title">{item.title}</h3>
              <p className="vyro-features__desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
