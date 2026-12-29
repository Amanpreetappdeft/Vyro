"use client";

import "./Footer.css";

const FOOTER_COLUMNS = [
  {
    title: "SUPPORT",
    links: [
      "Contact Us",
      "Promotions & Sale",
      "Track Order",
      "Shoe Care",
      "Return Policy",
      "Privacy Policy",
      "Terms & Conditions",
      "FAQs",
    ],
  },
  {
    title: "ABOUT",
    links: [
      "Company",
      "Corporate News",
      "Press Center",
      "Investors",
      "Sustainability",
      "Careers",
      "Store Locator",
      "VYRO Articles",
    ],
  },
  {
    title: "EXPLORE",
    links: [
      "New Arrivals",
      "Running Shoes",
      "Sneakers",
      "Motorsport",
      "Training & Gym",
      "Football",
      "VYRO App",
      "Gift Cards",
    ],
  },
];

export default function Footer() {
  return (
    <footer className="vyro-footer">
      <div className="vyro-footer__inner">
        <div className="vyro-footer__grid">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title} className="vyro-footer__col">
              <h3 className="vyro-footer__heading">{col.title}</h3>
              <ul className="vyro-footer__list">
                {col.links.map((label) => (
                  <li key={label}>
                    <a href="#" className="vyro-footer__link">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="vyro-footer__col">
            <h3 className="vyro-footer__heading">STAY UP TO DATE</h3>
            <p className="vyro-footer__desc">
              Sign up for early access to drops, exclusive offers, and VYRO stories.
            </p>
            <form
              className="vyro-footer__form"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                placeholder="Enter your email"
                aria-label="Email address"
                className="vyro-footer__input"
              />
              <button type="submit" className="vyro-footer__submit">
                JOIN
              </button>
            </form>

            <div className="vyro-footer__socials" aria-label="Social links">
              <a href="#" aria-label="Instagram" className="vyro-footer__social">IG</a>
              <a href="#" aria-label="YouTube" className="vyro-footer__social">YT</a>
              <a href="#" aria-label="X" className="vyro-footer__social">X</a>
              <a href="#" aria-label="Facebook" className="vyro-footer__social">FB</a>
            </div>
          </div>
        </div>

        <div className="vyro-footer__bottom">
          <div className="vyro-footer__region">
            <span className="vyro-footer__flag" aria-hidden="true">IN</span>
            <span>INDIA</span>
          </div>

          <p className="vyro-footer__copy">
            © VYRO India Ltd, 2026. All Rights Reserved.
          </p>

          <div className="vyro-footer__payments">
            <span>UPI</span>
            <span>VISA</span>
            <span>MASTERCARD</span>
            <span>RUPAY</span>
            <span>COD</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
