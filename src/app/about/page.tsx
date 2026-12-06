import type { Metadata } from "next";
import About from "@/components/About";

export const metadata: Metadata = {
  title: { absolute: "About Bethany Cook, WHNP-BC, CNM | Women's Health Nurse Practitioner in Vermont" },
  description:
    "Bethany Cook is a Women's Health Nurse Practitioner, Certified Nurse Midwife, and Menopause Society Certified Practitioner with over 20 years of experience, serving Vermont in Colchester and by telehealth.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return <About />;
}
