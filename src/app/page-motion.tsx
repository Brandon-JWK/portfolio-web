"use client";

import { useEffect } from "react";

export default function PageMotion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ isIntersecting, target }) => {
          if (!isIntersecting) return;
          target.classList.add("revealed");
          observer.unobserve(target);
        });
      },
      { rootMargin: "0px 0px -6% 0px" },
    );
    document.querySelectorAll("[data-reveal]:not(.revealed)").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return null;
}
