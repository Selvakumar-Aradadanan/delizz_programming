// Server Component — no "use client" directive
import { ScrollRevealWrapper } from "@/components/ScrollRevealWrapper";
import { RESTAURANT } from "@/lib/constants";

export function ContactClient() {
  return (
    <ScrollRevealWrapper>
      {/* Hero Banner */}
      <section className="relative h-64 md:h-72 flex items-end overflow-hidden bg-charcoal">
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal-light to-charcoal" />
        <div className="relative z-10 max-w-7xl mx-auto w-full px-5 lg:px-8 pb-10">
          <span className="inline-block text-xs font-body font-semibold text-gold-light uppercase tracking-[0.25em] mb-2">
            Get in Touch
          </span>
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-white">
            Contact Us
          </h1>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-14 lg:py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
            {/* Contact Info */}
            <div className="reveal-left space-y-8">
              <div>
                <h2 className="font-heading text-2xl md:text-3xl font-bold text-charcoal mb-2">
                  {RESTAURANT.name}
                </h2>
                <p className="font-body text-gray-500">
                  {RESTAURANT.tagline}
                </p>
              </div>

              {/* Contact Details */}
              <div className="space-y-5">
                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-maroon/8 flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5 text-maroon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-body font-semibold text-charcoal text-sm mb-0.5">Address</h3>
                    <p className="font-body text-gray-500 text-sm">{RESTAURANT.address.full}</p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-maroon/8 flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5 text-maroon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-body font-semibold text-charcoal text-sm mb-0.5">Phone</h3>
                    <a href={RESTAURANT.phone.href} className="font-body text-gray-500 text-sm hover:text-charcoal transition-colors">
                      {RESTAURANT.phone.display}
                    </a>
                    <p className="font-body text-gray-500 text-xs mt-0.5">
                      International: {RESTAURANT.phone.international}
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-maroon/8 flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5 text-maroon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-body font-semibold text-charcoal text-sm mb-0.5">Email</h3>
                    <a href={`mailto:${RESTAURANT.email}`} className="font-body text-gray-500 text-sm hover:text-charcoal transition-colors">
                      {RESTAURANT.email}
                    </a>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3">
                <a
                  href={RESTAURANT.whatsapp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-green text-white font-body font-semibold text-sm hover:bg-green-light transition-all duration-300 shadow-sm"
                  id="contact-whatsapp"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  WhatsApp
                </a>
                <a
                  href={RESTAURANT.phone.href}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-maroon text-white font-body font-semibold text-sm hover:bg-maroon-dark transition-all duration-300 shadow-sm"
                  id="contact-call"
                >
                  Call Now
                </a>
                <a
                  href={RESTAURANT.maps.directions}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-charcoal/20 text-charcoal font-body font-semibold text-sm hover:bg-charcoal hover:text-white transition-all duration-300"
                  id="contact-directions"
                >
                  Get Directions
                </a>
              </div>

              {/* Social Links */}
              <div>
                <h3 className="font-body font-semibold text-charcoal text-sm mb-3">Follow Us</h3>
                <div className="flex gap-3">
                  <a
                    href={RESTAURANT.social.instagram.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-gray-200 text-gray-500 hover:text-charcoal hover:border-charcoal/20 font-body text-sm transition-all duration-300"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                    </svg>
                    @{RESTAURANT.social.instagram.handle}
                  </a>
                  <a
                    href={RESTAURANT.social.facebook.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-gray-200 text-gray-500 hover:text-charcoal hover:border-charcoal/20 font-body text-sm transition-all duration-300"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                    Facebook
                  </a>
                </div>
              </div>

              {/* Opening Hours */}
              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <h3 className="font-heading text-lg font-semibold text-charcoal mb-4">
                  Opening Hours
                </h3>
                <div className="space-y-2 font-body text-sm">
                  {RESTAURANT.hours.map((h) => (
                    <div key={h.day} className="flex justify-between text-gray-500">
                      <span className="font-medium">{h.day}</span>
                      <span>{h.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Google Map */}
            <div className="reveal-right">
              <div className="rounded-2xl overflow-hidden shadow-md h-full min-h-[400px] lg:min-h-[600px]">
                <iframe
                  src={RESTAURANT.maps.embed}
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: "100%" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Delizz Restaurant location on Google Maps"
                  className="h-full"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </ScrollRevealWrapper>
  );
}
