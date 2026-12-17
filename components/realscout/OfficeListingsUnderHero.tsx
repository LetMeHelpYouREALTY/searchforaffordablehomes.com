"use client";

type OfficeListingsUnderHeroProps = {
  title?: string;
  subtitle?: string;
  /** Set only when this page should narrow the office inventory. */
  priceMin?: string;
  priceMax?: string;
};

/**
 * RealScout office listings sit directly under the page hero so MLS photos
 * are the next thing a visitor sees. The script loads once in the root layout.
 */
export default function OfficeListingsUnderHero({
  title = "Office Listings",
  subtitle = "Photos and details from Berkshire Hathaway HomeServices Nevada Properties listings currently for sale.",
  priceMin,
  priceMax,
}: OfficeListingsUnderHeroProps) {
  const priceAttrs = [
    priceMin ? `price-min="${priceMin}"` : "",
    priceMax ? `price-max="${priceMax}"` : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <section
      id="office-listings"
      className="scroll-mt-24 border-b border-slate-200 bg-white py-8 md:py-10"
      aria-labelledby="office-listings-heading"
    >
      <div className="container mx-auto px-4">
        <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="office-listings-heading"
              className="text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl"
            >
              {title}
            </h2>
            <p className="mt-1 max-w-3xl text-base text-slate-600">{subtitle}</p>
          </div>
          <a
            href="http://drjanduffy.realscout.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold text-[#1e4fd6] hover:underline"
          >
            Open full search
          </a>
        </div>

        <div
          className="w-full"
          dangerouslySetInnerHTML={{
            __html: `<realscout-office-listings agent-encoded-id="QWdlbnQtMjI1MDUw" sort-order="NEWEST" listing-status="For Sale" property-types="SFR,MF,TC" ${priceAttrs}></realscout-office-listings>`,
          }}
        />
      </div>
    </section>
  );
}
