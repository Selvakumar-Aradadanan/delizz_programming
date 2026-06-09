import type { Metadata } from "next";
import { AboutClient } from "./AboutClient";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Delizz Restaurant — a premium Jaffna restaurant offering Indian cuisine with Sri Lankan flavours in a warm, modern dining environment.",
};

export default function AboutPage() {
  return <AboutClient />;
}
