import Link from "next/link";
import { RESTAURANT, NAV_LINKS } from "@/lib/constants";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-charcoal text-white/80 pb-24 lg:pb-0">
      {/* Top decorative line */}
      <div className="h-1 bg-gradient-to-r from-maroon via-spice to-gold" />

      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block group">
              <h3 className="font-heading text-3xl font-bold text-white group-hover:text-gold-light transition-colors duration-300">
                Delizz
              </h3>
              <span className="text-[0.6rem] uppercase tracking-[0.35em] text-gold-muted font-body">
                Restaurant
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-white/60 font-body max-w-xs">
              {RESTAURANT.tagline}. Experience the finest Indian cuisine blended
              with authentic Sri Lankan flavours in the heart of Jaffna.
            </p>

            {/* Social Icons */}
            <div className="mt-5 flex gap-3">
              <a
                href={RESTAURANT.social.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow us on Instagram"
                className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-white/50 hover:text-white hover:border-gold-muted hover:bg-white/5 transition-all duration-300"
              >
                <InstagramIcon className="w-4.5 h-4.5" />
              </a>
              <a
                href={RESTAURANT.social.facebook.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow us on Facebook"
                className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-white/50 hover:text-white hover:border-gold-muted hover:bg-white/5 transition-all duration-300"
              >
                <FacebookIcon className="w-4.5 h-4.5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg font-semibold text-white mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm font-body text-white/55 hover:text-gold-light transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading text-lg font-semibold text-white mb-4">
              Contact Us
            </h4>
            <ul className="space-y-3 text-sm font-body">
              <li className="flex items-start gap-3 text-white/55">
                <MapPinIcon className="w-4 h-4 mt-0.5 shrink-0 text-spice" />
                <span>{RESTAURANT.address.full}</span>
              </li>
              <li>
                <a
                  href={RESTAURANT.phone.href}
                  className="flex items-center gap-3 text-white/55 hover:text-white transition-colors duration-300"
                >
                  <PhoneIcon className="w-4 h-4 shrink-0 text-spice" />
                  {RESTAURANT.phone.display}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${RESTAURANT.email}`}
                  className="flex items-center gap-3 text-white/55 hover:text-white transition-colors duration-300"
                >
                  <EmailIcon className="w-4 h-4 shrink-0 text-spice" />
                  {RESTAURANT.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h4 className="font-heading text-lg font-semibold text-white mb-4">
              Opening Hours
            </h4>
            <ul className="space-y-2 text-sm font-body">
              {RESTAURANT.hours.map((h) => (
                <li
                  key={h.day}
                  className="flex justify-between text-white/55"
                >
                  <span>{h.day}</span>
                  <span className="text-white/40">{h.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/35 font-body">
            © {currentYear} {RESTAURANT.name}. All rights reserved.
          </p>
          <p className="text-xs text-white/25 font-body">
            {RESTAURANT.address.area}, {RESTAURANT.address.city},{" "}
            {RESTAURANT.address.country}
          </p>
        </div>
      </div>
    </footer>
  );
}

// ── Icons ──

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function MapPinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
      <circle cx="12" cy="10" r="3" />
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

function EmailIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  );
}
