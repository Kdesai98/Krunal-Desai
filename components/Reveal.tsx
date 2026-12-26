"use client";

import { useEffect } from "react";

export function animatePhotos() {
  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("risen");
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.04 });
  const targets = document.querySelectorAll(".field [data-rise]");
  targets.forEach(el => {
    el.classList.add("rising");
    observer.observe(el);
  });
  return () => {
    observer.disconnect();
    targets.forEach(el => el.classList.remove("rising", "risen"));
  };
}

export default function Reveal() {
  useEffect(animatePhotos, []);
  return null;
}
