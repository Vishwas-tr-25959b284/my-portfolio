"use client";

import { Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";
import { portfolio } from "@/lib/portfolio";

const links = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Projects", "#projects"],
  ["Skills", "#skills"],
  ["Experience", "#experience"],
  ["Education", "#education"],
  ["Certifications", "#certifications"],
  ["Contact", "#contact"],
];

export function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [light, setLight] = useState(false);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("portfolio-theme-v1");
    const useLight = savedTheme === "light";
    document.documentElement.classList.toggle("theme-light", useLight);
    document.documentElement.classList.toggle("theme-dark", !useLight);
    const frame = window.requestAnimationFrame(() => setLight(useLight));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  function toggleTheme() {
    const nextLight = !light;
    setLight(nextLight);
    document.documentElement.classList.toggle("theme-light", nextLight);
    document.documentElement.classList.toggle("theme-dark", !nextLight);
    window.localStorage.setItem("portfolio-theme-v1", nextLight ? "light" : "dark");
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <nav className="nav-wrap" aria-label="Main navigation">
        <a className="wordmark" href="#home" onClick={closeMenu} aria-label={`${portfolio.name}, home`}>
          <span className="wordmark-mark">V</span>
          <span>vishwas<span className="wordmark-dot">.</span></span>
        </a>
        <div className={`nav-links${menuOpen ? " is-open" : ""}`} id="mobile-menu">
          {links.map(([label, href]) => (
            <a href={href} key={href} onClick={closeMenu}>
              {label}
            </a>
          ))}
          <a className="nav-resume" href="/Vishwas_TR_Resume_Updated.pdf" target="_blank" rel="noreferrer" onClick={closeMenu}>
            Resume <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="nav-actions">
          <button
            className="icon-button theme-toggle"
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${light ? "dark" : "light"} theme`}
            title={`Switch to ${light ? "dark" : "light"} theme`}
          >
            {light ? <Moon size={17} /> : <Sun size={17} />}
          </button>
          <button
            className="icon-button menu-toggle"
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </nav>
    </header>
  );
}
