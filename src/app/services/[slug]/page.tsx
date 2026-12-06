import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";

import { JsonLd } from "@/components/JsonLd";
import { BOOK_NEW_PATIENT_URL, SITE_URL } from "@/lib/constants";
import { breadcrumbSchema, practiceRef } from "@/lib/seo";
import { getSpecialtyService, specialtyServices } from "@/lib/specialty-services";
import { towns } from "@/lib/towns";

interface PageProps {
  params: Promise<{ slug: string }>;
}

// Only the slugs defined in specialty-services.ts exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return specialtyServices.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getSpecialtyService(slug);
  if (!service) return {};
  const title = service.seoTitle ?? service.headline;
  return {
    title: { absolute: title },
    description: service.metaDescription,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title,
      description: service.metaDescription,
      type: "article",
      url: `/services/${service.slug}`,
    },
  };
}

export default async function SpecialtyServicePage({ params }: PageProps) {
  const { slug } = await params;
  const service = getSpecialtyService(slug);
  if (!service) notFound();

  const related = (service.related ?? [])
    .map((relatedSlug) => getSpecialtyService(relatedSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    name: service.headline,
    url: `${SITE_URL}/services/${service.slug}`,
    description: service.metaDescription,
    about: { "@type": "MedicalProcedure", name: service.title },
    provider: practiceRef,
    audience: { "@type": "PeopleAudience", audienceType: "Women" },
  };

  return (
    <section className="bg-[#FAF8F5] px-4 pt-40 pb-20 sm:px-6 sm:pt-44 lg:px-8 lg:pt-36 lg:pb-28 border-t border-[#1F2E4C]/5">
      <JsonLd data={serviceSchema} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.title, path: `/services/${service.slug}` },
        ])}
      />
      <div className="mx-auto max-w-4xl">
        <Link
          href="/services"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#3AA5A0] hover:text-[#1F2E4C] transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Services
        </Link>

        <div className="text-center mb-10">
          <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#3AA5A0] mb-3">
            {service.title}
          </p>
          <h1 className="font-serif italic text-3xl sm:text-4xl md:text-5xl text-[#1F2E4C] leading-tight">
            {service.headline}
          </h1>
        </div>

        <div className="relative w-full aspect-[4/3] sm:aspect-[2/1] md:aspect-[21/9] overflow-hidden rounded-2xl border-4 border-[#EAE5D9] shadow-[0_10px_30px_rgba(74,67,53,0.15)] bg-white mb-10">
          <Image
            src={service.image}
            alt={service.imageAlt}
            fill
            priority
            sizes="(max-width: 896px) 100vw, 56rem"
            className={`object-cover ${service.bannerImageClass}`}
          />
        </div>

        <p className="text-sm sm:text-base md:text-lg text-[#3D4A66] leading-relaxed font-sans">
          {service.intro}
        </p>

        <h2 className="mt-12 mb-6 font-serif italic text-2xl sm:text-3xl text-[#1F2E4C] border-b border-[#1F2E4C]/15 pb-3">
          {service.listTitle}
        </h2>
        <ul className="space-y-4">
          {service.items.map((item) => (
            <li
              key={item.label}
              className="flex items-start gap-4 rounded-2xl border border-[#1F2E4C]/10 bg-white p-5 shadow-sm"
            >
              <span className="flex shrink-0 w-7 h-7 rounded-full bg-[#EAE5D9] border border-[#1F2E4C]/10 items-center justify-center text-[#3AA5A0] mt-0.5">
                <Check className="w-4 h-4" strokeWidth={2.5} aria-hidden />
              </span>
              <div>
                <h3 className="font-serif text-base md:text-lg font-semibold text-[#1F2E4C] leading-snug">
                  {item.label}
                </h3>
                <p className="mt-1 text-sm sm:text-base text-[#3D4A66] leading-relaxed font-sans">
                  {item.text}
                </p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-10 rounded-2xl border-l-4 border-[#3AA5A0] bg-[#EAE5D9]/50 px-5 py-4 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#3AA5A0] mb-1">
            {service.noteLabel}
          </p>
          <p className="text-sm sm:text-base text-[#1F2E4C] leading-relaxed">
            {service.note}
            {service.noteLinksToRates && (
              <>
                {" "}
                See our{" "}
                <Link
                  href="/self-pay-rates"
                  className="font-semibold underline decoration-[#3AA5A0]/60 underline-offset-4 hover:decoration-[#3AA5A0]"
                >
                  Self-Pay Rates
                </Link>{" "}
                page for details and Good Faith Estimates.
              </>
            )}
          </p>
        </div>

        <div className="mt-12 border-t border-[#1F2E4C]/10 pt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href={BOOK_NEW_PATIENT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#1F2E4C] text-[#FAF8F5] px-8 py-3 text-xs font-semibold tracking-wide shadow-sm transition-all duration-300 hover:bg-[#3D4A66] hover:shadow"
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
          <Link
            href="/contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-[#1F2E4C]/30 text-[#1F2E4C] px-8 py-3 text-xs font-semibold tracking-wide transition-all duration-300 hover:bg-[#1F2E4C]/5"
          >
            Ask a Question
          </Link>
        </div>

        {related.length > 0 && (
          <div className="mt-16">
            <h2 className="font-serif italic text-xl sm:text-2xl text-[#1F2E4C] mb-4">
              Related care
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {related.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/services/${item.slug}`}
                    className="group flex h-full flex-col rounded-2xl border border-[#1F2E4C]/10 bg-white p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <span className="font-serif text-base font-semibold text-[#1F2E4C] group-hover:text-[#3AA5A0] transition-colors">
                      {item.title}
                    </span>
                    <span className="mt-1 text-xs text-[#3D4A66] leading-relaxed">{item.teaser}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-12 rounded-2xl bg-[#EAE5D9]/50 border border-[#1F2E4C]/10 p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#3AA5A0] mb-2">
            Serving Vermont patients
          </p>
          <p className="text-sm text-[#3D4A66] leading-relaxed">
            In person in Colchester, and by telehealth across Vermont, including{" "}
            {towns.slice(0, 8).map((town, i) => (
              <span key={town.slug}>
                <Link
                  href={`/locations/${town.slug}`}
                  className="font-semibold text-[#1F2E4C] underline decoration-[#3AA5A0]/50 underline-offset-4 hover:decoration-[#3AA5A0]"
                >
                  {town.name}
                </Link>
                {i < 7 ? ", " : ""}
              </span>
            ))}
            , and{" "}
            <Link
              href="/locations"
              className="font-semibold text-[#1F2E4C] underline decoration-[#3AA5A0]/50 underline-offset-4 hover:decoration-[#3AA5A0]"
            >
              more towns
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
