"use client";

import { useEffect, useRef } from "react";

/**
 * Custom hook that observes elements with `.reveal`, `.reveal-left`, `.reveal-right`,
 * or `.stagger-children` classes and adds `.revealed` when they enter the viewport.
 *
 * @param deps - Pass any value that changes when the observed content changes
 *               (e.g. active category or search query) so the observer re-runs
 *               and newly rendered elements are picked up.
 */
export function useScrollReveal(deps?: unknown) {
  const containerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const root = containerRef.current || document;

    // Reset previously revealed elements so newly rendered cards start hidden.
    const already = root.querySelectorAll(
      ".revealed"
    );
    already.forEach((el) => el.classList.remove("revealed"));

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
        threshold: 0.1,
        rootMargin: "0px 0px -20px 0px",
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deps]);

  return containerRef;
}
