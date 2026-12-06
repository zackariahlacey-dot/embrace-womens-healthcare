"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Calendar, Heart, MapPin, UserPlus, HeartHandshake, LogIn } from "lucide-react";

import { clinicalFocusAreas } from "@/lib/clinical-focus";
import { specialtyServices } from "@/lib/specialty-services";
import { towns } from "@/lib/towns";
import { CLINIC_ADDRESS, PATIENT_PORTAL_URL } from "@/lib/constants";

interface SpecialtyCard {
  key: string;
  title: string;
  teaser: string;
  image: string;
  imageAlt: string;
  imageClass: string;
  href: string;
}

// New services lead the grid; the clinical focus areas follow.
const specialtyCards: SpecialtyCard[] = [
  ...specialtyServices.filter((service) => service.showOnHome !== false).map((service) => ({
    key: service.slug,
    title: service.title,
    teaser: service.teaser,
    image: service.image,
    imageAlt: service.imageAlt,
    imageClass: service.cardImageClass,
    href: `/services/${service.slug}`,
  })),
  // Annual exams and migraines already lead the grid as specialty cards.
  ...clinicalFocusAreas
    .filter((area) => !specialtyServices.some((service) => service.slug === area.slug))
    .map((area) => ({
    key: area.slug,
    title: area.title,
    teaser: area.headline,
    image: area.image,
    imageAlt: area.title,
    imageClass: "",
    href: `/services/clinical-focus-areas#${area.slug}`,
  })),
];

export function HomeFeatured() {
  return (
    <>
      {/* Our Specialties */}
      <section className="bg-[#FAF8F5] px-4 pt-20 pb-16 sm:px-6 sm:pt-24 lg:px-8 lg:pb-24 border-t border-[#1F2E4C]/10">
        <div className="mx-auto max-w-6xl">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-serif italic text-3xl sm:text-4xl md:text-5xl text-[#1F2E4C]">
              Our Specialties
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#3D4A66] font-sans tracking-wide max-w-2xl mx-auto">
              Focused, evidence-based care for the chapters women too often face alone
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {specialtyCards.map((card, i) => (
              <motion.article
                key={card.key}
                className="group flex flex-col overflow-hidden rounded-2xl bg-white border border-[#1F2E4C]/10 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: (i % 3) * 0.08 }}
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={card.image}
                    alt={card.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className={`object-cover transition-transform duration-500 group-hover:scale-105 ${card.imageClass}`}
                  />
                </div>
                <div className="flex flex-1 flex-col p-5 text-left">
                  <h3 className="font-serif text-base md:text-lg font-semibold text-[#1F2E4C] mb-2 leading-snug">
                    {card.title}
                  </h3>
                  <p className="text-sm text-[#3D4A66] leading-relaxed font-sans mb-4 flex-1">
                    {card.teaser}
                  </p>
                  <Link
                    href={card.href}
                    aria-label={`Learn more about ${card.title}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#3AA5A0] hover:text-[#1F2E4C] transition-colors"
                  >
                    Learn more
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>

          <div className="mt-10 flex justify-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-full border border-[#1F2E4C] text-[#1F2E4C] px-7 py-3 text-xs font-semibold tracking-wide transition-all duration-300 hover:bg-[#1F2E4C]/5"
            >
              See all services
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Flexible, Accessible Care (hybrid care preview) */}
      <section className="bg-[#EAE5D9] px-4 pt-20 pb-16 sm:px-6 sm:pt-24 lg:px-8 lg:pb-24 border-t border-[#1F2E4C]/15">
        <div className="mx-auto max-w-5xl">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-serif italic text-3xl sm:text-4xl md:text-5xl text-[#1F2E4C]">
              Flexible, Accessible Care
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#3D4A66] font-sans tracking-wide">
              Simplifying your journey toward supportive, accessible healthcare
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div
              className="flex gap-4 bg-[#FAF8F5] rounded-2xl border border-[#1F2E4C]/10 p-6 shadow-sm"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
            >
              <div className="flex shrink-0 w-10 h-10 rounded-full bg-[#EAE5D9] border border-[#1F2E4C]/10 items-center justify-center text-[#1F2E4C]">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif italic text-xl md:text-2xl text-[#1F2E4C] font-semibold mb-2">
                  Schedule Your Visit
                </h3>
                <p className="text-sm text-[#3D4A66] leading-relaxed font-sans">
                  You can schedule your appointment directly from our website, by calling us or by filling out our online secure contact form.
                </p>
              </div>
            </motion.div>

            <motion.div
              className="flex gap-4 bg-[#FAF8F5] rounded-2xl border border-[#1F2E4C]/10 p-6 shadow-sm"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              <div className="flex shrink-0 w-10 h-10 rounded-full bg-[#EAE5D9] border border-[#1F2E4C]/10 items-center justify-center text-[#1F2E4C]">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif italic text-xl md:text-2xl text-[#1F2E4C] font-semibold mb-2">
                  In-Person &amp; Telehealth
                </h3>
                <p className="text-sm text-[#3D4A66] leading-relaxed font-sans">
                  We operate as a hybrid practice, seeing patients in person on Thursdays at {CLINIC_ADDRESS}, and via telehealth throughout the week based on our online schedule.
                </p>
              </div>
            </motion.div>
          </div>

          <div className="mt-10 flex justify-center">
            <Link
              href="/your-care-experience"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1F2E4C] hover:text-[#3AA5A0] transition-colors"
            >
              See the full process
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Self-Pay Rates callout */}
      <section className="bg-[#FAF8F5] px-4 pt-20 pb-16 sm:px-6 sm:pt-24 lg:px-8 lg:pb-24 border-t border-[#1F2E4C]/10">
        <div className="mx-auto max-w-5xl">
          <motion.div
            className="bg-white border border-[#1F2E4C]/10 rounded-[2rem] p-8 md:p-12 shadow-sm flex flex-col md:flex-row md:items-center gap-8"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex shrink-0 w-14 h-14 rounded-full bg-[#EAE5D9] border border-[#1F2E4C]/10 items-center justify-center text-[#3AA5A0]">
              <HeartHandshake className="w-7 h-7" />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h2 className="font-serif italic text-2xl sm:text-3xl text-[#1F2E4C] mb-2">
                Transparent, upfront pricing
              </h2>
              <p className="text-sm sm:text-base text-[#3D4A66] leading-relaxed font-sans">
                We are upfront about patient out-of-pocket costs. What you see on our Self-Pay Rates page is what you pay. No hidden fees, no surprise billing.
              </p>
            </div>
            <Link
              href="/self-pay-rates"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1F2E4C] text-[#FAF8F5] px-6 py-3 text-xs font-semibold tracking-wide shadow-sm transition-all duration-300 hover:bg-[#3D4A66] hover:shadow whitespace-nowrap"
            >
              View Self-Pay Rates
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Serving Vermont: internal links to town pages */}
      <section className="bg-[#FAF8F5] px-4 py-16 sm:px-6 lg:px-8 border-t border-[#1F2E4C]/10">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="font-serif italic text-2xl sm:text-3xl text-[#1F2E4C] mb-3">
            Serving Colchester, Burlington, and across Vermont
          </h2>
          <p className="text-sm sm:text-base text-[#3D4A66] leading-relaxed mb-6">
            In-person visits in Colchester on Thursdays, and telehealth for patients anywhere in Vermont.
          </p>
          <ul className="flex flex-wrap justify-center gap-2">
            {towns.map((town) => (
              <li key={town.slug}>
                <Link
                  href={`/locations/${town.slug}`}
                  className="inline-block rounded-full border border-[#1F2E4C]/15 bg-white px-4 py-2 text-xs font-semibold text-[#1F2E4C] shadow-sm transition-colors hover:border-[#3AA5A0] hover:text-[#3AA5A0]"
                >
                  {town.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-[#EAE5D9] px-4 pt-20 pb-24 sm:px-6 sm:pt-24 lg:px-8 lg:pb-28 border-t border-[#1F2E4C]/15">
        <motion.div
          className="mx-auto max-w-3xl text-center"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="font-serif italic text-3xl sm:text-4xl md:text-5xl text-[#1F2E4C] mb-4">
            Ready to feel like you again?
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#3D4A66] font-sans tracking-wide mb-8">
            New here? Start with a new-patient appointment. Established patients can log into the patient portal to schedule directly.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/new-patients"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#1F2E4C] text-[#FAF8F5] px-8 py-3.5 text-sm font-semibold tracking-wide shadow-md transition-all duration-300 hover:bg-[#3D4A66] hover:-translate-y-0.5"
            >
              <UserPlus className="w-4 h-4" />
              New Patient
            </Link>
            <a
              href={PATIENT_PORTAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-[#1F2E4C]/40 text-[#1F2E4C] px-8 py-3.5 text-sm font-semibold tracking-wide transition-all duration-300 hover:bg-[#1F2E4C]/5 hover:-translate-y-0.5"
            >
              <LogIn className="w-4 h-4" />
              Patient Portal
            </a>
          </div>
          <p className="mt-5 text-xs text-[#3D4A66]/80 font-sans">
            Prefer to talk to someone? Call <a href="tel:8027359779" className="underline hover:text-[#1F2E4C]">802-735-9779</a>.
          </p>

          {/* Community line */}
          <p className="mt-12 inline-flex items-center justify-center gap-3 border-t border-[#1F2E4C]/15 pt-8 text-center font-serif italic font-semibold text-2xl sm:text-3xl text-[#1F2E4C]">
            <Heart className="w-6 h-6 sm:w-7 sm:h-7 shrink-0 text-[#3AA5A0]" aria-hidden />
            Rooted in Local Community, No Social Media
          </p>
        </motion.div>
      </section>
    </>
  );
}
