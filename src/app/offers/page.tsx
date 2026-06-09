import type { Metadata } from "next";
import { OffersClient } from "./OffersClient";

export const metadata: Metadata = {
  title: "Offers & Specials",
  description:
    "Check out today's specials, weekend offers, family packs, and combo meals at Delizz Restaurant Jaffna.",
};

export default function OffersPage() {
  return <OffersClient />;
}
