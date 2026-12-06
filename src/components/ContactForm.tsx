"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Phone, MapPin, Globe, CalendarClock, Clock } from "lucide-react";
import { CLINIC_ADDRESS, CLINIC_MAPS_URL, IN_PERSON_START, OFFICE_HOURS } from "@/lib/constants";
import { JotFormEmbed } from "@/components/JotFormEmbed";

export function ContactForm() {
  return (
    <section
      id="contact"
      className="bg-[#EAE5D9] px-4 pt-52 pb-20 sm:px-6 sm:pt-48 lg:pt-40 lg:px-8 lg:pb-28 scroll-mt-24 border-t border-[#1F2E4C]/15"
    >
      <div className="mx-auto max-w-6xl">
        {/* In-person launch announcement */}
        <motion.div
          className="mb-12 rounded-2xl border border-[#3AA5A0]/30 bg-[#3AA5A0]/10 px-6 py-5 text-center shadow-sm sm:px-8 sm:py-6"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[#3AA5A0]">
            Now Booking In-Person Visits
          </p>
          <p className="mt-2 font-serif italic text-xl sm:text-2xl md:text-3xl text-[#1F2E4C]">
            In-person visits start {IN_PERSON_START} at our new Colchester clinic
          </p>
          <p className="mt-2 text-xs sm:text-sm text-[#3D4A66]">
            Telehealth also available with evening hours until 7:00 PM
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

          {/* Left Column: Info Panel (Cols 1-5) */}
          <motion.div
            className="lg:col-span-5 text-left space-y-8"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div>
              <h2 className="font-serif italic text-3xl sm:text-4xl md:text-5xl text-[#1F2E4C] mb-4">
                Contact Us
              </h2>
              <p className="text-sm sm:text-base text-[#3D4A66] leading-relaxed font-sans">
                We would love to hear from you. Use the secure HIPAA-compliant form to reach out, or contact us using any of the options below.
              </p>
            </div>

            <div className="space-y-4">
              {/* Web Domain */}
              <div className="flex items-center gap-4 bg-[#FAF8F5]/65 border border-[#1F2E4C]/10 rounded-2xl p-4 shadow-sm backdrop-blur-sm">
                <div className="flex shrink-0 w-10 h-10 rounded-full bg-[#FAF8F5] border border-[#1F2E4C]/10 items-center justify-center text-[#3AA5A0]">
                  <Globe className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#3AA5A0] uppercase tracking-wider">
                    Website
                  </p>
                  <p className="text-sm font-semibold text-[#1F2E4C]">
                    embracewomenshealthcare.com
                  </p>
                </div>
              </div>

              {/* Appointments */}
              <div className="flex items-center gap-4 bg-[#FAF8F5]/65 border border-[#1F2E4C]/10 rounded-2xl p-4 shadow-sm backdrop-blur-sm">
                <div className="flex shrink-0 w-10 h-10 rounded-full bg-[#FAF8F5] border border-[#1F2E4C]/10 items-center justify-center text-[#3AA5A0]">
                  <CalendarClock className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#3AA5A0] uppercase tracking-wider">
                    Appointments
                  </p>
                  <p className="text-sm font-semibold text-[#1F2E4C]">
                    In-person and telehealth
                  </p>
                  <p className="text-xs text-[#3D4A66] leading-snug mt-0.5">
                    In-person visits on Thursdays, starting {IN_PERSON_START}
                  </p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-4 bg-[#FAF8F5]/65 border border-[#1F2E4C]/10 rounded-2xl p-4 shadow-sm backdrop-blur-sm">
                <div className="flex shrink-0 w-10 h-10 rounded-full bg-[#FAF8F5] border border-[#1F2E4C]/10 items-center justify-center text-[#3AA5A0]">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <p className="text-xs font-semibold text-[#3AA5A0] uppercase tracking-wider mb-1.5">
                    Office Hours
                  </p>
                  <ul className="space-y-2">
                    {OFFICE_HOURS.map((row) => (
                      <li key={row.day} className="text-xs sm:text-sm text-[#3D4A66]">
                        <div className="flex items-baseline justify-between gap-3">
                          <span className="font-semibold text-[#1F2E4C]">{row.day}</span>
                          <span className="tabular-nums">{row.hours}</span>
                        </div>
                        <p className="text-[11px] sm:text-xs text-[#3D4A66]/80">{row.mode}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-4 bg-[#FAF8F5]/65 border border-[#1F2E4C]/10 rounded-2xl p-4 shadow-sm backdrop-blur-sm">
                <div className="flex shrink-0 w-10 h-10 rounded-full bg-[#FAF8F5] border border-[#1F2E4C]/10 items-center justify-center text-[#3AA5A0]">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#3AA5A0] uppercase tracking-wider">
                    Phone
                  </p>
                  <a
                    href="tel:8027359779"
                    className="text-sm font-semibold text-[#1F2E4C] hover:text-[#3AA5A0] transition-colors"
                  >
                    802-735-9779
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center gap-4 bg-[#FAF8F5]/65 border border-[#1F2E4C]/10 rounded-2xl p-4 shadow-sm backdrop-blur-sm">
                <div className="flex shrink-0 w-10 h-10 rounded-full bg-[#FAF8F5] border border-[#1F2E4C]/10 items-center justify-center text-[#3AA5A0]">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#3AA5A0] uppercase tracking-wider">
                    Clinic Address
                  </p>
                  <a
                    href={CLINIC_MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-[#1F2E4C] leading-snug hover:text-[#3AA5A0] transition-colors"
                  >
                    {CLINIC_ADDRESS}
                  </a>
                  <p className="text-xs text-[#3D4A66] leading-snug mt-0.5">
                    In-person visits on Thursdays
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: JotForm embed (Cols 6-12) */}
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            <div className="rounded-[2rem] border border-[#1F2E4C]/10 bg-[#FAF8F5] p-4 md:p-6 shadow-sm">
              <div className="mb-4 px-2 md:px-3">
                <h3 className="font-serif italic text-2xl sm:text-3xl text-[#1F2E4C] mb-2">
                  Send us a message
                </h3>
                <p className="text-xs sm:text-sm text-[#3D4A66] leading-relaxed">
                  This form is HIPAA-compliant. Your information is encrypted and delivered securely to our team.
                </p>
              </div>
              <div className="overflow-hidden rounded-2xl bg-white">
                <JotFormEmbed />
              </div>

              <div className="mt-6 rounded-2xl border border-[#1F2E4C]/10 bg-[#EAE5D9]/50 px-5 py-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#3AA5A0] mb-1">
                  A Note on Privacy
                </p>
                <p className="text-xs sm:text-sm text-[#3D4A66] leading-relaxed">
                  For anything sensitive, please use the secure form above or the patient portal. Avoid sending protected health information (PHI) by regular email or voicemail.
                </p>
                <div className="mt-3">
                  <Link
                    href="/new-patients"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#1F2E4C] hover:text-[#3AA5A0] transition-colors"
                  >
                    New patient? See how to get started →
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
