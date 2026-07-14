import type { Metadata } from "next";
import { OffersClient } from "./OffersClient";
import { fetchOffers } from "@/utils/googleSheets";

export const metadata: Metadata = {
  title: "Offers & Specials",
  description:
    "Check out today's specials, weekend offers, family packs, and combo meals at Delizz Restaurant Jaffna.",
};

export const revalidate = 300; // Cache offers data for 5 minutes

export default async function OffersPage() {
  let offers = null;

  try {
    const sheetOffers = await fetchOffers();
    if (sheetOffers && sheetOffers.length > 0) {
      offers = sheetOffers.map((o) => ({
        title: o.title,
        subtitle: o.badge || "Special Offer",
        description: o.description,
        price: o.price ? `Rs. ${o.price}` : undefined,
        originalPrice: o.originalPrice ? `Rs. ${o.originalPrice}` : undefined,
        image: o.image,
        badge: o.badge || "Special",
        badgeColor: o.badge === "Family Pack" ? "bg-green" : o.badge === "Weekend Offer" ? "bg-maroon" : "bg-spice",
        whatsappText: `Hello Delizz Restaurant, I would like to order the offer: ${o.title}${o.price ? ` at Rs. ${o.price}` : ''}.`,
      }));
    }
  } catch (error) {
    console.error("Failed to fetch offers from Google Sheets:", error);
  }

  return <OffersClient initialOffers={offers} />;
}
