"use client";

import { useEffect } from "react";

export function ScrollReveals() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const items = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (!items.length) return;

    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        target.setAttribute("data-reveal-state", "entered");
        observer.unobserve(target);
      }
    }, { threshold: 0.12 });

    function update() {
      observer.disconnect();
      for (const item of items) {
        if (!motion.matches) item.removeAttribute("data-reveal-state");
        else if (!item.hasAttribute("data-reveal-state") && item.getBoundingClientRect().top >= window.innerHeight) {
          item.setAttribute("data-reveal-state", "waiting");
          observer.observe(item);
        }
      }
    }

    update();
    motion.addEventListener("change", update);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", update);
      for (const item of items) item.removeAttribute("data-reveal-state");
    };
  }, []);

  return null;
}
