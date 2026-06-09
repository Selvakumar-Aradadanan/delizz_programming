import type { Metadata } from "next";
import { MenuClient } from "./MenuClient";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Explore the Delizz Restaurant menu featuring Indian dishes, Sri Lankan flavours, grill items, biryani, beverages, desserts, and chef specials in Jaffna.",
};

export default function MenuPage() {
  return <MenuClient />;
}
