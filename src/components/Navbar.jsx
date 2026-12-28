"use client";

import { useEffect, useRef, useState } from "react";
import { navLinks, siteMeta } from "@/data/content.js";
import { linkProps } from "@/lib/links";
import ThemeToggle from "./ThemeToggle";
import Magnetic from "./Magnetic";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeHref, setActiveHref] = useState(navLinks[0]?.href ?? "");
  const tabsRef = useRef(null);
  const tabRefs = useRef(new Map());
  const [activeTabStyle, setActiveTabStyle] = useState({ left: 0, width: 0 });

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.querySelector(link.href))
      .filter(Boolean);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveHref(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: "-20% 0px -55%", threshold: [0.05, 0.15, 0.35] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const tab = tabRefs.current.get(activeHref);
    const tabs = tabsRef.current;
    if (!tab || !tabs) return;

    const tabsRect = tabs.getBoundingClientRect();
    const tabRect = tab.getBoundingClientRect();
    setActiveTabStyle({
      left: tabRect.left - tabsRect.left,
      width: tabRect.width,
    });
  }, [activeHref]);

  // Lock page scrolling while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Close the menu with Escape or when entering desktop view.
  useEffect(() => {
    if (!isOpen) return;

    const mediaQuery = window.matchMedia("(min-width: 768px)");

    const handleKey = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    const handleResize = (event) => {
      if (event.matches) {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKey);
    mediaQuery.addEventListener("change", handleResize);

    return () => {
      window.removeEventListener("keydown", handleKey);
      mediaQuery.removeEventListener("change", handleResize);
    };
  }, [isOpen]);

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl">
      <nav
        className="container-page flex h-16 items-center justify-between md:h-20"
        aria-label="Primary"
      >
        <a
          href="#top"
          onClick={handleLinkClick}
          className="whitespace-nowrap font-mono text-[13px] font-medium uppercase tracking-widest2 text-ink"
        >
          {siteMeta.name}
        </a>

        {/* Desktop navigation */}
        <ul
          ref={tabsRef}
          className="nav-tabs hidden items-center md:flex"
          onMouseLeave={() => {
            const tab = tabRefs.current.get(activeHref);
            const tabs = tabsRef.current;
            if (!tab || !tabs) return;
            const tabsRect = tabs.getBoundingClientRect();
            const tabRect = tab.getBoundingClientRect();
            setActiveTabStyle({
              left: tabRect.left - tabsRect.left,
              width: tabRect.width,
            });
          }}
        >
          <span
            aria-hidden="true"
            className="nav-active-indicator"
            style={activeTabStyle}
          />
          {navLinks.map((link) => (
            <li key={link.href} className="relative z-10">
              <a
                ref={(node) => {
                  if (node) tabRefs.current.set(link.href, node);
                  else tabRefs.current.delete(link.href);
                }}
                href={link.href}
                onClick={() => setActiveHref(link.href)}
                onMouseEnter={(event) => {
                  const tab = event.currentTarget;
                  const tabsRect = tabsRef.current?.getBoundingClientRect();
                  const tabRect = tab.getBoundingClientRect();
                  if (tabsRect) {
                    setActiveTabStyle({
                      left: tabRect.left - tabsRect.left,
                      width: tabRect.width,
                    });
                  }
                }}
                onMouseMove={(event) => {
                  const rect = event.currentTarget.getBoundingClientRect();
                  event.currentTarget.style.setProperty(
                    "--spotlight-x",
                    `${event.clientX - rect.left}px`
                  );
                }}
                className={`nav-tab font-mono text-[12px] ${
                  activeHref === link.href ? "nav-tab-active text-ink" : "text-ink-soft"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <ThemeToggle />

          <Magnetic className="hidden md:inline-block">
            <a
              href={siteMeta.resumeHref}
              {...linkProps(siteMeta.resumeHref)}
              className="inline-flex rounded-full bg-ink px-5 py-2.5 font-mono text-[13px] font-medium text-paper transition-transform hover:-translate-y-0.5"
            >
              Resume
            </a>
          </Magnetic>

          {/* Mobile menu button */}
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line transition-colors hover:bg-ink/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink md:hidden"
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            onClick={() => setIsOpen((value) => !value)}
          >
            <span
              aria-hidden="true"
              className="relative block h-3 w-4"
            >
              <span
                className={`absolute left-0 top-0 h-[1.5px] w-4 bg-ink transition-transform ${
                  isOpen ? "translate-y-[5px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute bottom-0 left-0 h-[1.5px] w-4 bg-ink transition-transform ${
                  isOpen ? "-translate-y-[5px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile navigation */}
      <div
        id="mobile-menu"
        hidden={!isOpen}
        className="border-t border-line px-6 pb-8 pt-4 backdrop-blur-xl md:hidden"
      >
        <ul className="flex flex-col gap-1">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => {
                  setActiveHref(link.href);
                  handleLinkClick();
                }}
                className={`nav-mobile-tab block rounded-xl px-4 py-3 font-mono text-sm uppercase tracking-wide transition-all ${
                  activeHref === link.href
                    ? "bg-paper-sage text-ink"
                    : "text-ink-soft hover:bg-paper-sage/60 hover:text-ink"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <Magnetic className="mt-4 block">
          <a
            href={siteMeta.resumeHref}
            {...linkProps(siteMeta.resumeHref)}
            onClick={handleLinkClick}
            className="block rounded-full bg-ink px-5 py-3 text-center font-mono text-[13px] font-medium text-paper transition-transform hover:-translate-y-0.5"
          >
            Resume
          </a>
        </Magnetic>
      </div>
    </header>
  );
}
