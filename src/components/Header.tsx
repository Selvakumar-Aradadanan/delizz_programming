"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS, RESTAURANT } from "@/lib/constants";
import { useCart } from "@/context/cart";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { cartCount, openCart } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-cream/95 backdrop-blur-md shadow-md py-3"
          : "bg-transparent py-5"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-5 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex flex-col group" aria-label="Delizz Restaurant Home">
          <span
            className={`font-heading text-2xl lg:text-[1.7rem] font-bold tracking-tight transition-colors duration-300 ${
              isScrolled ? "text-maroon" : "text-white"
            }`}
          >
            Delizz
          </span>
          <span
            className={`text-[0.6rem] uppercase tracking-[0.3em] font-body font-medium -mt-1 transition-colors duration-300 ${
              isScrolled ? "text-gold-muted" : "text-gold-light"
            }`}
          >
            Restaurant
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-4 py-2 text-sm font-body font-medium tracking-wide transition-colors duration-300 rounded-full ${
                  isActive
                    ? isScrolled
                      ? "text-maroon bg-maroon/8"
                      : "text-white bg-white/15"
                    : isScrolled
                    ? "text-charcoal hover:text-maroon hover:bg-maroon/5"
                    : "text-white/85 hover:text-white hover:bg-white/10"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        {/* Desktop Cart Icon */}
        <button
          onClick={openCart}
          aria-label={`View cart${cartCount > 0 ? ` — ${cartCount} items` : ""}`}
          className={`hidden lg:flex relative items-center justify-center w-10 h-10 rounded-full transition-colors duration-300 ${
            isScrolled ? "text-charcoal hover:bg-charcoal/5" : "text-white hover:bg-white/10"
          }`}
          id="header-cart-btn"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="9" cy="21" r="1" />
            <circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6" />
          </svg>
          {cartCount > 0 && (
            <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-maroon text-white text-[9px] font-bold flex items-center justify-center">
              {cartCount > 9 ? "9+" : cartCount}
            </span>
          )}
        </button>

        {/* Desktop WhatsApp CTA */}
        <a
          href={RESTAURANT.whatsapp.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`hidden lg:inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-body font-semibold transition-all duration-300 ${
            isScrolled
              ? "bg-maroon text-white hover:bg-maroon-dark shadow-sm hover:shadow-md"
              : "bg-white/15 text-white border border-white/25 hover:bg-white/25 backdrop-blur-sm"
          }`}
        >
          <WhatsAppIcon className="w-4 h-4" />
          Order Now
        </a>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className={`lg:hidden relative w-10 h-10 flex items-center justify-center rounded-full transition-colors duration-300 ${
            isScrolled ? "text-charcoal hover:bg-charcoal/5" : "text-white hover:bg-white/10"
          }`}
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMobileMenuOpen}
        >
          <div className="w-5 h-4 relative flex flex-col justify-between">
            <span
              className={`block h-[2px] rounded-full transition-all duration-300 origin-center ${
                isScrolled ? "bg-charcoal" : "bg-white"
              } ${isMobileMenuOpen ? "rotate-45 translate-y-[7px]" : ""}`}
            />
            <span
              className={`block h-[2px] rounded-full transition-all duration-300 ${
                isScrolled ? "bg-charcoal" : "bg-white"
              } ${isMobileMenuOpen ? "opacity-0 scale-0" : ""}`}
            />
            <span
              className={`block h-[2px] rounded-full transition-all duration-300 origin-center ${
                isScrolled ? "bg-charcoal" : "bg-white"
              } ${isMobileMenuOpen ? "-rotate-45 -translate-y-[7px]" : ""}`}
            />
          </div>
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`lg:hidden fixed inset-0 top-0 bg-charcoal/95 backdrop-blur-md transition-all duration-500 ${
          isMobileMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        style={{ zIndex: -1 }}
      >
        <div className="flex flex-col items-center justify-center h-full gap-2 px-8">
          {NAV_LINKS.map((link, index) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-2xl font-heading font-semibold tracking-wide transition-all duration-300 py-3 ${
                  isActive ? "text-gold-light" : "text-white/80 hover:text-white"
                }`}
                style={{
                  transitionDelay: isMobileMenuOpen ? `${index * 60}ms` : "0ms",
                  opacity: isMobileMenuOpen ? 1 : 0,
                  transform: isMobileMenuOpen
                    ? "translateY(0)"
                    : "translateY(15px)",
                }}
              >
                {link.label}
              </Link>
            );
          })}

          <div
            className="mt-6 flex flex-col items-center gap-3"
            style={{
              transitionDelay: isMobileMenuOpen ? "420ms" : "0ms",
              opacity: isMobileMenuOpen ? 1 : 0,
              transform: isMobileMenuOpen ? "translateY(0)" : "translateY(15px)",
              transitionProperty: "all",
              transitionDuration: "0.3s",
              transitionTimingFunction: "ease-out",
            }}
          >
            <a
              href={RESTAURANT.whatsapp.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-green text-white font-body font-semibold text-lg transition-all duration-300 hover:bg-green-light"
            >
              <WhatsAppIcon className="w-5 h-5" />
              Order via WhatsApp
            </a>
            <a
              href={RESTAURANT.phone.href}
              className="inline-flex items-center gap-2 text-white/60 font-body text-sm hover:text-white transition-colors"
            >
              <PhoneIcon className="w-4 h-4" />
              {RESTAURANT.phone.display}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

// ── Inline Icons ──

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
    </svg>
  );
}
