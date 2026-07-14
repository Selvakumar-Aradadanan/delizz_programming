"use client";

import { useState } from "react";
import Image from "next/image";
import { useScrollReveal } from "@/hooks/useScrollReveal";

type GalleryCategory = "All" | "Food" | "Interior" | "Bar & Grill" | "Events";

interface GalleryImage {
  src: string;
  alt: string;
  category: GalleryCategory;
}

const GALLERY_IMAGES: GalleryImage[] = [
  { src: "/images/dish-biryani.png", alt: "Chicken biryani at Delizz Restaurant Jaffna", category: "Food" },
  { src: "/images/hero.png", alt: "Dining area of Delizz Restaurant Thirunelvely", category: "Interior" },
  { src: "/images/dish-grilled-chicken.png", alt: "Grill chicken at Delizz Restaurant Jaffna", category: "Bar & Grill" },
  { src: "/images/dish-kottu.png", alt: "Sri Lankan kottu roti at Delizz Restaurant", category: "Food" },
  { src: "/images/dish-seafood.png", alt: "Devilled prawns at Delizz Restaurant Jaffna", category: "Food" },
  { src: "/images/hero.png", alt: "Restaurant interior with warm lighting at Delizz", category: "Interior" },
  { src: "/images/dish-grilled-chicken.png", alt: "Tandoori chicken from the grill at Delizz Restaurant", category: "Bar & Grill" },
  { src: "/images/dish-biryani.png", alt: "Sri Lankan flavoured biryani at Delizz Restaurant", category: "Food" },
  { src: "/images/dish-seafood.png", alt: "Fresh seafood platter at Delizz Restaurant Jaffna", category: "Food" },
  { src: "/images/hero.png", alt: "Special event dinner setting at Delizz Restaurant", category: "Events" },
  { src: "/images/dish-kottu.png", alt: "Noodles and kottu section at Delizz Restaurant", category: "Food" },
  { src: "/images/dish-grilled-chicken.png", alt: "Bar and grill specials at Delizz Restaurant Jaffna", category: "Bar & Grill" },
];

const CATEGORIES: GalleryCategory[] = ["All", "Food", "Interior", "Bar & Grill", "Events"];

interface GalleryClientProps {
  initialImages?: GalleryImage[] | null;
}

export function GalleryClient({ initialImages }: GalleryClientProps = {}) {
  const containerRef = useScrollReveal();
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const displayImages = initialImages || GALLERY_IMAGES;

  const filteredImages =
    activeCategory === "All"
      ? displayImages
      : displayImages.filter((img) => img.category === activeCategory);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  const navigateLightbox = (direction: number) => {
    if (lightboxIndex === null) return;
    const newIndex = (lightboxIndex + direction + filteredImages.length) % filteredImages.length;
    setLightboxIndex(newIndex);
  };

  return (
    <div ref={containerRef as React.RefObject<HTMLDivElement>}>
      {/* Hero Banner */}
      <section className="relative h-64 md:h-80 flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/hero.png"
            alt="Delizz Restaurant food gallery — Indian cuisine in Jaffna"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/50 to-charcoal/30" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto w-full px-5 lg:px-8 pb-8">
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-white">
            Gallery
          </h1>
          <p className="font-body text-white/60 mt-2">
            A visual journey through our kitchen, table, and dining experience.
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <div className="sticky top-[60px] z-30 bg-cream/95 backdrop-blur-md border-b border-gray-200/60 py-4">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 flex gap-2 overflow-x-auto scrollbar-hide">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`shrink-0 px-5 py-2 rounded-full text-xs font-body font-semibold transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-maroon text-white shadow-sm"
                  : "bg-white text-gray-500 hover:text-charcoal border border-gray-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Gallery Grid */}
      <section className="py-10 lg:py-14 bg-cream">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="columns-2 md:columns-3 lg:columns-4 gap-3 lg:gap-4">
            {filteredImages.map((img, i) => (
              <button
                key={`${img.src}-${i}`}
                onClick={() => openLightbox(i)}
                className="reveal group relative w-full mb-3 lg:mb-4 overflow-hidden rounded-xl break-inside-avoid block cursor-pointer"
                aria-label={`View ${img.alt}`}
              >
                <div className={`relative ${i % 3 === 0 ? "aspect-[3/4]" : i % 3 === 1 ? "aspect-square" : "aspect-[4/3]"}`}>
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                    sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    loading="lazy"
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
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center">
          {/* Close */}
          <button
            onClick={closeLightbox}
            className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors z-10"
            aria-label="Close lightbox"
          >
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>

          {/* Previous */}
          <button
            onClick={() => navigateLightbox(-1)}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors z-10"
            aria-label="Previous image"
          >
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          {/* Next */}
          <button
            onClick={() => navigateLightbox(1)}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors z-10"
            aria-label="Next image"
          >
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>

          {/* Image */}
          <div className="relative w-[90vw] h-[80vh] max-w-5xl">
            <Image
              src={filteredImages[lightboxIndex].src}
              alt={filteredImages[lightboxIndex].alt}
              fill
              className="object-contain"
              sizes="90vw"
              quality={90}
            />
          </div>

          {/* Caption */}
          <div className="absolute bottom-6 left-0 right-0 text-center">
            <p className="text-white/60 font-body text-sm">
              {filteredImages[lightboxIndex].alt}
            </p>
            <p className="text-white/30 font-body text-xs mt-1">
              {lightboxIndex + 1} / {filteredImages.length}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
