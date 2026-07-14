import type { Metadata } from "next";
import { MenuClient } from "./MenuClient";
import { fetchMenuItems } from "@/utils/googleSheets";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Explore the Delizz Restaurant menu featuring Indian dishes, Sri Lankan flavours, grill items, biryani, beverages, desserts, and chef specials in Jaffna.",
};

export const revalidate = 300; // Cache menu data for 5 minutes

export default async function MenuPage() {
  let menuItems = null;
  let categories = null;

  try {
    const sheetItems = await fetchMenuItems();
    if (sheetItems && sheetItems.length > 0) {
      menuItems = sheetItems;
      // Get unique categories from items
      const uniqueCats = Array.from(new Set(sheetItems.map(i => i.category))).filter(Boolean);
      categories = uniqueCats;
    }
  } catch (error) {
    console.error("Failed to fetch menu items from Google Sheets:", error);
  }

  return <MenuClient initialItems={menuItems} initialCategories={categories} />;
}
