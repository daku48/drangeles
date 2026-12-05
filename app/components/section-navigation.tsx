"use client";

import { useEffect, useRef, useState } from "react";

const navigationItems = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Contact" },
] as const;

export default function SectionNavigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    firstLinkRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <nav className="nav page-wrap" aria-label="Main navigation">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <a className="nav-brand" href="#home" aria-label="Dirke Angeles, home">
        <span className="nav-mark" aria-hidden="true">
          D
        </span>
        <span>
          Dirke <strong>Angeles</strong>
        </span>
      </a>

      <button
        className="nav-toggle"
        type="button"
        ref={menuButtonRef}
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen((isOpen) => !isOpen)}
      >
        <span aria-hidden="true" className="nav-toggle-lines">
          <span />
          <span />
        </span>
      </button>

      <ul
        className={`nav-links${menuOpen ? " is-open" : ""}`}
        id="primary-navigation"
      >
        {navigationItems.map(({ id, label }, index) => (
          <li key={id}>
            <a
              className="nav-link"
              href={`#${id}`}
              ref={index === 0 ? firstLinkRef : undefined}
              onClick={() => setMenuOpen(false)}
            >
              <span className="nav-link-index" aria-hidden="true">
                {`0${index + 1}`}
              </span>
              {label}
            </a>
          </li>
        ))}
      </ul>

      <a className="nav-contact" href="#contact">
        Contact <span aria-hidden="true">↗</span>
      </a>
    </nav>
  );
}
