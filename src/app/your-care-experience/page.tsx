import type { Metadata } from "next";
import CareExperience from "@/components/CareExperience";

export const metadata: Metadata = {
  title: "Your Care Experience",
  alternates: { canonical: "/your-care-experience" },
  description:
    "How care works at Embrace Women's Healthcare: a hybrid practice with Thursday in-clinic visits in Colchester, VT and flexible, extended telehealth hours.",
};

export default function CareExperiencePage() {
  return <CareExperience />;
}
