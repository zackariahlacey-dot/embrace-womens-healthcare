import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, FileText } from "lucide-react";

export const metadata: Metadata = {
  title: "Patient Resources",
  description:
    "Patient resources from Embrace Women's Healthcare, including how to submit a superbill to your insurance for out-of-network reimbursement.",
};

const resources = [
  {
    href: "/patient-info/patient-resources/how-to-submit-a-superbill",
    label: "Patient Handout",
    title: "How to Submit a Superbill to Insurance",
    desc: "A step-by-step guide to using a superbill for out-of-network reimbursement, from the questions to ask your insurance plan to filing your claim.",
  },
];

export default function PatientResourcesPage() {
  return (
    <section className="bg-[#FAF8F5] px-4 pt-52 pb-20 sm:px-6 sm:pt-48 lg:pt-40 lg:px-8 lg:pb-28 border-t border-[#1F2E4C]/5">
      <div className="mx-auto max-w-3xl">
        <div className="mb-10">
          <Link
            href="/patient-info"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#3AA5A0] hover:text-[#1F2E4C] transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Patient Info
          </Link>
          <div className="text-center">
            <h1 className="font-serif italic text-3xl sm:text-4xl md:text-5xl text-[#1F2E4C]">
              Patient Resources
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[#3D4A66] font-sans tracking-wide">
              Guides and tools to support you before and after your visit
            </p>
          </div>
        </div>

        <div className="space-y-5">
          {resources.map((resource) => (
            <Link
              key={resource.href}
              href={resource.href}
              className="group flex items-start gap-5 bg-white border border-[#1F2E4C]/10 rounded-2xl p-6 shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-0.5"
            >
              <div className="flex shrink-0 w-12 h-12 rounded-full bg-[#EAE5D9] border border-[#1F2E4C]/10 items-center justify-center text-[#3AA5A0]">
                <FileText className="w-6 h-6" aria-hidden />
              </div>
              <div className="flex-1">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#3AA5A0]">
                  {resource.label}
                </p>
                <h2 className="mt-1 font-serif text-lg md:text-xl font-semibold text-[#1F2E4C]">
                  {resource.title}
                </h2>
                <p className="mt-2 text-sm text-[#3D4A66]/80 leading-relaxed font-sans">
                  {resource.desc}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#3AA5A0] group-hover:text-[#1F2E4C] transition-colors">
                  Read the guide
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
