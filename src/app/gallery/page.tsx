import type { Metadata } from "next";
import { GalleryClient } from "./GalleryClient";

export const metadata: Metadata = {
  title: "Food Gallery",
  description:
    "Browse food photos, restaurant interior, bar and grill, and dining moments at Delizz Restaurant Jaffna.",
};

export default function GalleryPage() {
  return <GalleryClient />;
}
