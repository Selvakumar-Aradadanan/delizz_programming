"use client";

import Image from "next/image";
import Link from "next/link";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { RESTAURANT, buildWhatsAppURL } from "@/lib/constants";

// ── Featured Dishes Data ──
const FEATURED_DISHES = [
  {
    name: "Chicken Biryani",
    description: "Fragrant basmati rice layered with tender spiced chicken, saffron, and caramelized onions",
    price: "Rs. 850",
    image: "/images/dish-biryani.png",
    badge: "Chef Special",
  },
  {
    name: "Tandoori Grill Chicken",
    description: "Smoky charcoal-grilled chicken marinated in yogurt and aromatic Indian spices",
    price: "Rs. 750",
    image: "/images/dish-grilled-chicken.png",
    badge: "Popular",
  },
  {
    name: "Chicken Kottu",
    description: "Sri Lankan chopped roti stir-fried with vegetables, eggs, and bold spices",
    price: "Rs. 650",
    image: "/images/dish-kottu.png",
    badge: "Sri Lankan",
  },
  {
    name: "Devilled Prawns",
    description: "Succulent prawns tossed in a fiery chili sauce with peppers and curry leaves",
    price: "Rs. 1,200",
    image: "/images/dish-seafood.png",
    badge: "Popular",
  },
];

// ── Menu Categories ──
const MENU_CATEGORIES = [
  { name: "Starters", icon: "🫕", count: 12 },
  { name: "Indian Dishes", icon: "🍛", count: 18 },
  { name: "Sri Lankan Specials", icon: "🌶️", count: 10 },
  { name: "Grill Items", icon: "🔥", count: 8 },
  { name: "Rice & Biryani", icon: "🍚", count: 9 },
  { name: "Beverages", icon: "🥤", count: 15 },
];

// ── Customer Reviews ──
const REVIEWS = [
  {
    name: "Priya K.",
    text: "The biryani here is absolutely divine! Best Indian food I've had in Jaffna. The ambience is warm and the staff are incredibly welcoming.",
    rating: 5,
  },
  {
    name: "Rajesh M.",
    text: "A perfect blend of Indian and Sri Lankan flavours. The grill chicken is smoky, tender, and full of flavour. We keep coming back!",
    rating: 5,
  },
  {
    name: "Sarah T.",
    text: "Lovely restaurant with authentic food. The kottu was amazing and the portions are generous. Great value for the quality you get.",
    rating: 4,
  },
];

interface HomeClientProps {
  initialFeaturedDishes?: any[] | null;
  initialGalleryPreview?: any[] | null;
  initialCategories?: any[] | null;
  initialSettings?: Record<string, string> | null;
}

export function HomeClient({
  initialFeaturedDishes,
  initialGalleryPreview,
  initialCategories,
  initialSettings,
}: HomeClientProps) {
  const containerRef = useScrollReveal();

  const displayFeaturedDishes = initialFeaturedDishes || FEATURED_DISHES;
  const displayCategories = initialCategories || MENU_CATEGORIES;
  const displayGalleryPreview = initialGalleryPreview || [
    { src: "/images/dish-biryani.png", alt: "Chicken biryani at Delizz Restaurant Jaffna", span: "lg:col-span-2 lg:row-span-2" },
    { src: "/images/dish-grilled-chicken.png", alt: "Tandoori grill chicken Delizz Restaurant", span: "" },
    { src: "/images/dish-kottu.png", alt: "Sri Lankan kottu roti Delizz Restaurant", span: "" },
    { src: "/images/dish-seafood.png", alt: "Devilled prawns Delizz Restaurant Jaffna", span: "col-span-2 lg:col-span-2" },
  ];

  const name = initialSettings?.name || RESTAURANT.name;
  const tagline = initialSettings?.tagline || "Indian Cuisine With Sri Lankan Flavours";
  const phoneDisplay = initialSettings?.phoneDisplay || RESTAURANT.phone.display;
  const phoneHref = initialSettings?.phoneHref || RESTAURANT.phone.href;
  const address = initialSettings?.address || RESTAURANT.address.full;
  const openingHours = initialSettings?.openingHours || "Open daily 11:00 AM – 10:00 PM";
  const whatsappNumber = initialSettings?.whatsappNumber || "94770000000"; // fallback

  const customWhatsAppURL = (msg: string) => {
    if (initialSettings?.whatsappNumber) {
      return `https://wa.me/${initialSettings.whatsappNumber}?text=${encodeURIComponent(msg)}`;
    }
    return buildWhatsAppURL(msg);
  };

  return (
    <div ref={containerRef as React.RefObject<HTMLDivElement>}>
      {/* ═══════════════════════════════════════════════════
          HERO SECTION
          ═══════════════════════════════════════════════════ */}
      <section className="relative h-screen min-h-[650px] max-h-[900px] flex items-end overflow-hidden">
        {/* Background Image with Zoom */}
        <div className="absolute inset-0 animate-zoom-in-slow">
          <Image
            src="/images/hero.png"
            alt="Delizz Restaurant Jaffna — premium Indian cuisine dining experience"
            fill
            className="object-cover"
            priority
            fetchPriority="high"
            sizes="100vw"
            quality={85}
          />
        </div>

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />

        {/* Hero Content — Editorial Asymmetric Layout */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-5 lg:px-8 pb-20 lg:pb-24">
          <div className="max-w-2xl">
            {/* Cuisine Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/15 mb-6 animate-fade-in">
              <span className="w-1.5 h-1.5 rounded-full bg-gold-light" />
              <span className="text-xs font-body font-medium text-white/80 uppercase tracking-widest">
                Restaurant · Bar & Grill
              </span>
            </div>

            {/* Restaurant Name */}
            <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[0.95] mb-4">
              {name.split(" ")[0]}
              <span className="block text-gold-light">{name.split(" ").slice(1).join(" ") || "Restaurant"}</span>
            </h1>

            {/* Tagline */}
            <p className="font-heading text-lg md:text-xl text-white/75 italic mb-8 max-w-md">
              {tagline}
            </p>

            {/* Divider */}
            <div className="w-16 h-[2px] bg-gradient-to-r from-gold to-spice mb-8" />

            {/* CTAs */}
            <div className="flex flex-wrap gap-3">
              <Link
                href="/menu"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-maroon text-white font-body font-semibold text-sm tracking-wide hover:bg-maroon-light transition-all duration-300 shadow-lg hover:shadow-xl"
                id="hero-view-menu"
              >
                View Menu
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
              <a
                href={customWhatsAppURL("Hello Delizz Restaurant, I would like to place an order.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white/10 backdrop-blur-sm text-white font-body font-semibold text-sm tracking-wide border border-white/20 hover:bg-white/20 transition-all duration-300"
                id="hero-whatsapp-order"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Order via WhatsApp
              </a>
              <a
                href={RESTAURANT.maps.directions}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-white/70 font-body font-medium text-sm hover:text-white transition-colors duration-300"
                id="hero-get-directions"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                Get Directions
              </a>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-float">
          <span className="text-[10px] text-white/40 font-body uppercase tracking-widest">Scroll</span>
          <div className="w-5 h-8 rounded-full border border-white/20 flex justify-center pt-1.5">
            <div className="w-1 h-2 rounded-full bg-white/40 animate-bounce" />
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          FEATURED DISHES
          ═══════════════════════════════════════════════════ */}
      <section className="py-20 lg:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          {/* Section Header */}
          <div className="reveal text-center mb-14 lg:mb-16">
            <span className="inline-block text-xs font-body font-semibold text-spice uppercase tracking-[0.25em] mb-3">
              From Our Kitchen
            </span>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-charcoal">
              Featured Dishes
            </h2>
            <div className="mt-4 mx-auto w-12 h-[2px] bg-gradient-to-r from-maroon to-spice" />
          </div>

          {/* Dishes Grid */}
          <div className="stagger-children grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {displayFeaturedDishes.map((dish: any) => (
              <div
                key={dish.name}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-500 cursor-pointer"
              >
                {/* Image */}
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={dish.image}
                    alt={`${dish.name} at Delizz Restaurant Jaffna`}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    loading="lazy"
                  />
                  {/* Badge */}
                  {dish.badge && (
                    <div className="absolute top-3 left-3">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-body font-bold uppercase tracking-wider ${
                        dish.badge === "Chef Special"
                          ? "bg-gold text-white"
                          : dish.badge === "Popular"
                          ? "bg-maroon text-white"
                          : "bg-green text-white"
                      }`}>
                        {dish.badge}
                      </span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="font-heading text-lg font-semibold text-charcoal mb-1.5">
                    {dish.name}
                  </h3>
                  <p className="text-sm font-body text-gray-500 leading-relaxed mb-3 line-clamp-2">
                    {dish.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="font-heading text-lg font-bold text-maroon">
                      {dish.price}
                    </span>
                    <Link
                      href="/menu"
                      className="text-xs font-body font-semibold text-spice hover:text-maroon transition-colors uppercase tracking-wider"
                    >
                      View →
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          TODAY'S SPECIAL
          ═══════════════════════════════════════════════════ */}
      <section className="py-20 lg:py-24 bg-charcoal text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="reveal grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            {/* Image Side */}
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3] shadow-xl">
                <Image
                  src="/images/dish-biryani.png"
                  alt="Today's special biryani at Delizz Restaurant Jaffna"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              {/* Floating Badge */}
              <div className="absolute -top-4 -right-4 lg:-top-5 lg:-right-5 w-24 h-24 lg:w-28 lg:h-28 bg-spice rounded-full flex flex-col items-center justify-center shadow-lg rotate-12">
                <span className="text-[10px] font-body font-bold uppercase text-white/80">Today&apos;s</span>
                <span className="text-sm font-heading font-bold text-white">Special</span>
              </div>
            </div>

            {/* Content Side */}
            <div>
              <span className="inline-block text-xs font-body font-semibold text-gold-light uppercase tracking-[0.25em] mb-3">
                Chef&apos;s Recommendation
              </span>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-white mb-4">
                Hyderabadi Chicken Biryani
              </h2>
              <p className="font-body text-white/70 leading-relaxed mb-6 max-w-lg">
                Our signature dish — fragrant long-grain basmati rice slow-cooked with tender
                chicken, infused with saffron, cardamom, and our secret blend of 14 spices.
                Served with cooling raita and tangy mirchi ka salan.
              </p>

              <div className="flex items-center gap-6 mb-8">
                <div>
                  <span className="font-heading text-3xl font-bold text-gold-light">Rs. 850</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-xs font-body text-white/40 mr-1">Spice Level</span>
                  {[1, 2, 3].map((i) => (
                    <span key={i} className="text-sm">🌶️</span>
                  ))}
                </div>
              </div>

              <a
                href={customWhatsAppURL("Hello Delizz Restaurant, I would like to order the Today's Special - Hyderabadi Chicken Biryani.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-maroon text-white font-body font-semibold text-sm hover:bg-maroon-light transition-all duration-300 shadow-md"
                id="todays-special-order"
              >
                Order This Special
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          RESTAURANT INTRODUCTION
          ═══════════════════════════════════════════════════ */}
      <section className="py-20 lg:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16 items-center">
            {/* Text Side — takes 3 cols */}
            <div className="lg:col-span-3 reveal-left">
              <span className="inline-block text-xs font-body font-semibold text-spice uppercase tracking-[0.25em] mb-3">
                Our Story
              </span>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-charcoal mb-6">
                Where Indian Spices Meet
                <span className="text-maroon"> Sri Lankan Soul</span>
              </h2>
              <div className="space-y-4 font-body text-gray-500 leading-relaxed">
                <p>
                  Nestled in the heart of Thirunelvely on Palaly Road, Delizz Restaurant
                  brings together the rich culinary traditions of India with the vibrant
                  flavours that make Sri Lankan cuisine unforgettable.
                </p>
                <p>
                  Every dish is crafted with fresh, locally sourced ingredients and a passion
                  for authentic taste. From our smoky tandoori grill to our aromatic biryanis,
                  we invite you to experience food that tells a story — the story of two
                  cuisines, one table.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-8">
                <div>
                  <span className="font-heading text-3xl font-bold text-maroon">50+</span>
                  <p className="text-sm font-body text-gray-500 mt-0.5">Menu Items</p>
                </div>
                <div>
                  <span className="font-heading text-3xl font-bold text-maroon">4.8</span>
                  <p className="text-sm font-body text-gray-500 mt-0.5">Rating</p>
                </div>
                <div>
                  <span className="font-heading text-3xl font-bold text-maroon">2K+</span>
                  <p className="text-sm font-body text-gray-500 mt-0.5">Happy Customers</p>
                </div>
              </div>

              <Link
                href="/about"
                className="inline-flex items-center gap-2 mt-8 text-sm font-body font-semibold text-maroon hover:text-maroon-dark transition-colors group"
              >
                Read Our Full Story
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            </div>

            {/* Image Side — takes 2 cols */}
            <div className="lg:col-span-2 reveal-right">
              <div className="relative rounded-2xl overflow-hidden aspect-[3/4] shadow-lg">
                <Image
                  src="/images/dish-grilled-chicken.png"
                  alt="Grilled tandoori chicken at Delizz Restaurant Thirunelvely"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          MENU PREVIEW
          ═══════════════════════════════════════════════════ */}
      <section className="py-20 lg:py-24 bg-cream-dark">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="reveal text-center mb-12">
            <span className="inline-block text-xs font-body font-semibold text-spice uppercase tracking-[0.25em] mb-3">
              Explore
            </span>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-charcoal">
              Our Menu
            </h2>
            <p className="mt-3 font-body text-gray-500 max-w-md mx-auto">
              From sizzling starters to indulgent desserts, discover dishes crafted with love and tradition.
            </p>
          </div>

          <div className="stagger-children grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-5">
            {displayCategories.map((cat: any) => (
              <Link
                key={cat.name}
                href="/menu"
                className="group bg-white rounded-xl p-6 lg:p-8 text-center hover:shadow-md transition-all duration-400 border border-gray-200/50 hover:border-maroon/20"
              >
                <span className="text-3xl lg:text-4xl block mb-3 group-hover:scale-110 transition-transform duration-300">
                  {cat.icon || "🍛"}
                </span>
                <h3 className="font-heading text-base lg:text-lg font-semibold text-charcoal mb-1">
                  {cat.name}
                </h3>
                <span className="text-xs font-body text-gray-500">
                  {cat.count} items
                </span>
              </Link>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-maroon text-white font-body font-semibold text-sm hover:bg-maroon-dark transition-all duration-300 shadow-md hover:shadow-lg"
              id="menu-preview-cta"
            >
              View Full Menu
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          GALLERY PREVIEW
          ═══════════════════════════════════════════════════ */}
      <section className="py-20 lg:py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="reveal text-center mb-12">
            <span className="inline-block text-xs font-body font-semibold text-spice uppercase tracking-[0.25em] mb-3">
              Visual Taste
            </span>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-charcoal">
              From Our Table
            </h2>
          </div>

          <div className="stagger-children grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
            {displayGalleryPreview.map((img: any, i: number) => (
              <Link
                key={i}
                href="/gallery"
                className={`group relative overflow-hidden rounded-xl ${img.span || ""} ${
                  i === 0 ? "aspect-square" : i === 3 ? "aspect-[2/1]" : "aspect-square"
                }`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-500 flex items-center justify-center">
                  <svg
                    className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <circle cx="11" cy="11" r="8" />
                    <path d="M21 21l-4.35-4.35M11 8v6M8 11h6" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 text-sm font-body font-semibold text-maroon hover:text-maroon-dark transition-colors group"
            >
              View Full Gallery
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          CUSTOMER REVIEWS
          ═══════════════════════════════════════════════════ */}
      <section className="py-20 lg:py-24 bg-cream-dark">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="reveal text-center mb-12">
            <span className="inline-block text-xs font-body font-semibold text-spice uppercase tracking-[0.25em] mb-3">
              Testimonials
            </span>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-charcoal">
              What Our Guests Say
            </h2>
          </div>

          <div className="stagger-children grid grid-cols-1 md:grid-cols-3 gap-6">
            {REVIEWS.map((review, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-7 lg:p-8 shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                {/* Stars */}
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: 5 }, (_, j) => (
                    <svg
                      key={j}
                      className={`w-4 h-4 ${j < review.rating ? "text-gold" : "text-gray-200"}`}
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>

                <p className="font-body text-gray-500 leading-relaxed text-sm mb-5 italic">
                  &ldquo;{review.text}&rdquo;
                </p>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-maroon/10 flex items-center justify-center">
                    <span className="font-heading text-sm font-bold text-maroon">
                      {review.name.charAt(0)}
                    </span>
                  </div>
                  <span className="font-body text-sm font-semibold text-charcoal">
                    {review.name}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          LOCATION PREVIEW
          ═══════════════════════════════════════════════════ */}
      <section className="py-20 lg:py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="reveal grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Map */}
            <div className="rounded-2xl overflow-hidden shadow-md aspect-[4/3] lg:aspect-auto lg:h-[400px]">
              <iframe
                src={RESTAURANT.maps.embed}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Delizz Restaurant location on Google Maps"
              />
            </div>

            {/* Info */}
            <div>
              <span className="inline-block text-xs font-body font-semibold text-spice uppercase tracking-[0.25em] mb-3">
                Find Us
              </span>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-charcoal mb-6">
                Visit {name}
              </h2>

              <div className="space-y-4 font-body text-gray-500">
                <div className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-spice mt-0.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  <span>{address}</span>
                </div>
                <div className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-spice shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                  </svg>
                  <a href={phoneHref} className="hover:text-charcoal transition-colors">
                    {phoneDisplay}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-spice shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                  <span>{openingHours}</span>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={RESTAURANT.maps.directions}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-maroon text-white font-body font-semibold text-sm hover:bg-maroon-dark transition-all duration-300"
                  id="location-get-directions"
                >
                  Get Directions
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </a>
                <a
                  href={phoneHref}
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-full border border-charcoal/20 text-charcoal font-body font-semibold text-sm hover:bg-charcoal hover:text-white transition-all duration-300"
                >
                  Call Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════
          CTA SECTION
          ═══════════════════════════════════════════════════ */}
      <section className="relative py-20 lg:py-28 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <Image
            src="/images/hero.png"
            alt="Delizz Restaurant dining atmosphere"
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-charcoal/85" />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto px-5 text-center">
          <div className="reveal">
            <span className="inline-block text-xs font-body font-semibold text-gold-light uppercase tracking-[0.25em] mb-4">
              Ready to Dine?
            </span>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-5">
              Experience the Flavours of
              <span className="text-gold-light"> {name.split(" ")[0]}</span>
            </h2>
            <p className="font-body text-white/60 max-w-lg mx-auto mb-10">
              Whether you&apos;re craving smoky grill chicken, aromatic biryani, or fiery Sri Lankan
              kottu — your table is waiting.
            </p>

            <div className="flex flex-wrap justify-center gap-3">
              <a
                href={customWhatsAppURL("Hello Delizz Restaurant, I would like to place an order.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-green text-white font-body font-bold text-sm hover:bg-green-light transition-all duration-300 shadow-lg"
                id="cta-whatsapp-order"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Order via WhatsApp
              </a>
              <Link
                href="/reservation"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-maroon text-white font-body font-bold text-sm hover:bg-maroon-light transition-all duration-300 shadow-lg"
                id="cta-reserve-table"
              >
                Reserve a Table
              </Link>
              <a
                href={phoneHref}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-white/20 text-white font-body font-semibold text-sm hover:bg-white/10 transition-all duration-300"
                id="cta-call-us"
              >
                Call Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
