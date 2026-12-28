"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "portfolio-theme";
const THEME_COLORS = { light: "#ffffff", dark: "#111714" };

function applyTheme(theme) {
  const root = document.documentElement;
  root.classList.toggle("dark", theme === "dark");
  root.style.colorScheme = theme;
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", THEME_COLORS[theme]);
}

/**
 * The initial theme is applied by an inline script in <head> before first
 * paint (see layout.js), so there is no flash. This button only toggles it.
 * Icons are swapped with CSS (`dark:` variants), so server and client markup
 * always match.
 */
export default function ThemeToggle({ className = "" }) {
  const [theme, setTheme] = useState(null);

  useEffect(() => {
    setTheme(document.documentElement.classList.contains("dark") ? "dark" : "light");
  }, []);

  const toggleTheme = () => {
    const current = document.documentElement.classList.contains("dark") ? "dark" : "light";
    const next = current === "dark" ? "light" : "dark";

    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* storage unavailable (private mode): theme still applies for this visit */
    }

    applyTheme(next);
    setTheme(next);
  };

  const label = theme
    ? `Switch to ${theme === "dark" ? "light" : "dark"} mode`
    : "Toggle color theme";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={`relative flex h-8 w-16 items-center rounded-full border border-line bg-paper-sage p-1 text-ink transition-colors hover:border-forest/50 ${className}`}
      aria-label={label}
      title={label}
      aria-pressed={theme === "dark"}
    >
      <span className="flex w-full items-center justify-between px-1.5" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-3.5 w-3.5 text-forest">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
        </svg>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-3.5 w-3.5 text-ink-muted">
          <path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z" />
        </svg>
      </span>
      <span
        aria-hidden="true"
        className={`theme-toggle-knob absolute left-[3px] top-[3px] h-6 w-6 rounded-full bg-paper shadow-[0_2px_8px_rgba(20,21,26,0.18)] dark:bg-forest-light ${
          theme === "dark" ? "translate-x-8" : "translate-x-0"
        }`}
      />
    </button>
  );
}
