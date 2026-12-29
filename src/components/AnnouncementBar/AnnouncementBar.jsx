"use client";

import { useEffect, useState } from "react";
import { ANNOUNCEMENTS } from "@/data/homeData";
import "./AnnouncementBar.css";

export default function AnnouncementBar() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="vyro-announcement" role="region" aria-label="Promotions">
      <div className="vyro-announcement__inner">
        <button
          type="button"
          className="vyro-announcement__arrow"
          onClick={() =>
            setIndex((prev) => (prev - 1 + ANNOUNCEMENTS.length) % ANNOUNCEMENTS.length)
          }
          aria-label="Previous announcement"
        >
          ‹
        </button>
        <p className="vyro-announcement__text">{ANNOUNCEMENTS[index]}</p>
        <button
          type="button"
          className="vyro-announcement__arrow"
          onClick={() => setIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length)}
          aria-label="Next announcement"
        >
          ›
        </button>
      </div>
    </div>
  );
}
