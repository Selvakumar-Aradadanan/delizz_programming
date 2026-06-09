import type { Metadata } from "next";
import { ReservationClient } from "./ReservationClient";

export const metadata: Metadata = {
  title: "Reserve a Table",
  description:
    "Reserve a table at Delizz Restaurant, Thirunelvely, Jaffna. Fill in your details and we'll confirm your booking via WhatsApp.",
};

export default function ReservationPage() {
  return <ReservationClient />;
}
