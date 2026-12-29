"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { MEGA_MENU_DATA } from "@/data/megaMenuData";
import MegaMenu from "./MegaMenu";
import "./Header.css";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeMega, setActiveMega] = useState(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setActiveMega(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const currentItem = MEGA_MENU_DATA.find((item) => item.id === activeMega) || null;

  return (
    <header
      className="vyro-header"
      onMouseLeave={() => setActiveMega(null)}
    >
      <div className="vyro-header__inner">
        <div className="vyro-header__left">
          <button
            type="button"
            className="vyro-header__burger"
            aria-label="Toggle navigation menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span />
            <span />
            <span />
          </button>

          <Link href="/" className="vyro-header__logo" aria-label="VYRO Home">
            <svg
              width="28"
              height="28"
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path d="M4 6L16 26L28 6H22.2L16 16.8L9.8 6H4Z" fill="currentColor" />
              <path d="M13 6L16 11.2L19 6H13Z" fill="#c8102e" />
            </svg>
            <span>VYRO</span>
          </Link>

          <nav className="vyro-header__nav" aria-label="Main navigation">
            {MEGA_MENU_DATA.map((link) => (
              <Link
                key={link.id}
                href={link.href}
                className={`vyro-header__link ${link.highlight ? "vyro-header__link--sale" : ""} ${
                  activeMega === link.id ? "is-open" : ""
                }`}
                onMouseEnter={() => setActiveMega(link.id)}
                onFocus={() => setActiveMega(link.id)}
                onClick={() => setActiveMega(null)}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="vyro-header__right">
          <Link href="/shop" className="vyro-header__search" aria-label="Search">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <span>SEARCH</span>
          </Link>

          <Link href="/wishlist" className="vyro-header__icon" aria-label="Wishlist">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </Link>

          <Link href="/cart" className="vyro-header__icon vyro-header__cart" aria-label="Shopping cart">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            <span className="vyro-header__badge">2</span>
          </Link>

          <Link href="/account" className="vyro-header__icon" aria-label="Account">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </Link>
        </div>
      </div>

      <MegaMenu item={currentItem} onClose={() => setActiveMega(null)} />

      {menuOpen && (
        <div className="vyro-header__mobile-menu">
          {MEGA_MENU_DATA.map((link) => (
            <Link
              key={link.id}
              href={link.href}
              className={`vyro-header__mobile-link ${link.highlight ? "vyro-header__link--sale" : ""}`}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
