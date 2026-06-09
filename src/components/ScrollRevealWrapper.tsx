"use client";

import { useScrollReveal } from "@/hooks/useScrollReveal";

interface Props {
  children: React.ReactNode;
  className?: string;
}

/**
 * Thin client wrapper that attaches the IntersectionObserver scroll-reveal
 * hook to its container. All child content can be server-rendered; only
 * this small component ships client-side JS.
 */
export function ScrollRevealWrapper({ children, className }: Props) {
  const containerRef = useScrollReveal();

  return (
    <div ref={containerRef as React.RefObject<HTMLDivElement>} className={className}>
      {children}
    </div>
  );
}
