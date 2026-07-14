import type { Metadata } from "next";
import { GalleryClient } from "./GalleryClient";
import { fetchGalleryImages } from "@/utils/googleSheets";

export const metadata: Metadata = {
  title: "Food Gallery",
  description:
    "Browse food photos, restaurant interior, bar and grill, and dining moments at Delizz Restaurant Jaffna.",
};

export const revalidate = 300; // Cache gallery data for 5 minutes

export default async function GalleryPage() {
  let images = null;

  try {
    const sheetImages = await fetchGalleryImages();
    if (sheetImages && sheetImages.length > 0) {
      images = sheetImages.map(img => ({
        src: img.src,
        alt: img.alt,
        category: img.category as any,
      }));
    }
  } catch (error) {
    console.error("Failed to fetch gallery images from Google Sheets:", error);
  }

  return <GalleryClient initialImages={images} />;
}
