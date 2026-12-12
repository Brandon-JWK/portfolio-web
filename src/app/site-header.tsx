"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const navigation = [
  { id: "projects", label: "Projects" },
  { id: "about", label: "About" },
  { id: "toolkit", label: "Toolkit" },
  { id: "connect", label: "Connect" },
];

export default function SiteHeader() {
  const path = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [current, setCurrent] = useState("");
  const header = useRef<HTMLElement>(null);
  const menuToggle = useRef<HTMLButtonElement>(null);
  const progress = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sections = navigation.map(({ id }) => document.getElementById(id));
    let frame = 0;
    let active: string | undefined;

    function updatePagePosition() {
      frame = 0;
      const range = document.documentElement.scrollHeight - window.innerHeight;
      const position = range > 0 ? Math.min(1, Math.max(0, window.scrollY / range)) : 0;
      if (progress.current) progress.current.style.transform = `scaleX(${position})`;

      const marker = Math.max(window.innerHeight * 0.32, 112);
      const visible = sections.findLast((section) => section && section.getBoundingClientRect().top <= marker);
      const next = position > 0.995 && sections.every(Boolean) ? "connect" : (visible?.id ?? "");
      if (next !== active) {
        active = next;
        setCurrent(next);
      }
    }

    function scheduleUpdate() {
      if (!frame) frame = requestAnimationFrame(updatePagePosition);
    }

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [path]);

  useEffect(() => {
    if (!menuOpen) return;

    function dismissWithEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      menuToggle.current?.focus();
    }

    function dismissOutside(event: PointerEvent) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setMenuOpen(false);
    }

    document.addEventListener("keydown", dismissWithEscape);
    document.addEventListener("pointerdown", dismissOutside);
    return () => {
      document.removeEventListener("keydown", dismissWithEscape);
      document.removeEventListener("pointerdown", dismissOutside);
    };
  }, [menuOpen]);

  return (
    <header className="site-header" ref={header}>
      <div className="shell header-inner">
        <Link className="wordmark" href="/" onClick={() => setMenuOpen(false)} aria-label="Brandon Kwan, portfolio home">
          <span className="wordmark-icon" aria-hidden="true">BK</span>
          <span>Brandon Kwan</span>
        </Link>
        <button
          className="menu-toggle"
          type="button"
          ref={menuToggle}
          aria-expanded={menuOpen}
          aria-controls="site-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span>{menuOpen ? "Close" : "Menu"}</span>
          <span className="menu-symbol" aria-hidden="true"><i /><i /></span>
        </button>
        <nav className="site-nav" id="site-navigation" data-open={menuOpen} aria-label="Main navigation">
          {navigation.map(({ id, label }) => (
            <Link
              key={id}
              href={`/#${id}`}
              aria-current={path === "/" && current === id ? "location" : undefined}
              onClick={() => {
                if (menuOpen) setMenuOpen(false);
              }}
            >{label}</Link>
          ))}
        </nav>
      </div>
      <div className="scroll-progress" aria-hidden="true" ref={progress} />
    </header>
  );
}
