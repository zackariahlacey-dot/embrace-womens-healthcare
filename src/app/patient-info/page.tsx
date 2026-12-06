import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SPEAKING_EVENTS_PATH } from "@/lib/speaking-events";

export const metadata: Metadata = {
  title: "Patient Info",
};

const links = [
  {
    href: "/patient-info/patient-resources",
    title: "Patient Resources",
    desc: "Helpful guides for patients, including how to submit a superbill to your insurance.",
  },
  {
    href: "/patient-info/newsletters",
    title: "Newsletters",
    desc: "Bethany's wellness newsletters: practical reading on midlife, hormones, and women's health.",
  },
  {
    href: SPEAKING_EVENTS_PATH,
    title: "Speaking Events and Media",
    desc: "Bethany's upcoming speaking sessions at the Colchester Recreation Center, with dates, topics, and registration details.",
  },
  {
    href: "/patient-info/patient-portal",
    title: "Patient Portal",
    desc: "Sign in to your account, manage appointments, and access your records.",
  },
];

export default function PatientInfoPage() {
  return (
    <section className="bg-[#FAF8F5] px-4 pt-52 pb-20 sm:px-6 sm:pt-48 lg:pt-40 lg:px-8 lg:pb-28 border-t border-[#1F2E4C]/5">
      <div className="mx-auto max-w-5xl">
        <div className="text-center mb-12">
          <h1 className="font-serif italic text-3xl sm:text-4xl md:text-5xl text-[#1F2E4C] mb-4">
            Patient Info
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#3D4A66] font-sans tracking-wide max-w-2xl mx-auto">
            Helpful information and resources for new and current patients.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group flex flex-col bg-white border border-[#1F2E4C]/10 rounded-2xl p-6 shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-0.5"
            >
              <h2 className="font-serif text-lg md:text-xl font-semibold text-[#1F2E4C] mb-2">
                {link.title}
              </h2>
              <p className="text-sm text-[#3D4A66]/80 leading-relaxed font-sans mb-4 flex-1">
                {link.desc}
              </p>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#3AA5A0] group-hover:text-[#1F2E4C] transition-colors">
                Learn more
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
