"use client";

import BrandPortrait from "@/components/brand/BrandPortrait";
import CalendlyWidget from "@/components/calendly/CalendlyWidget";
import { agentInfo, officeInfo } from "@/lib/site-config";
import { CALENDLY } from "@/lib/calendly";

type CalendlyBookingSectionProps = {
  title?: string;
  subtitle?: string;
  url?: string;
};

/**
 * Full Calendly inline embed — place once near mid/end of page.
 * Default: buyer consultation for affordable-homes conversion.
 */
export default function CalendlyBookingSection({
  title = "Book Your Affordable Homes Buyer Consultation",
  subtitle = "Pick a time that works. Dr. Jan Duffy will map your budget to real Las Vegas listings.",
  url = CALENDLY.buyerConsultation,
}: CalendlyBookingSectionProps) {
  return (
    <section
      id="schedule"
      className="bg-white py-16 md:py-24"
      aria-labelledby="calendly-booking-heading"
    >
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <div className="mb-5 flex justify-center">
            <BrandPortrait size="lg" />
          </div>
          <h2
            id="calendly-booking-heading"
            className="mb-3 font-serif text-3xl font-semibold text-slate-900 md:text-4xl"
          >
            {title}
          </h2>
          <p className="text-lg text-slate-600">{subtitle}</p>
          <p className="mt-3 text-sm text-slate-500">
            {agentInfo.name} · {officeInfo.address.full}{" "}
            ·{" "}
            <a href={agentInfo.phoneTel} className="font-medium text-[#1e4fd6]">
              {agentInfo.phone}
            </a>
            {" · "}
            <a
              href={`mailto:${agentInfo.email}`}
              className="font-medium text-[#1e4fd6] break-all"
            >
              {agentInfo.email}
            </a>
          </p>
        </div>
        <div className="mx-auto max-w-4xl overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
          <CalendlyWidget url={url} height="700px" />
        </div>
      </div>
    </section>
  );
}
