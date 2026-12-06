import type { Metadata } from "next";
import SelfPayRates from "@/components/SelfPayRates";

export const metadata: Metadata = {
  title: "Self-Pay Rates",
  description:
    "Transparent self-pay rates for telehealth visits and in-person clinic visits in Colchester, VT at Embrace Women's Healthcare.",
};

export default function SelfPayRatesPage() {
  return <SelfPayRates />;
}
