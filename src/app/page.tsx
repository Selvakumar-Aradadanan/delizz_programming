import type { Metadata } from "next";
import { HomeClient } from "./HomeClient";
import { fetchMenuItems, fetchGalleryImages, fetchSettings } from "@/utils/googleSheets";

export const metadata: Metadata = {
  title: "Delizz Restaurant | Indian Cuisine with Sri Lankan Flavours in Jaffna",
  description:
    "Experience the finest Indian cuisine blended with authentic Sri Lankan flavours at Delizz Restaurant in Thirunelvely, Jaffna. Dine-in, delivery, and event catering available.",
};

export const revalidate = 300; // Cache homepage data for 5 minutes

export default async function HomePage() {
  let featuredDishes = null;
  let galleryPreview = null;
  let settings = null;
  let categories = null;

  try {
    const [sheetItems, sheetImages, sheetSettings] = await Promise.all([
      fetchMenuItems(),
      fetchGalleryImages(),
      fetchSettings(),
    ]);

    settings = sheetSettings;

    if (sheetItems && sheetItems.length > 0) {
      // Get the first 4 items as featured dishes
      featuredDishes = sheetItems.slice(0, 4).map((item) => ({
        name: item.name,
        description: item.description,
        price: `Rs. ${item.price}`,
        image: item.image,
        badge: item.badges[0] ? (
          item.badges[0] === 'chef-special' ? 'Chef Special' :
          item.badges[0] === 'popular' ? 'Popular' :
          item.badges[0] === 'sri-lankan' ? 'Sri Lankan' : 'Special'
        ) : undefined,
      }));

      // Dynamically calculate category counts based on sheets
      const counts: Record<string, number> = {};
      sheetItems.forEach(item => {
        counts[item.category] = (counts[item.category] || 0) + 1;
      });

      // Icons mapping for visual delight
      const categoryIcons: Record<string, string> = {
        "Starters": "🫕",
        "Indian Dishes": "🍛",
        "Sri Lankan Specials": "🌶️",
        "Grill Items": "🔥",
        "Rice & Biryani": "🍚",
        "Beverages": "🥤",
        "Desserts": "🍰",
        "Noodles & Kottu": "🍝",
      };

      // Create categories dynamic list
      const uniqueCats = Array.from(new Set(sheetItems.map(i => i.category))).filter(Boolean);
      categories = uniqueCats.map(cat => ({
        name: cat,
        icon: categoryIcons[cat] || "🍛",
        count: counts[cat] || 0
      }));
    }

    if (sheetImages && sheetImages.length > 0) {
      galleryPreview = sheetImages.slice(0, 4).map((img, i) => ({
        src: img.src,
        alt: img.alt,
        span: i === 0 ? "lg:col-span-2 lg:row-span-2" : i === 3 ? "col-span-2 lg:col-span-2" : "",
      }));
    }
  } catch (error) {
    console.error("Failed to load Google Sheet data for Home:", error);
  }

  return (
    <HomeClient
      initialFeaturedDishes={featuredDishes}
      initialGalleryPreview={galleryPreview}
      initialCategories={categories}
      initialSettings={settings}
    />
  );
}
