import Image from "next/image";
import BrandPortrait from "@/components/brand/BrandPortrait";
import CalendlyButton from "@/components/calendly/CalendlyButton";
import { Phone } from "lucide-react";
import { agentInfo, officeInfo } from "@/lib/site-config";
import { CALENDLY } from "@/lib/calendly";
import type { PageImageKey } from "@/lib/page-images";
import { PAGE_IMAGES } from "@/lib/page-images";

type LuxuryPageHeroProps = {
  /** Brand line above H1 — site name / service focus */
  brandEyebrow?: string;
  h1: string;
  subhead: string;
  imageKey?: PageImageKey;
  imageSrc?: string;
  imageAlt?: string;
  /** Show RealScout simple search in hero */
  showSearch?: boolean;
  realscoutAgentId?: string;
  primaryCalendlyUrl?: string;
  primaryCalendlyText?: string;
  /** Compact hero for interior pages vs full-bleed home */
  size?: "full" | "compact";
};

/**
 * Luxury full-bleed hero: brand-first, one H1, one support line, one CTA group.
 * RealScout office listings belong in the next section (OfficeListingsUnderHero).
 */
export default function LuxuryPageHero({
  brandEyebrow = "Search for Affordable Homes",
  h1,
  subhead,
  imageKey = "heroAffordable",
  imageSrc,
  imageAlt,
  showSearch = false,
  realscoutAgentId = "QWdlbnQtMjI1MDUw",
  primaryCalendlyUrl = CALENDLY.buyerConsultation,
  primaryCalendlyText = "Book Buyer Consultation",
  size = "compact",
}: LuxuryPageHeroProps) {
  const img = imageSrc
    ? { src: imageSrc, alt: imageAlt || h1 }
    : PAGE_IMAGES[imageKey];
  const minH = size === "full" ? "min-h-[88vh]" : "min-h-[72vh]";

  return (
    <section className="relative overflow-hidden bg-slate-950 text-white">
      <Image
        src={img.src}
        alt={img.alt}
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-slate-950/75 via-slate-950/65 to-slate-950/90"
        aria-hidden
      />
      <div
        className={`relative z-10 container mx-auto flex ${minH} flex-col items-center justify-center px-4 py-24 text-center md:py-28`}
      >
        <BrandPortrait
          size={size === "full" ? "xl" : "lg"}
          priority
          className="mb-6 ring-offset-slate-950"
        />
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-amber-200/90">
          {brandEyebrow}
        </p>
        <h1 className="mb-5 max-w-4xl font-serif text-4xl font-semibold leading-tight tracking-tight md:text-5xl lg:text-6xl">
          {h1}
        </h1>
        <p className="mb-8 max-w-2xl text-lg text-white/85 md:text-xl">
          {subhead}
        </p>

        {showSearch && (
          <div className="mb-8 flex w-full max-w-xl justify-center">
            <div
              className="w-full"
              dangerouslySetInnerHTML={{
                __html: `<realscout-simple-search agent-encoded-id="${realscoutAgentId}"></realscout-simple-search>`,
              }}
            />
          </div>
        )}

        <div className="flex flex-col gap-3 sm:flex-row">
          <a
            href={agentInfo.phoneTel}
            className="inline-flex items-center justify-center rounded-md bg-[#1e4fd6] px-7 py-3.5 text-base font-semibold text-white no-underline transition-colors hover:bg-blue-700 hover:no-underline"
          >
            <Phone className="mr-2 h-5 w-5" />
            Call {agentInfo.phone}
          </a>
          <CalendlyButton
            url={primaryCalendlyUrl}
            text={primaryCalendlyText}
            className="inline-flex items-center justify-center rounded-md border border-white/40 bg-white/10 px-7 py-3.5 text-base font-semibold text-white no-underline backdrop-blur transition-colors hover:bg-white/20 hover:no-underline"
          />
        </div>

        <p className="mt-8 max-w-xl text-sm text-white/60">
          {agentInfo.name} · {agentInfo.brokerage} · {officeInfo.address.full}
        </p>
      </div>
    </section>
  );
}
