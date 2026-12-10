import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: { absolute: "Contact Embrace Women's Healthcare | Colchester, VT Clinic & Telehealth" },
  description:
    "Contact our Colchester, VT women's health clinic at 302 Mountain View Drive, Suite 102B, call 802-735-9779, or send a secure message. In-person Thursdays, telehealth Tuesday, Friday, and Saturday.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return <ContactForm />;
}
