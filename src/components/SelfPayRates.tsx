"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check, Info, ShieldCheck } from "lucide-react";

interface VisitPrice {
  title: string;
  price: string;
  duration: string;
  /** Optional qualifier shown under the title */
  detail?: string;
}

// Cards read left to right, top to bottom: New Patient Initial Visit first
// (top left), then the rest from highest price to lowest.
const telehealthVisits: VisitPrice[] = [
  { title: "New Patient Initial Visit", duration: "45-min visit", price: "$146.80" },
  { title: "Established Patient Follow-up Visit", duration: "30-min visit", price: "$112.80" },
  { title: "New Patient Acute Visit", duration: "30-min visit", price: "$97.20" },
  { title: "Established Patient Acute Visit", duration: "15-min visit", price: "$79.20" },
];

const inPersonVisits: VisitPrice[] = [
  { title: "New Patient Initial Visit", duration: "45-min visit", price: "$180.00" },
  { title: "Annual Wellness Exam", duration: "45-min visit", price: "$235.00" },
  {
    title: "Trigger Point Injections & Nerve Blocks",
    duration: "In-clinic procedure",
    detail: "(Established, pre-evaluated patients)",
    price: "$200.00",
  },
  { title: "Established Patient Follow-up Visit", duration: "30-min visit", price: "$145.00" },
  { title: "New Patient Acute Visit", duration: "30-min visit", price: "$130.00" },
  { title: "Established Patient Acute Visit", duration: "15-min visit", price: "$110.00" },
];

const superbillGuideHref = "/patient-info/patient-resources/how-to-submit-a-superbill";

const guidelines: { label: string; text: ReactNode }[] = [
  {
    label: "Hybrid Care",
    text: "Services are provided via telehealth or in-person at our clinic on Thursdays.",
  },
  {
    label: "Additional Procedures",
    text: "For in-office procedures that are not listed above, please contact us prior to your visit for a Good Faith Estimate of expected charges.",
  },
  {
    label: "Labs & Prescriptions",
    text: "Lab orders and prescriptions are sent to your facility of choice and are subject to your insurance or private pay ($35 Lab Interpretation Fee applies).",
  },
  {
    label: "Insurance & Superbills",
    text: (
      <>
        We are an out-of-network, self-pay practice and do not participate with insurance. Itemized superbills are available upon request to submit for insurance reimbursement.{" "}
        <Link
          href={superbillGuideHref}
          className="font-semibold text-[#1F2E4C] underline decoration-[#3AA5A0]/60 underline-offset-4 hover:decoration-[#3AA5A0]"
        >
          How to submit a superbill
        </Link>
      </>
    ),
  },
  {
    label: "Payment",
    text: "Payment is due at the time of service.",
  },
  {
    label: "Cancellation / No-Show Fees",
    text: "Cancellations less than 24 hours before appointment time will be charged $25 for the 1st occurrence, $50 for the 2nd occurrence, and result in termination from the practice on the 3rd occurrence.",
  },
];

export default function SelfPayRates() {
  return (
    <section
      id="self-pay-rates"
      className="bg-[#FAF8F5] px-4 pt-40 pb-20 sm:px-6 sm:pt-44 lg:pt-36 lg:px-8 lg:pb-28 scroll-mt-20 border-t border-[#1F2E4C]/5"
    >
      <div className="mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <motion.h1
            className="font-serif italic text-3xl sm:text-4xl md:text-5xl text-[#1F2E4C]"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Self-Pay Rates
          </motion.h1>
          <motion.p
            className="mt-3 text-sm sm:text-base text-[#3D4A66] font-sans tracking-wide max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            We are upfront about patient out-of-pocket costs. What you see below is what you pay. No hidden fees, no surprise billing.
          </motion.p>
        </div>

        <motion.div
          className="mx-auto max-w-3xl mb-12 flex items-center gap-3 rounded-2xl border border-[#3AA5A0]/25 bg-[#3AA5A0]/10 px-5 py-4 shadow-sm"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
        >
          <ShieldCheck className="w-5 h-5 shrink-0 text-[#3AA5A0]" aria-hidden />
          <p className="text-xs sm:text-sm text-[#1F2E4C] leading-relaxed">
            All services are currently self-pay. An itemized superbill is available upon request for patients who wish to ask their commercial insurer about reimbursement; reimbursement is not guaranteed.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Pricing + Guidelines */}
          <div className="lg:col-span-7 space-y-10 text-left">
            {/* Section 1: Telehealth Visits */}
            <RateSection title="Telehealth Visits" tag="Virtual" visits={telehealthVisits} />

            {/* Section 2: In-Person Clinic Visits (Thursdays) */}
            <RateSection title="In-Person Clinic Visits" tag="Thursdays" visits={inPersonVisits} />

            {/* Billing Details & Guidelines */}
            <motion.div
              className="bg-[#EAE5D9]/40 border border-[#1F2E4C]/10 rounded-3xl p-6 md:p-8 shadow-sm space-y-4"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <h2 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1F2E4C] mb-2">
                <Info className="w-4 h-4 text-[#3AA5A0]" />
                Billing Details &amp; Guidelines
              </h2>
              <ul className="space-y-3">
                {guidelines.map((item) => (
                  <li key={item.label} className="flex items-start gap-3 text-xs sm:text-sm text-[#3D4A66]">
                    <span className="flex shrink-0 w-5 h-5 rounded-full bg-[#FAF8F5] border border-[#1F2E4C]/10 items-center justify-center text-[#3AA5A0] mt-0.5 shadow-sm">
                      <Check className="w-3 h-3" />
                    </span>
                    <span className="leading-relaxed">
                      <span className="font-semibold text-[#1F2E4C]">{item.label}:</span> {item.text}
                    </span>
                  </li>
                ))}
              </ul>

              <p className="mt-4 pt-4 border-t border-[#1F2E4C]/10 text-xs sm:text-sm italic text-[#3D4A66] leading-relaxed">
                Life happens. If you cannot make your appointment due to an emergency and have a cancellation with less than 24 hours&apos; notice, we respect your time and you will not be charged a no-show fee.
              </p>
            </motion.div>
          </div>

          {/* Right: Image */}
          <motion.div
            className="lg:col-span-5 flex justify-center lg:sticky lg:top-40"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative w-full max-w-[360px] aspect-[4/5] overflow-hidden rounded-2xl border-4 border-[#EAE5D9] shadow-lg bg-white group">
              <Image
                src="/womens-healthcare-vermont-transparent-pricing.avif"
                alt="Accessible, personalized women's healthcare with transparent, upfront pricing"
                fill
                sizes="(max-width: 640px) 100vw, 20rem"
                className="object-cover transition-transform duration-500 group-hover:scale-102"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function RateSection({ title, tag, visits }: { title: string; tag: string; visits: VisitPrice[] }) {
  return (
    <div>
      <div className="flex items-baseline justify-between mb-4 pb-2 border-b border-[#1F2E4C]/15">
        <h2 className="font-serif italic text-xl md:text-2xl text-[#1F2E4C] font-semibold">
          {title}
        </h2>
        <span className="text-sm sm:text-base font-bold uppercase tracking-wider text-[#3AA5A0]">
          {tag}
        </span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {visits.map((visit, i) => (
          <PriceCard key={visit.title} visit={visit} delay={(i % 2) * 0.08} />
        ))}
      </div>
    </div>
  );
}

function PriceCard({ visit, delay }: { visit: VisitPrice; delay: number }) {
  return (
    <motion.div
      className="flex flex-col bg-white border border-[#1F2E4C]/10 rounded-2xl p-5 shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-0.5"
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay }}
    >
      <p className="text-[10px] font-semibold uppercase tracking-wider text-[#3AA5A0]">
        {visit.duration}
      </p>
      <h3 className="font-serif text-base md:text-lg font-semibold text-[#1F2E4C] leading-tight mt-1">
        {visit.title}
      </h3>
      {visit.detail && (
        <p className="mt-1 text-[11px] text-[#3D4A66] leading-snug">{visit.detail}</p>
      )}
      <p className="mt-auto pt-3 font-serif text-2xl md:text-3xl font-semibold text-[#1F2E4C]">
        {visit.price}
      </p>
    </motion.div>
  );
}
