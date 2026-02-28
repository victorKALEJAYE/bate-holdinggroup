// src/components/Header.tsx
import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

export const Header: React.FC = () => {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const linkClass = (path: string) =>
    location.pathname === path ? "active" : "";

  const closeMobile = () => setMobileOpen(false);

  return (
    <>
      <header className="header">
        <div className="header-inner">
          <Link
            to="/"
            className="header-brand"
            onClick={() => setMobileOpen(false)}
          >
            <span className="header-logo-box" />
            <span>Bates Holding</span>
          </Link>

          {/* Desktop nav */}
          <nav className="header-nav">
            <Link to="/" className={linkClass("/")}>
              Home
            </Link>
            <Link to="/services" className={linkClass("/services")}>
              Services
            </Link>
            <Link to="/portfolio" className={linkClass("/portfolio")}>
              Portfolio
            </Link>
            <a href="#contact">Contact</a>
          </nav>

          <a href="#contact" className="header-contact-desktop">
            Contact
          </a>

          {/* Mobile hamburger */}
          <button
            type="button"
            className="header-hamburger"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            <span
              style={{
                width: 16,
                height: 2,
                backgroundColor: "#4b5563",
                borderRadius: 999,
                position: "relative",
              }}
            >
              <span
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  top: -5,
                  height: 2,
                  backgroundColor: "#4b5563",
                  borderRadius: 999,
                }}
              />
              <span
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  top: 5,
                  height: 2,
                  backgroundColor: "#4b5563",
                  borderRadius: 999,
                }}
              />
            </span>
          </button>
        </div>
      </header>

      {/* Backdrop */}
      {mobileOpen && (
        <div className="header-mobile-backdrop" onClick={closeMobile} />
      )}

      {/* Sliding panel */}
      <div
        className={
          "header-mobile-menu" +
          (mobileOpen ? " header-mobile-menu-open" : "")
        }
      >
        <div className="header-mobile-inner">
          <Link to="/" className={linkClass("/")} onClick={closeMobile}>
            Home
          </Link>
          <Link
            to="/services"
            className={linkClass("/services")}
            onClick={closeMobile}
          >
            Services
          </Link>
          <Link
            to="/portfolio"
            className={linkClass("/portfolio")}
            onClick={closeMobile}
          >
            Portfolio
          </Link>
          <a href="#contact" onClick={closeMobile}>
            Contact
          </a>
        </div>
      </div>
    </>
  );
};
