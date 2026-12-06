import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SpeakingEvents } from "@/components/SpeakingEvents";

export const metadata: Metadata = {
  title: "Speaking Events and Media",
  description:
    "Upcoming speaking events with Bethany Cook, WHNP-BC, CNM at the Colchester Recreation Center, covering hormones across the lifetime and bone and muscle health.",
};

export default function SpeakingEventsAndMediaPage() {
  return (
    <section className="bg-[#FAF8F5] px-4 pt-40 pb-20 sm:px-6 sm:pt-44 lg:pt-36 lg:px-8 lg:pb-28 border-t border-[#1F2E4C]/5">
      <div className="mx-auto max-w-4xl">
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
              Speaking Events and Media
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[#3D4A66] font-sans tracking-wide">
              Join Bethany in person for community talks on women&apos;s health
            </p>
          </div>
        </div>

        <SpeakingEvents />
      </div>
    </section>
  );
}
