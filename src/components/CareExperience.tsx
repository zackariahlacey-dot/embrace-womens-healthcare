"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, HeartHandshake, Mail, LogIn, ArrowRight, Video } from "lucide-react";
import { PATIENT_PORTAL_URL } from "@/lib/constants";

export default function CareExperience() {
  return (
    <section
      id="your-care-experience"
      className="bg-[#EAE5D9] px-4 pt-52 pb-20 sm:px-6 sm:pt-48 lg:pt-40 lg:px-8 lg:pb-28 scroll-mt-20 border-t border-[#1F2E4C]/15"
    >
      <div className="mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <motion.h1
            className="font-serif italic text-3xl sm:text-4xl md:text-5xl text-[#1F2E4C]"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Your Care Experience
          </motion.h1>
          <motion.p
            className="mt-3 text-sm sm:text-base text-[#3D4A66] font-sans tracking-wide"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Simplifying your journey toward supportive, accessible healthcare
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Column 1: Image & Vermont notice (Cols 1-5) */}
          <motion.div
            className="lg:col-span-5 flex flex-col items-center"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative w-full max-w-[400px] aspect-square rounded-2xl overflow-hidden border border-[#1F2E4C]/10 shadow-lg mb-6 bg-white group">
              <Image
                src="/womens-hormone-therapy-community-support-vermont.jpg"
                alt="Smiling woman with short silver hair and sunglasses, wearing a red jacket in front of a colorful mural"
                fill
                sizes="(max-width: 640px) 100vw, 24rem"
                className="object-cover transition-transform duration-500 group-hover:scale-102"
              />
            </div>

            {/* Vermont Disclaimer Card */}
            <div className="max-w-[400px] w-full rounded-2xl bg-[#FAF8F5]/90 border-l-4 border-[#3AA5A0] p-4 shadow-sm">
              <p className="text-xs font-semibold text-[#3AA5A0] uppercase tracking-wider mb-1">
                State Regulation
              </p>
              <p className="text-xs text-[#3D4A66] leading-relaxed">
                State law requires patients to be physically located in Vermont at the time of their telehealth visit.
              </p>
            </div>
          </motion.div>

          {/* Column 2: Steps (Cols 6-12) */}
          <motion.div
            className="lg:col-span-7 flex flex-col justify-center space-y-8"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="space-y-7">
              {/* Schedule Your Visit */}
              <div className="flex gap-4">
                <div className="flex shrink-0 w-10 h-10 rounded-full bg-[#FAF8F5] border border-[#1F2E4C]/10 items-center justify-center text-[#1F2E4C] shadow-sm">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-serif italic text-xl md:text-2xl text-[#1F2E4C] font-semibold">
                    Schedule Your Visit
                  </h2>
                  <p className="mt-0.5 mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#3AA5A0]">
                    Online or in person
                  </p>
                  <p className="text-sm text-[#3D4A66] leading-relaxed">
                    You can schedule your appointment directly from our website, by calling us or by filling out our online secure contact form.
                  </p>
                </div>
              </div>

              {/* Hybrid Practice */}
              <div className="flex gap-4">
                <div className="flex shrink-0 w-10 h-10 rounded-full bg-[#FAF8F5] border border-[#1F2E4C]/10 items-center justify-center text-[#1F2E4C] shadow-sm">
                  <HeartHandshake className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-serif italic text-xl md:text-2xl text-[#1F2E4C] font-semibold mb-1">
                    Hybrid Practice
                  </h2>
                  <p className="text-sm text-[#3D4A66] leading-relaxed">
                    Thoughtful, personalized women&apos;s healthcare built for real life in Vermont. Whether you&apos;re balancing a packed schedule, living miles from the nearest clinic, or avoiding a snowy drive, our hybrid practice pairs Thursday in-clinic visits with flexible, extended telehealth hours.
                  </p>
                  <p className="mt-3 text-sm text-[#3D4A66] leading-relaxed">
                    You also won&apos;t find us on social media. We&apos;ve intentionally stepped away from algorithms to pour our energy into real-world relationships, local community building, and unhurried time with our patients.
                  </p>
                </div>
              </div>

              {/* Choose How You Connect */}
              <div className="flex gap-4">
                <div className="flex shrink-0 w-10 h-10 rounded-full bg-[#FAF8F5] border border-[#1F2E4C]/10 items-center justify-center text-[#1F2E4C] shadow-sm">
                  <Video className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-serif italic text-xl md:text-2xl text-[#1F2E4C] font-semibold mb-1">
                    Choose How You Connect
                  </h2>
                  <p className="text-sm text-[#3D4A66] leading-relaxed">
                    Starting in January, you can choose between convenient telehealth appointments (including after-hours availability until 7:00 PM) and in-person visits at our new clinic.
                  </p>
                </div>
              </div>
            </div>

            {/* Patient Portal + Contact panel */}
            <div className="flex flex-col gap-4 bg-[#FAF8F5]/70 border border-[#1F2E4C]/10 rounded-3xl p-6 shadow-sm backdrop-blur-sm">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#3AA5A0] mb-1.5">
                  Get in touch
                </h3>
                <p className="text-xs sm:text-sm text-[#3D4A66] leading-relaxed">
                  New here? Reach out through our contact form and a team member will follow up. Established patients can sign in to the patient portal to schedule directly.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={PATIENT_PORTAL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#1F2E4C] text-[#FAF8F5] px-5 py-3 text-xs font-semibold tracking-wide transition-all duration-300 hover:bg-[#3D4A66] active:scale-[0.98]"
                >
                  <LogIn className="w-4 h-4" aria-hidden />
                  Patient Portal
                </a>
                <Link
                  href="/contact#contact"
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl border border-[#1F2E4C] text-[#1F2E4C] px-5 py-3 text-xs font-semibold tracking-wide transition-all duration-300 hover:bg-[#1F2E4C]/5 active:scale-[0.98]"
                >
                  <Mail className="w-4 h-4" aria-hidden />
                  Contact Us
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
