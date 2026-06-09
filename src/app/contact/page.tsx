import type { Metadata } from "next";
import { ContactClient } from "./ContactClient";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Delizz Restaurant at No. 87, Palaly Road, Thirunelvely, Jaffna. Call, WhatsApp, email, or get directions to visit us.",
};

export default function ContactPage() {
  return <ContactClient />;
}
