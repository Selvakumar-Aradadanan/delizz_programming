// ============================================================
// DELIZZ RESTAURANT — Constants & Business Information
// ============================================================

export const RESTAURANT = {
  name: "Delizz Restaurant",
  tagline: "Indian Cuisine With Sri Lankan Flavours",
  type: "Restaurant, Bar and Grill",
  address: {
    street: "No. 87, Palaly Road",
    area: "Thirunelvely",
    city: "Jaffna",
    country: "Sri Lanka",
    full: "No. 87, Palaly Road, Thirunelvely, Jaffna, Sri Lanka",
  },
  phone: {
    display: "077 990 0280",
    international: "+94 77 990 0280",
    href: "tel:+94779900280",
  },
  email: "delizzrestaurant@gmail.com",
  social: {
    instagram: {
      handle: "delizz.restaurant",
      url: "https://www.instagram.com/delizz.restaurant",
    },
    facebook: {
      handle: "delizzrestaurant",
      url: "https://www.facebook.com/delizzrestaurant",
    },
  },
  whatsapp: {
    number: "94779900280",
    url: "https://wa.me/94779900280",
  },
  maps: {
    embed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3932.5!2d80.0098!3d9.6937!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sDelizz+Restaurant!5e0!3m2!1sen!4v1700000000000",
    directions: "https://www.google.com/maps/dir/?api=1&destination=No.+87,+Palaly+Road,+Thirunelvely,+Jaffna,+Sri+Lanka",
  },
  hours: [
    { day: "Monday", time: "11:00 AM – 10:00 PM" },
    { day: "Tuesday", time: "11:00 AM – 10:00 PM" },
    { day: "Wednesday", time: "11:00 AM – 10:00 PM" },
    { day: "Thursday", time: "11:00 AM – 10:00 PM" },
    { day: "Friday", time: "11:00 AM – 11:00 PM" },
    { day: "Saturday", time: "11:00 AM – 11:00 PM" },
    { day: "Sunday", time: "11:00 AM – 10:00 PM" },
  ],
  cuisine: ["Indian Cuisine", "Sri Lankan Cuisine", "Bar and Grill"],
  priceRange: "$$",
} as const;

// ── Navigation Links ──
export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/menu" },
  { label: "About", href: "/about" },
  { label: "Gallery", href: "/gallery" },
  { label: "Offers", href: "/offers" },
  { label: "Reservation", href: "/reservation" },
  { label: "Contact", href: "/contact" },
] as const;

// ── WhatsApp Helpers ──
export function buildWhatsAppURL(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${RESTAURANT.whatsapp.number}?text=${encoded}`;
}

export function buildOrderMessage(
  items: { name: string; quantity: number }[]
): string {
  const itemLines = items
    .map((item, i) => `${i + 1}. ${item.name} x ${item.quantity}`)
    .join("\n");

  return `Hello Delizz Restaurant, I would like to place an order.\n\nItems:\n${itemLines}\n\nName:\nPickup / Delivery:\nAddress:`;
}

export function buildReservationMessage(data: {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  request?: string;
}): string {
  let msg = `Hello Delizz Restaurant, I would like to reserve a table.\n\nName: ${data.name}\nPhone: ${data.phone}\nDate: ${data.date}\nTime: ${data.time}\nGuests: ${data.guests}`;
  if (data.request) {
    msg += `\nSpecial Request: ${data.request}`;
  }
  return msg;
}

// ── SEO Constants ──
export const SEO = {
  siteName: "Delizz Restaurant",
  siteUrl: "https://delizzrestaurant.com",
  locale: "en_LK",
  keywords: [
    "Delizz Restaurant",
    "Delizz Restaurant Jaffna",
    "Restaurant in Jaffna",
    "Restaurant in Thirunelvely",
    "Indian cuisine in Jaffna",
    "Sri Lankan flavours restaurant",
    "Bar and grill in Jaffna",
    "Food and drink in Jaffna",
    "Restaurant near Palaly Road",
    "Best restaurant in Jaffna",
  ],
} as const;
