import Image from "next/image";
import Link from "next/link";
import { CLINIC_CITY, CLINIC_MAPS_URL, CLINIC_STREET, OFFICE_HOURS } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-[#1F2E4C]/15 bg-[#FAF8F5] py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 items-start text-center md:text-left">
          {/* Logo + contact */}
          <div className="flex flex-col items-center md:items-start space-y-4">
            <Link
              href="/"
              className="flex shrink-0 items-center transition-transform hover:scale-[1.02]"
              aria-label="Embrace Women's Healthcare home"
            >
              <Image
                src="/embrace-womens-healthcare-vermont-logo.png"
                alt="Embrace Women's Healthcare"
                width={200}
                height={64}
                className="h-14 w-auto sm:h-16"
              />
            </Link>
            <div>
              <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[#3AA5A0] mb-1.5">
                Clinic Address
              </p>
              <a
                href={CLINIC_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="block max-w-xs text-xs sm:text-sm text-[#3D4A66] font-sans leading-relaxed hover:text-[#1F2E4C] transition-colors"
              >
                {CLINIC_STREET}
                <br />
                {CLINIC_CITY}
              </a>
            </div>
            <a
              href="tel:8027359779"
              className="text-sm font-semibold text-[#3AA5A0] hover:text-[#1F2E4C] transition-colors"
            >
              802-735-9779
            </a>
          </div>

          {/* Hours */}
          <div className="flex flex-col items-center md:items-start">
            <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[#3AA5A0] mb-4">
              Office Hours
            </p>
            <ul className="space-y-3 w-full max-w-[260px] mx-auto md:mx-0">
              {OFFICE_HOURS.map((row) => (
                <li key={row.day} className="text-xs sm:text-sm text-[#3D4A66]">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-semibold text-[#1F2E4C]">{row.day}</span>
                    <span className="tabular-nums">{row.hours}</span>
                  </div>
                  <p className="mt-0.5 text-left text-[11px] sm:text-xs text-[#3D4A66]/80">
                    {row.mode}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links */}
          <div className="flex flex-col items-center md:items-start">
            <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[#3AA5A0] mb-4">
              Quick Links
            </p>
            <ul className="space-y-2 text-xs sm:text-sm text-[#1F2E4C]">
              <li>
                <Link href="/new-patients" className="hover:text-[#3AA5A0] transition-colors">
                  New Patients
                </Link>
              </li>
              <li>
                <Link href="/self-pay-rates" className="hover:text-[#3AA5A0] transition-colors">
                  Self-Pay Rates
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#3AA5A0] transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/your-care-experience" className="hover:text-[#3AA5A0] transition-colors">
                  Your Care Experience
                </Link>
              </li>
              <li>
                <Link href="/locations" className="hover:text-[#3AA5A0] transition-colors">
                  Areas We Serve
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#3AA5A0] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-[#1F2E4C]/10 pt-8 text-center">
          <p className="text-[10px] sm:text-xs text-[#3D4A66]/70 uppercase tracking-widest">
            © 2026 Embrace Women&apos;s Healthcare. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
