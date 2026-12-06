import Link from "next/link";
import { ArrowRight, CalendarDays, MapPin, Phone, Ticket } from "lucide-react";
import { SPEAKING_EVENTS_PATH, speakingSessions, speakingVenue } from "@/lib/speaking-events";

interface SpeakingEventsProps {
  /** Show a link through to the Speaking Events and Media page */
  showPageLink?: boolean;
  /** Heading level for the block title (h2 inside a page, h3 inside a section) */
  headingAs?: "h2" | "h3";
}

/**
 * Bethany's upcoming speaking sessions. Used on the About page and on the
 * Speaking Events and Media page, so the dates only live in one place
 * (src/lib/speaking-events.ts).
 */
export function SpeakingEvents({ showPageLink = false, headingAs = "h2" }: SpeakingEventsProps) {
  const Heading = headingAs;

  return (
    <div className="rounded-3xl border border-[#1F2E4C]/10 bg-white p-6 sm:p-8 md:p-10 shadow-sm text-left">
      <p className="flex items-center gap-2 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[#3AA5A0] mb-2">
        <CalendarDays className="w-4 h-4" aria-hidden />
        Upcoming Speaking Events
      </p>
      <Heading className="font-serif italic text-2xl sm:text-3xl text-[#1F2E4C] leading-tight">
        Upcoming Speaking Events at {speakingVenue.name}
      </Heading>

      <ul className="mt-5 flex flex-col gap-2.5 text-xs sm:text-sm text-[#3D4A66] sm:flex-row sm:flex-wrap sm:gap-x-6">
        <li className="flex items-start gap-2">
          <MapPin className="w-4 h-4 shrink-0 text-[#3AA5A0] mt-0.5" aria-hidden />
          {speakingVenue.address}
        </li>
        <li className="flex items-start gap-2">
          <Phone className="w-4 h-4 shrink-0 text-[#3AA5A0] mt-0.5" aria-hidden />
          <span>
            Registration:{" "}
            <a
              href={`tel:${speakingVenue.registrationTel}`}
              className="font-semibold text-[#1F2E4C] hover:text-[#3AA5A0] transition-colors"
            >
              {speakingVenue.registrationPhone}
            </a>
          </span>
        </li>
        <li className="flex items-start gap-2">
          <Ticket className="w-4 h-4 shrink-0 text-[#3AA5A0] mt-0.5" aria-hidden />
          <span>
            Fee: <span className="font-semibold text-[#1F2E4C]">{speakingVenue.fee}</span>
          </span>
        </li>
      </ul>

      <div className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-5">
        {speakingSessions.map((session) => (
          <div
            key={session.name}
            className="rounded-2xl border border-[#1F2E4C]/10 bg-[#FAF8F5] p-5"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-[#3AA5A0] mb-3">
              {session.name}
            </p>
            <ul className="space-y-4">
              {session.talks.map((talk) => (
                <li key={talk.date}>
                  <p className="font-serif text-lg font-semibold text-[#1F2E4C] leading-tight">
                    {talk.date}
                  </p>
                  <p className="mt-1 text-sm text-[#3D4A66] leading-relaxed">{talk.topic}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {showPageLink && (
        <Link
          href={SPEAKING_EVENTS_PATH}
          className="mt-7 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#3AA5A0] hover:text-[#1F2E4C] transition-colors"
        >
          Speaking Events and Media
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      )}
    </div>
  );
}
