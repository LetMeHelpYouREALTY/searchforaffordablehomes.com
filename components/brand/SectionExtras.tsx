"use client";

import BrandPortrait from "@/components/brand/BrandPortrait";
import CalendlyButton from "@/components/calendly/CalendlyButton";
import { CALENDLY } from "@/lib/calendly";

type SectionExtrasProps = {
  /** Short section-specific schedule prompt */
  headline?: string;
  /** Visual tone for dark sections */
  tone?: "light" | "dark";
  className?: string;
  /** Override Calendly event URL (defaults to buyer consultation) */
  url?: string;
  buttonText?: string;
};

/**
 * Brand portrait + Calendly popup CTA for every major page section.
 * Keeps scheduling one click away without stacking full embeds.
 */
export default function SectionExtras({
  headline = "Talk affordable homes with Dr. Jan",
  tone = "light",
  className = "",
  url = CALENDLY.buyerConsultation,
  buttonText = "Schedule a Call",
}: SectionExtrasProps) {
  const isDark = tone === "dark";

  return (
    <div
      className={`mt-10 flex flex-col items-center justify-between gap-4 border-t pt-8 sm:flex-row ${
        isDark ? "border-white/15" : "border-slate-200"
      } ${className}`}
    >
      <div className="flex items-center gap-3 text-left">
        <BrandPortrait size="sm" />
        <div>
          <p
            className={`text-sm font-semibold ${
              isDark ? "text-white" : "text-slate-900"
            }`}
          >
            Dr. Jan Duffy
          </p>
          <p
            className={`text-sm ${isDark ? "text-white/70" : "text-slate-600"}`}
          >
            {headline}
          </p>
        </div>
      </div>
      <CalendlyButton
        url={url}
        text={buttonText}
        className={
          isDark
            ? "inline-flex items-center justify-center rounded-md bg-white px-5 py-2.5 text-sm font-semibold text-[#1e4fd6] no-underline transition-colors hover:bg-blue-50 hover:no-underline"
            : "inline-flex items-center justify-center rounded-md bg-[#1e4fd6] px-5 py-2.5 text-sm font-semibold text-white no-underline transition-colors hover:bg-blue-700 hover:no-underline"
        }
      />
    </div>
  );
}
