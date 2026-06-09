"use client";

import { useEffect, useRef } from "react";

/**
 * Custom hook that observes elements with `.reveal`, `.reveal-left`, `.reveal-right`,
 * or `.stagger-children` classes and adds `.revealed` when they enter the viewport.
 */
export function useScrollReveal() {
  const containerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const root = containerRef.current || document;

    const elements = root.querySelectorAll(
      ".reveal, .reveal-left, .reveal-right, .stagger-children"
    );

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return containerRef;
}
