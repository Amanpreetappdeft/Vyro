"use client";

import "./support.css";

const FAQS = [
  {
    q: "How long does delivery take?",
    a: "Standard orders arrive within 3–5 business days across most metro cities in India.",
  },
  {
    q: "What is your return policy?",
    a: "Unused products in original packaging can be returned within 14 days of delivery for a full refund.",
  },
  {
    q: "Do you offer Cash on Delivery?",
    a: "Yes, COD is available alongside UPI, Visa, Mastercard, and RuPay prepaid options.",
  },
];

export default function SupportPage() {
  return (
    <div className="vyro-support">
      <div className="vyro-container vyro-support__grid">
        <div>
          <span className="vyro-support__eyebrow">CUSTOMER CARE</span>
          <h1 className="vyro-support__title">HOW CAN WE HELP?</h1>

          <div className="vyro-support__faqs">
            {FAQS.map((item) => (
              <div key={item.q} className="vyro-support__faq">
                <h2>{item.q}</h2>
                <p>{item.a}</p>
              </div>
            ))}
          </div>
        </div>

        <form className="vyro-support__form" onSubmit={(e) => e.preventDefault()}>
          <h2>SEND US A MESSAGE</h2>
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea rows="4" placeholder="How can we assist you?" required />
          <button type="submit">SUBMIT</button>
        </form>
      </div>
    </div>
  );
}
