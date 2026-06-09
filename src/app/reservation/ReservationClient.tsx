"use client";

import { useState } from "react";
import Image from "next/image";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { RESTAURANT, buildWhatsAppURL } from "@/lib/constants";

interface FormData {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  request: string;
}

export function ReservationClient() {
  const containerRef = useScrollReveal();
  const [form, setForm] = useState<FormData>({
    name: "",
    phone: "",
    date: "",
    time: "",
    guests: "2",
    request: "",
  });
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const validate = (): boolean => {
    const newErrors: Partial<FormData> = {};

    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.phone.trim()) newErrors.phone = "Phone number is required";
    if (!form.date) newErrors.date = "Please select a date";
    if (!form.time) newErrors.time = "Please select a time";
    if (!form.guests) newErrors.guests = "Number of guests is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    let message = `Hello Delizz Restaurant, I would like to reserve a table.\n\nName: ${form.name}\nPhone: ${form.phone}\nDate: ${form.date}\nTime: ${form.time}\nGuests: ${form.guests}`;
    if (form.request.trim()) {
      message += `\nSpecial Request: ${form.request}`;
    }

    window.open(buildWhatsAppURL(message), "_blank");
    setIsSubmitted(true);
  };

  // Get today's date for min date
  const today = new Date().toISOString().split("T")[0];

  return (
    <div ref={containerRef as React.RefObject<HTMLDivElement>}>
      {/* Hero Banner */}
      <section className="relative h-64 md:h-80 flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/hero.png"
            alt="Reserve a table at Delizz Restaurant Jaffna"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/50 to-charcoal/30" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto w-full px-5 lg:px-8 pb-8">
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-white">
            Reserve a Table
          </h1>
          <p className="font-body text-white/60 mt-2">
            Book your dining experience at Delizz Restaurant.
          </p>
        </div>
      </section>

      {/* Reservation Form */}
      <section className="py-14 lg:py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16">
            {/* Form — 3 cols */}
            <div className="lg:col-span-3 reveal">
              {isSubmitted ? (
                <div className="bg-white rounded-2xl p-10 text-center shadow-sm">
                  <div className="w-16 h-16 rounded-full bg-green/10 flex items-center justify-center mx-auto mb-5">
                    <svg className="w-8 h-8 text-green" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <h2 className="font-heading text-2xl font-bold text-charcoal mb-3">
                    Reservation Sent!
                  </h2>
                  <p className="font-body text-gray-500 max-w-md mx-auto mb-6">
                    Your reservation request has been sent via WhatsApp. We&apos;ll confirm your
                    booking shortly. Thank you!
                  </p>
                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setForm({ name: "", phone: "", date: "", time: "", guests: "2", request: "" });
                    }}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-maroon text-white font-body font-semibold text-sm hover:bg-maroon-dark transition-all duration-300"
                  >
                    Make Another Reservation
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-7 lg:p-10 shadow-sm">
                  <h2 className="font-heading text-2xl font-bold text-charcoal mb-6">
                    Fill Your Details
                  </h2>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {/* Name */}
                    <div>
                      <label htmlFor="name" className="block text-sm font-body font-semibold text-charcoal mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        className={`w-full px-4 py-3 rounded-xl border font-body text-sm text-charcoal placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-maroon/20 transition-all ${
                          errors.name ? "border-red-400 bg-red-50/30" : "border-gray-200 bg-cream/50"
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs font-body text-red-500">{errors.name}</p>
                      )}
                    </div>

                    {/* Phone */}
                    <div>
                      <label htmlFor="phone" className="block text-sm font-body font-semibold text-charcoal mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="077 XXX XXXX"
                        className={`w-full px-4 py-3 rounded-xl border font-body text-sm text-charcoal placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-maroon/20 transition-all ${
                          errors.phone ? "border-red-400 bg-red-50/30" : "border-gray-200 bg-cream/50"
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs font-body text-red-500">{errors.phone}</p>
                      )}
                    </div>

                    {/* Date */}
                    <div>
                      <label htmlFor="date" className="block text-sm font-body font-semibold text-charcoal mb-2">
                        Date *
                      </label>
                      <input
                        type="date"
                        id="date"
                        name="date"
                        value={form.date}
                        onChange={handleChange}
                        min={today}
                        className={`w-full px-4 py-3 rounded-xl border font-body text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-maroon/20 transition-all ${
                          errors.date ? "border-red-400 bg-red-50/30" : "border-gray-200 bg-cream/50"
                        }`}
                      />
                      {errors.date && (
                        <p className="mt-1.5 text-xs font-body text-red-500">{errors.date}</p>
                      )}
                    </div>

                    {/* Time */}
                    <div>
                      <label htmlFor="time" className="block text-sm font-body font-semibold text-charcoal mb-2">
                        Time *
                      </label>
                      <input
                        type="time"
                        id="time"
                        name="time"
                        value={form.time}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-xl border font-body text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-maroon/20 transition-all ${
                          errors.time ? "border-red-400 bg-red-50/30" : "border-gray-200 bg-cream/50"
                        }`}
                      />
                      {errors.time && (
                        <p className="mt-1.5 text-xs font-body text-red-500">{errors.time}</p>
                      )}
                    </div>

                    {/* Guests */}
                    <div>
                      <label htmlFor="guests" className="block text-sm font-body font-semibold text-charcoal mb-2">
                        Number of Guests *
                      </label>
                      <select
                        id="guests"
                        name="guests"
                        value={form.guests}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-cream/50 font-body text-sm text-charcoal focus:outline-none focus:ring-2 focus:ring-maroon/20 transition-all"
                      >
                        {Array.from({ length: 20 }, (_, i) => i + 1).map((n) => (
                          <option key={n} value={n}>
                            {n} {n === 1 ? "guest" : "guests"}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Special Request */}
                  <div className="mt-5">
                    <label htmlFor="request" className="block text-sm font-body font-semibold text-charcoal mb-2">
                      Special Request (optional)
                    </label>
                    <textarea
                      id="request"
                      name="request"
                      value={form.request}
                      onChange={handleChange}
                      rows={3}
                      placeholder="Birthday celebration, dietary requirements, seating preferences..."
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-cream/50 font-body text-sm text-charcoal placeholder:text-gray-300 focus:outline-none focus:ring-2 focus:ring-maroon/20 transition-all resize-none"
                    />
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    className="mt-6 w-full md:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-maroon text-white font-body font-bold text-sm hover:bg-maroon-dark transition-all duration-300 shadow-md hover:shadow-lg"
                    id="reservation-submit"
                  >
                    Reserve via WhatsApp
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                  </button>
                </form>
              )}
            </div>

            {/* Side Content — 2 cols */}
            <div className="lg:col-span-2 reveal-right space-y-6">
              {/* Restaurant Image */}
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3] shadow-md">
                <Image
                  src="/images/hero.png"
                  alt="Delizz Restaurant dining area"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>

              {/* Quick Info */}
              <div className="bg-white rounded-2xl p-6 shadow-sm">
                <h3 className="font-heading text-lg font-semibold text-charcoal mb-4">
                  Quick Info
                </h3>
                <div className="space-y-3 font-body text-sm">
                  <div className="flex items-start gap-3 text-gray-500">
                    <svg className="w-4 h-4 mt-0.5 shrink-0 text-spice" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    <span>{RESTAURANT.address.full}</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-500">
                    <svg className="w-4 h-4 shrink-0 text-spice" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                    <span>Open daily 11:00 AM – 10:00 PM</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <svg className="w-4 h-4 shrink-0 text-spice" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                    </svg>
                    <a href={RESTAURANT.phone.href} className="text-gray-500 hover:text-charcoal transition-colors">
                      {RESTAURANT.phone.display}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
