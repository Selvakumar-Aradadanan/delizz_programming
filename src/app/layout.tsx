import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import dynamic from "next/dynamic";
import { RESTAURANT, SEO } from "@/lib/constants";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SchemaMarkup } from "@/components/SchemaMarkup";
import { CartProvider } from "@/context/cart";
import "./globals.css";

// Dynamically imported — not needed on initial paint, loaded after hydration
const CartDrawer = dynamic(
  () => import("@/components/CartDrawer").then((m) => m.CartDrawer),
  { ssr: false }
);
const MobileActionBar = dynamic(
  () => import("@/components/MobileActionBar").then((m) => m.MobileActionBar),
  { ssr: false }
);

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SEO.siteUrl),
  title: {
    default: "Delizz Restaurant Jaffna | Indian Cuisine With Sri Lankan Flavours",
    template: "%s | Delizz Restaurant Jaffna",
  },
  description:
    "Delizz Restaurant in Thirunelvely, Jaffna offers Indian cuisine with Sri Lankan flavours, bar and grill dishes, dine-in, reservations, and WhatsApp ordering.",
  keywords: [...SEO.keywords],
  authors: [{ name: RESTAURANT.name }],
  openGraph: {
    type: "website",
    locale: SEO.locale,
    siteName: SEO.siteName,
    title: "Delizz Restaurant Jaffna | Indian Cuisine With Sri Lankan Flavours",
    description:
      "Delizz Restaurant in Thirunelvely, Jaffna offers Indian cuisine with Sri Lankan flavours, bar and grill dishes, dine-in, reservations, and WhatsApp ordering.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Delizz Restaurant Jaffna | Indian Cuisine With Sri Lankan Flavours",
    description:
      "Delizz Restaurant in Thirunelvely, Jaffna offers Indian cuisine with Sri Lankan flavours, bar and grill dishes, dine-in, reservations, and WhatsApp ordering.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${dmSans.variable} h-full`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col antialiased">
        <CartProvider>
          <SchemaMarkup />
          <Header />
          <CartDrawer />
          <main className="flex-1">{children}</main>
          <Footer />
          <MobileActionBar />
        </CartProvider>
      </body>
    </html>
  );
}
