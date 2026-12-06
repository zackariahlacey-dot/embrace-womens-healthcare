import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, FileText, MessageCircleQuestion, PiggyBank, Send } from "lucide-react";
import { PATIENT_PORTAL_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "How to Submit a Superbill to Insurance",
  description:
    "How to use a superbill from Embrace Women's Healthcare to request out-of-network reimbursement from your insurance plan, step by step.",
};

const memberServicesQuestions = [
  "Do I have out-of-network benefits for outpatient or telehealth visits?",
  "What is my annual out-of-network deductible, and how much have I met so far?",
  "Once I meet my deductible, what percentage of the visit cost do you reimburse?",
  "How do I submit an out-of-network claim (online portal, mail, or fax), and do I need to attach a separate claim form?",
];

const portalLinkClass =
  "font-semibold text-[#1F2E4C] underline decoration-[#3AA5A0]/60 underline-offset-4 hover:decoration-[#3AA5A0]";

export default function SuperbillGuidePage() {
  return (
    <section className="bg-[#FAF8F5] px-4 pt-40 pb-20 sm:px-6 sm:pt-44 lg:pt-36 lg:px-8 lg:pb-28 border-t border-[#1F2E4C]/5">
      <div className="mx-auto max-w-3xl">
        <div className="mb-10">
          <Link
            href="/patient-info/patient-resources"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#3AA5A0] hover:text-[#1F2E4C] transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Patient Resources
          </Link>
          <div className="text-center">
            <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#3AA5A0] mb-3">
              Patient Information
            </p>
            <h1 className="font-serif italic text-3xl sm:text-4xl md:text-5xl text-[#1F2E4C] leading-tight">
              How to Submit a Superbill to Insurance
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[#3D4A66] font-sans tracking-wide">
              Using a superbill for out-of-network reimbursement
            </p>
          </div>
        </div>

        <article className="bg-white border border-[#1F2E4C]/10 rounded-3xl shadow-sm p-6 sm:p-10 md:p-12">
          <p className="text-sm sm:text-base text-[#3D4A66] leading-relaxed font-sans">
            Because Embrace Women&apos;s Healthcare is an out-of-network, self-pay practice, we do not bill insurance companies directly. Instead, you pay for your visit at the time of service, and, if your health plan includes out-of-network coverage, you can submit a superbill to request partial reimbursement or apply the visit toward your deductible. A superbill is simply an itemized medical receipt that lists the diagnosis and procedure codes your insurer requires.
          </p>

          {/* How to request */}
          <div className="mt-8 flex items-start gap-4 rounded-2xl border border-[#3AA5A0]/25 bg-[#3AA5A0]/10 px-5 py-4">
            <Send className="w-5 h-5 shrink-0 text-[#3AA5A0] mt-0.5" aria-hidden />
            <p className="text-sm sm:text-base text-[#1F2E4C] leading-relaxed">
              <span className="font-semibold">How to request yours:</span> We don&apos;t send superbills out automatically. Whenever you&apos;d like one, just message us through the{" "}
              <a href={PATIENT_PORTAL_URL} target="_blank" rel="noopener noreferrer" className={portalLinkClass}>
                patient portal
              </a>{" "}
              or let us know during your appointment and we will put it together for you.
            </p>
          </div>

          <h2 className="mt-12 mb-6 flex items-center gap-2.5 font-serif italic text-2xl sm:text-3xl text-[#1F2E4C] border-b border-[#1F2E4C]/15 pb-3">
            <FileText className="w-5 h-5 text-[#3AA5A0]" aria-hidden />
            How to File Your Claim
          </h2>

          <ol className="space-y-7">
            <Step number={1} title="Call your insurance plan first.">
              <p>
                Before submitting anything, flip over your insurance card, call Member Services, and ask:
              </p>
              <ul className="mt-3 space-y-2">
                {memberServicesQuestions.map((question) => (
                  <li key={question} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3AA5A0]" aria-hidden />
                    <span>{question}</span>
                  </li>
                ))}
              </ul>
            </Step>

            <Step number={2} title="Look over your superbill.">
              <p>
                Once your visit is paid and we send your superbill, double-check that your full legal name, date of birth, and mailing address match what your insurer has on file. Everything else (our NPI, Tax ID, service dates, CPT and ICD-10 codes, and proof of payment) is already included.
              </p>
            </Step>

            <Step number={3} title="Fill out your insurer's claim form, if they require one.">
              <p>
                Many insurers ask you to attach a brief out-of-network member claim form alongside your superbill. You can usually download it right from your online insurance account.
              </p>
            </Step>

            <Step number={4} title="Submit everything within your plan's deadline.">
              <p>
                Upload your superbill (and claim form, if needed) through your insurer&apos;s portal or app, or send it by mail. Most plans give you 90 to 180 days from your appointment date to file, and it is always smart to save a copy for your own records.
              </p>
            </Step>

            <Step number={5} title="Watch for your Explanation of Benefits (EOB).">
              <p>
                Most insurers take two to four weeks to process out-of-network claims. Afterward, they will send an EOB letting you know whether the charge went toward your deductible or if a reimbursement check is on the way.
              </p>
            </Step>
          </ol>

          <div className="mt-12 grid grid-cols-1 gap-5">
            <div className="flex items-start gap-4 rounded-2xl border border-[#1F2E4C]/10 bg-[#FAF8F5] px-5 py-4">
              <PiggyBank className="w-5 h-5 shrink-0 text-[#3AA5A0] mt-0.5" aria-hidden />
              <p className="text-sm sm:text-base text-[#3D4A66] leading-relaxed">
                <span className="font-semibold text-[#1F2E4C]">Using an HSA or FSA:</span> Even if your insurance plan does not reimburse for out-of-network care, you can use your Health Savings Account (HSA) or Flexible Spending Account (FSA) card to pay for your visits. Just save your superbill for your tax records.
              </p>
            </div>
            <div className="flex items-start gap-4 rounded-2xl border border-[#1F2E4C]/10 bg-[#FAF8F5] px-5 py-4">
              <MessageCircleQuestion className="w-5 h-5 shrink-0 text-[#3AA5A0] mt-0.5" aria-hidden />
              <p className="text-sm sm:text-base text-[#3D4A66] leading-relaxed">
                <span className="font-semibold text-[#1F2E4C]">Questions or revisions:</span> If your insurance company ever kicks a claim back asking for an additional detail or code clarification, reach out to us through the{" "}
                <a href={PATIENT_PORTAL_URL} target="_blank" rel="noopener noreferrer" className={portalLinkClass}>
                  patient portal
                </a>{" "}
                and we will take care of it.
              </p>
            </div>
          </div>
        </article>

        <div className="mt-10 text-center">
          <Link
            href="/self-pay-rates"
            className="inline-flex items-center gap-2 rounded-full border border-[#1F2E4C] text-[#1F2E4C] px-6 py-3 text-xs font-semibold uppercase tracking-wider transition-all duration-300 hover:bg-[#1F2E4C]/5"
          >
            View our Self-Pay Rates
          </Link>
        </div>
      </div>
    </section>
  );
}

function Step({
  number,
  title,
  children,
}: {
  number: number;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <li className="flex items-start gap-4">
      <span
        className="flex shrink-0 w-9 h-9 rounded-full bg-[#1F2E4C] text-[#FAF8F5] items-center justify-center font-serif text-lg font-semibold"
        aria-hidden
      >
        {number}
      </span>
      <div className="flex-1 text-sm sm:text-base text-[#3D4A66] leading-relaxed font-sans">
        <h3 className="font-serif text-lg md:text-xl font-semibold text-[#1F2E4C] leading-snug mb-1.5">
          <span className="sr-only">Step {number}: </span>
          {title}
        </h3>
        {children}
      </div>
    </li>
  );
}
