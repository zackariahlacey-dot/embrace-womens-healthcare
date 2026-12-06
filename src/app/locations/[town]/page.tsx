import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, MapPin, Video } from "lucide-react";

import { JsonLd } from "@/components/JsonLd";
import { BOOK_NEW_PATIENT_URL, CLINIC_ADDRESS, SITE_URL } from "@/lib/constants";
import { breadcrumbSchema, practiceRef } from "@/lib/seo";
import { specialtyServices } from "@/lib/specialty-services";
import { getTown, towns } from "@/lib/towns";

interface PageProps {
  params: Promise<{ town: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return towns.map((town) => ({ town: town.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { town: slug } = await params;
  const town = getTown(slug);
  if (!town) return {};
  const title = `Women's Health Nurse Practitioner for ${town.name}, VT | Gynecology, Menopause & Migraine Care`;
  const description = `Women's healthcare for ${town.name}, VT patients: gynecology and breast exams, menopause and hormone therapy, sexual and vaginal health, weight management, and migraine injections. Telehealth across Vermont and in-person visits in Colchester.`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: `/locations/${town.slug}` },
    openGraph: { title, description, type: "website", url: `/locations/${town.slug}` },
  };
}

function driveText(minutes: number, name: string) {
  if (minutes === 0) return `Our clinic is right here in ${name}.`;
  return `Our Colchester clinic is about ${minutes} minutes from ${name}.`;
}

export default async function TownPage({ params }: PageProps) {
  const { town: slug } = await params;
  const town = getTown(slug);
  if (!town) notFound();

  const nearby = town.nearby
    .map((nearbySlug) => getTown(nearbySlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const faqs = [
    {
      q: `Is there a women's health provider near ${town.name}, VT?`,
      a: `${driveText(town.driveMinutes, town.name)} Bethany Cook, a women's health nurse practitioner and certified nurse midwife, sees patients in person at ${CLINIC_ADDRESS} on Thursdays, and by telehealth on Tuesdays, Fridays, and Saturdays.`,
    },
    {
      q: `Do I have to travel from ${town.name} for every visit?`,
      a: `No. Menopause care, hormone therapy, contraception, UTI and vaginal infection visits, weight and metabolic health, and follow-ups can all be done by telehealth from home, as long as you are physically in Vermont during the visit. In-person visits are for hands-on care such as annual exams, breast exams, and trigger point injections or nerve blocks.`,
    },
    {
      q: "How much do visits cost?",
      a: "We are a self-pay practice with transparent rates, so you know the cost up front. We do not bill insurance, but itemized superbills are available to submit for out-of-network reimbursement.",
    },
  ];

  const pageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: `Women's health care for ${town.name}, VT`,
    url: `${SITE_URL}/locations/${town.slug}`,
    about: practiceRef,
    areaServed: { "@type": "City", name: `${town.name}, VT` },
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };

  return (
    <section className="bg-[#FAF8F5] px-4 pt-40 pb-20 sm:px-6 sm:pt-44 lg:px-8 lg:pt-36 lg:pb-28 border-t border-[#1F2E4C]/5">
      <JsonLd data={pageSchema} />
      <JsonLd data={faqSchema} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Areas We Serve", path: "/locations" },
          { name: town.name, path: `/locations/${town.slug}` },
        ])}
      />
      <div className="mx-auto max-w-4xl">
        <Link
          href="/locations"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#3AA5A0] hover:text-[#1F2E4C] transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Areas We Serve
        </Link>

        <div className="text-center mb-10">
          <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#3AA5A0] mb-3">
            {town.name}, Vermont · {town.area}
          </p>
          <h1 className="font-serif italic text-3xl sm:text-4xl md:text-5xl text-[#1F2E4C] leading-tight">
            Women&apos;s Healthcare for {town.name}, VT
          </h1>
        </div>

        <p className="text-sm sm:text-base md:text-lg text-[#3D4A66] leading-relaxed font-sans">
          {town.blurb}
        </p>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="rounded-2xl border border-[#1F2E4C]/10 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-3 mb-2">
              <span className="flex w-9 h-9 rounded-full bg-[#EAE5D9] items-center justify-center text-[#3AA5A0]">
                <MapPin className="w-4 h-4" aria-hidden />
              </span>
              <h2 className="font-serif text-lg font-semibold text-[#1F2E4C]">In person on Thursdays</h2>
            </div>
            <p className="text-sm text-[#3D4A66] leading-relaxed">
              {CLINIC_ADDRESS}. {driveText(town.driveMinutes, town.name)} Thursday hours are 8:00 AM to 5:00 PM.
            </p>
          </div>
          <div className="rounded-2xl border border-[#1F2E4C]/10 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-3 mb-2">
              <span className="flex w-9 h-9 rounded-full bg-[#EAE5D9] items-center justify-center text-[#3AA5A0]">
                <Video className="w-4 h-4" aria-hidden />
              </span>
              <h2 className="font-serif text-lg font-semibold text-[#1F2E4C]">Telehealth from home</h2>
            </div>
            <p className="text-sm text-[#3D4A66] leading-relaxed">
              Tuesdays and Fridays 8:00 AM to 7:00 PM, and Saturdays 8:00 AM to 12:00 PM. State law requires you to be physically in Vermont during the visit.
            </p>
          </div>
        </div>

        <h2 className="mt-14 mb-5 font-serif italic text-2xl sm:text-3xl text-[#1F2E4C] border-b border-[#1F2E4C]/15 pb-3">
          Care for {town.name} women
        </h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {specialtyServices.map((service) => (
            <li key={service.slug}>
              <Link
                href={`/services/${service.slug}`}
                className="group flex h-full flex-col rounded-2xl border border-[#1F2E4C]/10 bg-white p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
              >
                <span className="font-serif text-base font-semibold text-[#1F2E4C] group-hover:text-[#3AA5A0] transition-colors">
                  {service.title}
                </span>
                <span className="mt-1 text-xs text-[#3D4A66] leading-relaxed">{service.teaser}</span>
              </Link>
            </li>
          ))}
        </ul>

        <h2 className="mt-14 mb-5 font-serif italic text-2xl sm:text-3xl text-[#1F2E4C] border-b border-[#1F2E4C]/15 pb-3">
          Common questions from {town.name} patients
        </h2>
        <dl className="space-y-5">
          {faqs.map((faq) => (
            <div key={faq.q} className="rounded-2xl border border-[#1F2E4C]/10 bg-white p-5 shadow-sm">
              <dt className="font-serif text-base md:text-lg font-semibold text-[#1F2E4C]">{faq.q}</dt>
              <dd className="mt-2 text-sm sm:text-base text-[#3D4A66] leading-relaxed">{faq.a}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-12 border-t border-[#1F2E4C]/10 pt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href={BOOK_NEW_PATIENT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#1F2E4C] text-[#FAF8F5] px-8 py-3 text-xs font-semibold tracking-wide shadow-sm transition-all duration-300 hover:bg-[#3D4A66]"
          >
            Book a Visit
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
          <Link
            href="/self-pay-rates"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-[#1F2E4C] text-[#1F2E4C] px-8 py-3 text-xs font-semibold tracking-wide transition-all duration-300 hover:bg-[#1F2E4C]/5"
          >
            View Self-Pay Rates
          </Link>
        </div>

        {nearby.length > 0 && (
          <p className="mt-10 text-center text-sm text-[#3D4A66]">
            Also serving{" "}
            {nearby.map((item, i) => (
              <span key={item.slug}>
                <Link
                  href={`/locations/${item.slug}`}
                  className="font-semibold text-[#1F2E4C] underline decoration-[#3AA5A0]/50 underline-offset-4 hover:decoration-[#3AA5A0]"
                >
                  {item.name}
                </Link>
                {i < nearby.length - 1 ? ", " : "."}
              </span>
            ))}
          </p>
        )}
      </div>
    </section>
  );
}
