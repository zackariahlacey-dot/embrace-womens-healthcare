import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { towns } from "@/lib/towns";

export const metadata: Metadata = {
  title: { absolute: "Women's Health Care in Colchester, Burlington & Across Vermont | Areas We Serve" },
  description:
    "Embrace Women's Healthcare serves Colchester, Burlington, South Burlington, Essex Junction, Winooski, Williston, Milton, Shelburne, St. Albans, and the Champlain Islands with in-person visits in Colchester and telehealth across Vermont.",
  alternates: { canonical: "/locations" },
};

const areas = ["Chittenden County", "Franklin County", "Grand Isle County"] as const;

export default function LocationsPage() {
  return (
    <section className="bg-[#FAF8F5] px-4 pt-40 pb-20 sm:px-6 sm:pt-44 lg:px-8 lg:pt-36 lg:pb-28 border-t border-[#1F2E4C]/5">
      <div className="mx-auto max-w-5xl">
        <div className="text-center mb-12">
          <h1 className="font-serif italic text-3xl sm:text-4xl md:text-5xl text-[#1F2E4C]">
            Areas We Serve
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#3D4A66] font-sans tracking-wide max-w-2xl mx-auto leading-relaxed">
            In-person visits at our Colchester clinic on Thursdays, and telehealth for patients anywhere in Vermont.
          </p>
        </div>

        {areas.map((area) => (
          <div key={area} className="mb-10">
            <h2 className="font-serif text-xl md:text-2xl font-semibold text-[#1F2E4C] mb-4 border-b border-[#1F2E4C]/15 pb-2">
              {area}
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {towns
                .filter((town) => town.area === area)
                .map((town) => (
                  <li key={town.slug}>
                    <Link
                      href={`/locations/${town.slug}`}
                      className="group flex items-center justify-between rounded-2xl border border-[#1F2E4C]/10 bg-white px-4 py-3.5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
                    >
                      <span className="font-serif text-base font-semibold text-[#1F2E4C] group-hover:text-[#3AA5A0] transition-colors">
                        {town.name}, VT
                      </span>
                      <ArrowRight className="w-4 h-4 text-[#3AA5A0]" aria-hidden />
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
