"use client";

import { useEffect, useRef, useState } from "react";

const sectionLinks = [
  { label: "Home", href: "#top" },
  { label: "About Me", href: "#about" },
  { label: "Brands & Ventures", href: "#brands" },
  { label: "Skills", href: "#skills" },
  { label: "Goals & Vision", href: "#goals" },
  { label: "Currently Learning", href: "#learning" },
  { label: "Life & Interests", href: "#life" },
  { label: "Education + Contact", href: "#contact" },
  { label: "Footer", href: "#footer" },
];

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const navigationRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;

      setIsOpen(false);
      menuButtonRef.current?.focus();
    };

    const closeOnOutsideClick = (event: PointerEvent) => {
      if (!navigationRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOnOutsideClick);

    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOnOutsideClick);
    };
  }, [isOpen]);

  return (
    <nav
      ref={navigationRef}
      className="navigation"
      aria-label="Primary navigation"
    >
      <div className="navigation__bar">
        <a className="navigation__block navigation__brand" href="#top">
          AK
          <span className="sr-only">Awais Khan — back to top</span>
        </a>
        <button
          ref={menuButtonRef}
          className="navigation__block navigation__menu-button"
          type="button"
          aria-expanded={isOpen}
          aria-controls="navigation-menu"
          onClick={() => setIsOpen((open) => !open)}
        >
          <span className="navigation__menu-icon" aria-hidden="true">
            <span />
            <span />
          </span>
          Menu
        </button>
        <a
          className="navigation__block navigation__github"
          href="https://github.com/28awaiskhan"
          target="_blank"
          rel="noreferrer"
        >
          GitHub
        </a>
        <a className="navigation__block navigation__connect" href="#contact">
          Connect
        </a>
      </div>

      <div
        id="navigation-menu"
        className="navigation__panel"
        hidden={!isOpen}
      >
        <ul className="navigation__links">
          {sectionLinks.map((link, index) => (
            <li key={link.href} style={{ "--link-index": index } as React.CSSProperties}>
              <a href={link.href} onClick={() => setIsOpen(false)}>
                <span aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
