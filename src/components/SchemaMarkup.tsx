import { RESTAURANT } from "@/lib/constants";

export function SchemaMarkup() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: RESTAURANT.name,
    description: RESTAURANT.tagline,
    url: "https://delizzrestaurant.com",
    telephone: RESTAURANT.phone.international,
    email: RESTAURANT.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: RESTAURANT.address.street,
      addressLocality: RESTAURANT.address.city,
      addressRegion: RESTAURANT.address.area,
      addressCountry: "LK",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "9.6937",
      longitude: "80.0098",
    },
    servesCuisine: RESTAURANT.cuisine,
    priceRange: RESTAURANT.priceRange,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Sunday"],
        opens: "11:00",
        closes: "22:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Friday", "Saturday"],
        opens: "11:00",
        closes: "23:00",
      },
    ],
    sameAs: [
      RESTAURANT.social.instagram.url,
      RESTAURANT.social.facebook.url,
    ],
    image: "https://delizzrestaurant.com/images/hero.webp",
    hasMenu: "https://delizzrestaurant.com/menu",
    acceptsReservations: "true",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
