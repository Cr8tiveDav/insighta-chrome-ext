"use client";

import { useState } from "react";
import InsightaLogo from "./InsightaLogo";
import styles from "../page.module.css";

const REPO_URL = "https://github.com/Cr8tiveDav/insighta-chrome-ext";

const NAV_ITEMS = [
  { href: "#demo", label: "Live Demo" },
  { href: "#features", label: "Features" },
  { href: "#architecture", label: "Architecture" },
  { href: "#install", label: "Install" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      {/* Desktop / Tablet Fixed Pill Navbar */}
      <header className={styles.navbarWrapper}>
        <div className={styles.navbarPill}>
          <a href="#" className={styles.brand}>
            <InsightaLogo size={24} className={styles.brandMark} />
            <span>Insighta</span>
          </a>

          <nav className={styles.navLinks} aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.navGithub}
          >
            GitHub
          </a>
        </div>
      </header>

      {/* Mobile-Only Floating Hamburger Button & Menu */}
      <button
        type="button"
        className={styles.mobileFloatingToggle}
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((prev) => !prev)}
      >
        {menuOpen ? (
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        ) : (
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="4" y1="7" x2="20" y2="7" />
            <line x1="4" y1="12" x2="20" y2="12" />
            <line x1="4" y1="17" x2="20" y2="17" />
          </svg>
        )}
      </button>

      {menuOpen && (
        <>
          <div
            className={styles.mobileBackdrop}
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
          />
          <nav className={styles.mobileMenu} aria-label="Mobile navigation">
            <a
              href="#"
              className={styles.mobileMenuBrand}
              onClick={() => setMenuOpen(false)}
            >
              <InsightaLogo size={22} className={styles.brandMark} />
              <span>Insighta</span>
            </a>
            <div className={styles.mobileMenuDivider} />
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={styles.mobileMenuLink}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href={REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.mobileMenuGithub}
              onClick={() => setMenuOpen(false)}
            >
              GitHub ↗
            </a>
          </nav>
        </>
      )}
    </>
  );
}
