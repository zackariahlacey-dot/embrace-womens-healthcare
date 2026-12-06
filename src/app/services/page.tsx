import type { Metadata } from "next";
import Services from "@/components/Services";

export const metadata: Metadata = {
  title: { absolute: "Women's Health Services in Colchester, VT | Gynecology, Menopause & Migraine Care" },
  description:
    "Annual exams, breast exams, gynecology care, menopause and hormone therapy, sexual and vaginal health, medical weight loss, and migraine treatment with trigger point injections and nerve blocks in Colchester, VT.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return <Services />;
}
