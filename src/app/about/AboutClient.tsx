// Server Component — no "use client" directive
import Image from "next/image";
import Link from "next/link";
import { ScrollRevealWrapper } from "@/components/ScrollRevealWrapper";
import { RESTAURANT } from "@/lib/constants";

const VALUES = [
  {
    icon: "🌿",
    title: "Fresh Ingredients",
    description: "Every dish is prepared with the freshest locally sourced ingredients, ensuring quality in every bite.",
  },
  {
    icon: "🔥",
    title: "Live Grill & Tandoor",
    description: "Our charcoal tandoor and open grill bring smoky, authentic flavours to every protein and vegetable.",
  },
  {
    icon: "🍛",
    title: "Fusion Heritage",
    description: "We blend the aromatic spice traditions of India with the bold, vibrant flavours of Sri Lankan cuisine.",
  },
  {
    icon: "🤝",
    title: "Jaffna Warmth",
    description: "Hospitality is at our core. Every guest is treated like family — with warmth, care, and generosity.",
  },
];

export function AboutClient() {
  return (
    <ScrollRevealWrapper>
      {/* Hero Banner */}
      <section className="relative h-72 md:h-96 flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/hero.png"
            alt="Delizz Restaurant interior — premium dining in Thirunelvely, Jaffna"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/50 to-charcoal/20" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto w-full px-5 lg:px-8 pb-10">
          <span className="inline-block text-xs font-body font-semibold text-gold-light uppercase tracking-[0.25em] mb-2">
            Our Story
          </span>
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-white">
            About Delizz
          </h1>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 lg:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="reveal-left">
              <span className="inline-block text-xs font-body font-semibold text-spice uppercase tracking-[0.25em] mb-3">
                Est. in Jaffna
              </span>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-charcoal mb-6">
                Where Two Culinary Worlds
                <span className="text-maroon"> Come Together</span>
              </h2>
              <div className="space-y-4 font-body text-gray-500 leading-relaxed">
                <p>
                  Delizz Restaurant was born from a simple belief — that the rich, aromatic
                  traditions of Indian cuisine and the bold, vibrant spirit of Sri Lankan
                  flavours deserve to share the same table.
                </p>
                <p>
                  Located on Palaly Road in the heart of Thirunelvely, Jaffna, our restaurant
                  is a gathering place for families, friends, and food lovers who appreciate
                  authentic taste, generous portions, and a warm dining atmosphere.
                </p>
                <p>
                  Our kitchen is led by chefs who understand the language of spice — from the
                  gentle warmth of cardamom and saffron to the fiery kick of Jaffna curry
                  powder. Every recipe is a conversation between two cultures, served with
                  care on every plate.
                </p>
              </div>
            </div>

            <div className="reveal-right">
              <div className="relative rounded-2xl overflow-hidden aspect-[4/5] shadow-lg">
                <Image
                  src="/images/dish-grilled-chicken.png"
                  alt="Grilled tandoori chicken prepared at Delizz Restaurant"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cuisine Identity */}
      <section className="py-20 lg:py-24 bg-charcoal text-white">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="reveal text-center max-w-3xl mx-auto">
            <span className="inline-block text-xs font-body font-semibold text-gold-light uppercase tracking-[0.25em] mb-3">
              Our Cuisine
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-white mb-6">
              Indian Cuisine With Sri Lankan Flavours
            </h2>
            <p className="font-body text-white/70 leading-relaxed text-lg">
              We don&apos;t just cook Indian food — we reimagine it through the lens of Sri Lankan
              culture. The result is something familiar yet excitingly new: biryanis infused with
              Jaffna spices, tandoori meats finished with coconut sambol, and curries that carry
              the soul of both traditions.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10 rounded-2xl overflow-hidden">
            <div className="bg-charcoal-light p-8 lg:p-10 text-center reveal">
              <span className="text-4xl block mb-4">🍛</span>
              <h3 className="font-heading text-lg font-semibold text-white mb-2">Indian Heritage</h3>
              <p className="font-body text-white/60 text-sm leading-relaxed">
                Rich curries, aromatic biryanis, smoky tandoori, and time-honoured recipes from across India.
              </p>
            </div>
            <div className="bg-charcoal-light p-8 lg:p-10 text-center reveal">
              <span className="text-4xl block mb-4">🌶️</span>
              <h3 className="font-heading text-lg font-semibold text-white mb-2">Sri Lankan Soul</h3>
              <p className="font-body text-white/60 text-sm leading-relaxed">
                Jaffna curry powder, coconut milk, kotthu, devilled preparations, and island-inspired bold flavours.
              </p>
            </div>
            <div className="bg-charcoal-light p-8 lg:p-10 text-center reveal">
              <span className="text-4xl block mb-4">🔥</span>
              <h3 className="font-heading text-lg font-semibold text-white mb-2">Bar &amp; Grill</h3>
              <p className="font-body text-white/60 text-sm leading-relaxed">
                Live charcoal grill, sizzling platters, smoky BBQ wings, and a relaxed bar atmosphere.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 lg:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="reveal text-center mb-14">
            <span className="inline-block text-xs font-body font-semibold text-spice uppercase tracking-[0.25em] mb-3">
              What We Stand For
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-charcoal">
              Our Values
            </h2>
          </div>

          <div className="stagger-children grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((val) => (
              <div
                key={val.title}
                className="bg-white rounded-2xl p-7 text-center shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <span className="text-4xl block mb-4">{val.icon}</span>
                <h3 className="font-heading text-lg font-semibold text-charcoal mb-2">
                  {val.title}
                </h3>
                <p className="font-body text-sm text-gray-500 leading-relaxed">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visit CTA */}
      <section className="py-16 lg:py-20 bg-cream-dark">
        <div className="max-w-4xl mx-auto px-5 lg:px-8 text-center reveal">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-charcoal mb-4">
            Come Experience Delizz
          </h2>
          <p className="font-body text-gray-500 mb-8 max-w-lg mx-auto">
            Visit us at {RESTAURANT.address.full}. We&apos;re open daily for lunch and dinner.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/reservation"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-maroon text-white font-body font-semibold text-sm hover:bg-maroon-dark transition-all duration-300 shadow-md"
            >
              Reserve a Table
            </Link>
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-charcoal/20 text-charcoal font-body font-semibold text-sm hover:bg-charcoal hover:text-white transition-all duration-300"
            >
              View Our Menu
            </Link>
          </div>
        </div>
      </section>
    </ScrollRevealWrapper>
  );
}
