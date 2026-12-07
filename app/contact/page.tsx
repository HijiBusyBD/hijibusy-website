import type { Metadata } from "next";
import ContactClient from "./ContactClient";

export const metadata: Metadata = {
  title: "Contact — HijiBusy",
  description:
    "Contact HijiBusy for course inquiries, product information, or business collaboration. Reach us on WhatsApp or email.",
};

export default function ContactPage() {
  return <ContactClient />;
}
