// Server Component — no "use client" directive
import Image from "next/image";
import { ScrollRevealWrapper } from "@/components/ScrollRevealWrapper";
import { buildWhatsAppURL } from "@/lib/constants";

interface Offer {
  title: string;
  subtitle: string;
  description: string;
  price?: string;
  originalPrice?: string;
  image: string;
  badge: string;
  badgeColor: string;
  whatsappText: string;
}

const OFFERS: Offer[] = [
  {
    title: "Hyderabadi Chicken Biryani",
    subtitle: "Today's Special",
    description:
      "Our signature biryani with fragrant saffron rice, tender chicken, and a side of raita and mirchi ka salan.",
    price: "Rs. 750",
    originalPrice: "Rs. 850",
    image: "/images/dish-biryani.png",
    badge: "Today's Special",
    badgeColor: "bg-spice",
    whatsappText:
      "Hello Delizz Restaurant, I would like to order the Today's Special — Hyderabadi Chicken Biryani at Rs. 750.",
  },
  {
    title: "Weekend Grill Platter",
    subtitle: "Friday & Saturday",
    description:
      "A sharing platter of tandoori chicken, seekh kebab, BBQ wings, and grilled prawns. Served with naan and three dipping sauces.",
    price: "Rs. 1,800",
    originalPrice: "Rs. 2,200",
    image: "/images/dish-grilled-chicken.png",
    badge: "Weekend Offer",
    badgeColor: "bg-maroon",
    whatsappText:
      "Hello Delizz Restaurant, I am interested in the Weekend Grill Platter offer at Rs. 1,800.",
  },
  {
    title: "Family Feast Pack",
    subtitle: "For 4 People",
    description:
      "Chicken Biryani, Butter Chicken, 4 Naan, Mixed Raita, 4 Fresh Lime Juice, and 4 Gulab Jamun.",
    price: "Rs. 3,200",
    originalPrice: "Rs. 3,800",
    image: "/images/dish-biryani.png",
    badge: "Family Pack",
    badgeColor: "bg-green",
    whatsappText:
      "Hello Delizz Restaurant, I am interested in the Family Feast Pack for 4 people at Rs. 3,200.",
  },
  {
    title: "Kottu Combo",
    subtitle: "Lunch Special",
    description:
      "Any kottu variety + Fresh Lime Juice + a dessert of your choice. Available Monday–Friday, 11 AM – 3 PM.",
    price: "Rs. 780",
    originalPrice: "Rs. 950",
    image: "/images/dish-kottu.png",
    badge: "Combo Meal",
    badgeColor: "bg-gold-muted",
    whatsappText:
      "Hello Delizz Restaurant, I am interested in the Kottu Combo lunch special at Rs. 780.",
  },
  {
    title: "Seafood Saturday",
    subtitle: "Every Saturday",
    description:
      "Devilled Prawns + Grilled Fish Steak + Seafood Kottu — our premium seafood trio served with steamed rice.",
    price: "Rs. 2,500",
    originalPrice: "Rs. 3,150",
    image: "/images/dish-seafood.png",
    badge: "Limited Time",
    badgeColor: "bg-spice",
    whatsappText:
      "Hello Delizz Restaurant, I would like to order the Seafood Saturday offer at Rs. 2,500.",
  },
  {
    title: "Party & Event Catering",
    subtitle: "Custom Packages",
    description:
      "Planning a birthday, anniversary, or office party? Let us create a custom catering menu for your event.",
    image: "/images/hero.png",
    badge: "Events",
    badgeColor: "bg-charcoal",
    whatsappText:
      "Hello Delizz Restaurant, I am interested in your party/event catering packages. Please share details.",
  },
];

interface OffersClientProps {
  initialOffers?: Offer[] | null;
}

export function OffersClient({ initialOffers }: OffersClientProps = {}) {
  const displayOffers = initialOffers || OFFERS;

  return (
    <ScrollRevealWrapper>
      {/* Hero Banner */}
      <section className="relative h-64 md:h-80 flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/dish-grilled-chicken.png"
            alt="Special offers at Delizz Restaurant Jaffna"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/50 to-charcoal/30" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto w-full px-5 lg:px-8 pb-8">
          <span className="inline-block text-xs font-body font-semibold text-gold-light uppercase tracking-[0.25em] mb-2">
            Save More, Eat More
          </span>
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-white">
            Offers &amp; Specials
          </h1>
        </div>
      </section>

      {/* Offers Grid */}
      <section className="py-14 lg:py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {displayOffers.map((offer, i) => (
              <div
                key={i}
                className="reveal group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-500"
              >
                {/* Image */}
                <div className="relative h-56 lg:h-64 overflow-hidden">
                  <Image
                    src={offer.image}
                    alt={`${offer.title} — ${offer.badge} at Delizz Restaurant`}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    loading="lazy"
                  />
                  <div className="absolute top-4 left-4">
                    <span
                      className={`px-4 py-1.5 rounded-full text-[11px] font-body font-bold uppercase tracking-wider text-white ${offer.badgeColor}`}
                    >
                      {offer.badge}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 lg:p-7">
                  <span className="text-xs font-body font-medium text-spice uppercase tracking-wider">
                    {offer.subtitle}
                  </span>
                  <h3 className="font-heading text-xl lg:text-2xl font-bold text-charcoal mt-1 mb-3">
                    {offer.title}
                  </h3>
                  <p className="font-body text-sm text-gray-500 leading-relaxed mb-5">
                    {offer.description}
                  </p>

                  <div className="flex items-center justify-between">
                    {offer.price ? (
                      <div className="flex items-center gap-3">
                        <span className="font-heading text-2xl font-bold text-maroon">
                          {offer.price}
                        </span>
                        {offer.originalPrice && (
                          <span className="font-body text-sm text-gray-400 line-through">
                            {offer.originalPrice}
                          </span>
                        )}
                      </div>
                    ) : (
                      <span className="font-body text-sm font-semibold text-gray-500">
                        Custom pricing
                      </span>
                    )}

                    <a
                      href={buildWhatsAppURL(offer.whatsappText)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-maroon text-white text-xs font-body font-bold hover:bg-maroon-dark transition-all duration-300"
                    >
                      Order Now
                      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </ScrollRevealWrapper>
  );
}
