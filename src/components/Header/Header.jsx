"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import classes from "./Header.module.css";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Lock body scroll and disable interactions when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
      document.body.style.userSelect = "none";
    } else {
      document.body.style.overflow = "unset";
      document.body.style.userSelect = "unset";
    }

    // Cleanup function
    return () => {
      document.body.style.overflow = "unset";
      document.body.style.userSelect = "unset";
    };
  }, [isMenuOpen]);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <header className={classes.header}>
      <div className={classes.container}>
        {/* Toggle Button - High z-index to stay on top */}
        <button
          className={classes.menuButton}
          onClick={toggleMenu}
          aria-label="Toggle Menu"
        >
          {isMenuOpen ? <X size={30} /> : <Menu size={30} />}
        </button>

        {/* Mobile & Desktop Navigation */}
        <nav className={`${classes.nav} ${isMenuOpen ? classes.navOpen : ""}`}>
          <a href="https://motorssooq.com/en" className={classes.navLink}>
            الرئيسية
          </a>
          <a
            href="https://motorssooq.com/en/all-ads"
            target="_blank"
            rel="noopener noreferrer"
            className={classes.navLink}
          >
            السيارات
          </a>
          <a
            href="https://motorssooq.com/en/auctions"
            target="_blank"
            rel="noopener noreferrer"
            className={classes.navLink}
          >
            المزادات
          </a>
          <a
            href="https://motorssooq.com/en/add-ad"
            target="_blank"
            rel="noopener noreferrer"
            className={`${classes.navLink} ${classes.sellButton}`}
          >
            بيع سيارتك
          </a>
        </nav>

        {/* Brand Logo */}
        <div className={classes.logoWrapper}>
          <img
            src="/logo-colored.svg"
            alt="MOTORS Logo"
            className={classes.logo}
          />
        </div>
      </div>

      {/* Stylish Blur Overlay - Triggers when menu is open */}
      {isMenuOpen && (
        <div className={classes.blurOverlay} onClick={toggleMenu} />
      )}
    </header>
  );
}
