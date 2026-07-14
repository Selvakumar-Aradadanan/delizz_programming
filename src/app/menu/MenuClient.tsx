"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { MENU_ITEMS, MENU_CATEGORIES, type MenuItem } from "@/data/menu";
import { useCart } from "@/context/cart";

interface MenuClientProps {
  initialItems?: MenuItem[] | null;
  initialCategories?: string[] | null;
}

export function MenuClient({ initialItems, initialCategories }: MenuClientProps = {}) {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");

  // Re-run the observer whenever the filter changes so newly rendered cards
  // are picked up by the IntersectionObserver.
  const containerRef = useScrollReveal(`${activeCategory}::${searchQuery}`);

  const { items: cartItems, cartCount, cartTotal, addItem, updateQty, openCart } = useCart();

  const displayItems = initialItems || MENU_ITEMS;
  const displayCategories = initialCategories || MENU_CATEGORIES;

  // Filtered items
  const filteredItems = useMemo(() => {
    let items = displayItems;

    if (activeCategory !== "All") {
      items = items.filter((item) => item.category === activeCategory);
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      items = items.filter(
        (item) =>
          item.name.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query) ||
          item.category.toLowerCase().includes(query)
      );
    }

    return items;
  }, [displayItems, activeCategory, searchQuery]);

  // Badge styling
  const badgeStyles: Record<string, string> = {
    popular: "bg-maroon/10 text-maroon",
    "chef-special": "bg-gold/15 text-gold-muted",
    new: "bg-green/10 text-green",
    spicy: "bg-spice/10 text-spice",
    "sri-lankan": "bg-green/10 text-green",
  };

  const badgeLabels: Record<string, string> = {
    popular: "Popular",
    "chef-special": "Chef Special",
    new: "New",
    spicy: "Spicy",
    "sri-lankan": "Sri Lankan",
  };

  const dietColors: Record<string, string> = {
    veg: "border-green text-green",
    "non-veg": "border-maroon text-maroon",
    egg: "border-gold text-gold-muted",
  };

  const getCartItem = (item: MenuItem) =>
    cartItems.find((c) => c.item.id === item.id);

  return (
    <div ref={containerRef as React.RefObject<HTMLDivElement>}>
      {/* Hero Banner */}
      <section className="relative h-64 md:h-80 flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/dish-biryani.png"
            alt="Delizz Restaurant menu — Indian cuisine with Sri Lankan flavours"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/50 to-charcoal/30" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto w-full px-5 lg:px-8 pb-8">
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-white">
            Our Menu
          </h1>
          <p className="font-body text-white/70 mt-2 max-w-lg">
            Indian cuisine with Sri Lankan flavours — from sizzling starters to indulgent desserts.
          </p>
        </div>
      </section>

      {/* Sticky Filter Bar */}
      <div className="sticky top-[60px] z-30 bg-cream/95 backdrop-blur-md border-b border-gray-200/60 py-4">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          {/* Search */}
          <div className="relative mb-4">
            <svg
              className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.35-4.35" />
            </svg>
            <input
              type="text"
              placeholder="Search dishes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-xl bg-white border border-gray-200 font-body text-sm text-charcoal placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-maroon/20 focus:border-maroon/30 transition-all"
              id="menu-search"
            />
          </div>

          {/* Category Tabs */}
          <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
            <button
              onClick={() => setActiveCategory("All")}
              className={`shrink-0 px-4 py-2 rounded-full text-xs font-body font-semibold transition-all duration-300 ${
                activeCategory === "All"
                  ? "bg-maroon text-white shadow-sm"
                  : "bg-white text-gray-500 hover:text-charcoal border border-gray-200"
              }`}
            >
              All
            </button>
            {displayCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`shrink-0 px-4 py-2 rounded-full text-xs font-body font-semibold transition-all duration-300 whitespace-nowrap ${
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
      </div>

      {/* Menu Grid */}
      <section className="py-10 lg:py-14 bg-cream min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          {filteredItems.length === 0 ? (
            <div className="text-center py-20">
              <p className="font-heading text-xl text-gray-500">No dishes found</p>
              <p className="font-body text-sm text-gray-500 mt-2">
                Try a different search or category.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredItems.map((item) => {
                const cartItem = getCartItem(item);
                return (
                  <div
                    key={item.id}
                    className="reveal group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-400 flex flex-col"
                  >
                    {/* Image */}
                    <div className="relative h-44 overflow-hidden">
                      <Image
                        src={item.image}
                        alt={`${item.name} at Delizz Restaurant Jaffna`}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        loading="lazy"
                      />

                      {/* Diet Badge */}
                      <div className="absolute top-3 left-3">
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-body font-bold uppercase bg-white/90 backdrop-blur-sm border ${dietColors[item.diet]}`}
                        >
                          <span
                            className={`w-2 h-2 rounded-sm ${
                              item.diet === "veg"
                                ? "bg-green"
                                : item.diet === "non-veg"
                                ? "bg-maroon"
                                : "bg-gold"
                            }`}
                          />
                          {item.diet === "non-veg" ? "Non-Veg" : item.diet === "veg" ? "Veg" : "Egg"}
                        </span>
                      </div>

                      {/* Spice Level */}
                      {item.spiceLevel > 0 && (
                        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded px-2 py-0.5">
                          {Array.from({ length: item.spiceLevel }, (_, i) => (
                            <span key={i} className="text-xs">🌶️</span>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Content */}
                    <div className="p-5 flex flex-col flex-1">
                      {/* Badges */}
                      {item.badges.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mb-2">
                          {item.badges.map((badge) => (
                            <span
                              key={badge}
                              className={`px-2 py-0.5 rounded-full text-[10px] font-body font-bold uppercase tracking-wider ${badgeStyles[badge]}`}
                            >
                              {badgeLabels[badge]}
                            </span>
                          ))}
                        </div>
                      )}

                      <h3 className="font-heading text-lg font-semibold text-charcoal mb-1">
                        {item.name}
                      </h3>
                      <p className="text-sm font-body text-gray-500 leading-relaxed mb-4 flex-1 line-clamp-2">
                        {item.description}
                      </p>

                      <div className="flex items-center justify-between mt-auto">
                        <span className="font-heading text-xl font-bold text-maroon">
                          Rs. {item.price.toLocaleString()}
                        </span>

                        {cartItem ? (
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => updateQty(item.id, -1)}
                              className="w-8 h-8 rounded-full bg-gray-100 text-charcoal font-bold text-sm hover:bg-gray-200 transition-colors flex items-center justify-center"
                              aria-label={`Decrease quantity of ${item.name}`}
                            >
                              −
                            </button>
                            <span className="font-body font-semibold text-sm w-6 text-center">
                              {cartItem.quantity}
                            </span>
                            <button
                              onClick={() => updateQty(item.id, 1)}
                              className="w-8 h-8 rounded-full bg-maroon text-white font-bold text-sm hover:bg-maroon-dark transition-colors flex items-center justify-center"
                              aria-label={`Increase quantity of ${item.name}`}
                            >
                              +
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => addItem(item)}
                            className="px-4 py-2 rounded-full bg-maroon/8 text-maroon text-xs font-body font-bold hover:bg-maroon hover:text-white transition-all duration-300"
                            aria-label={`Add ${item.name} to order`}
                          >
                            + Add
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Floating Cart Button — only visible on menu page */}
      {cartCount > 0 && (
        <button
          onClick={openCart}
          className="fixed bottom-20 lg:bottom-8 right-5 lg:right-8 z-40 bg-maroon text-white px-5 py-3.5 rounded-full shadow-xl hover:shadow-2xl hover:bg-maroon-dark transition-all duration-300 flex items-center gap-3 font-body font-semibold text-sm"
          id="floating-cart-btn"
          aria-label={`View cart — ${cartCount} items`}
        >
          <div className="relative">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6" />
            </svg>
            <span className="absolute -top-2 -right-2 w-4 h-4 rounded-full bg-gold text-[9px] font-bold text-white flex items-center justify-center">
              {cartCount > 9 ? "9+" : cartCount}
            </span>
          </div>
          <span>{cartCount} {cartCount === 1 ? "item" : "items"}</span>
          <span className="text-white/60">·</span>
          <span>Rs. {cartTotal.toLocaleString()}</span>
        </button>
      )}
    </div>
  );
}
