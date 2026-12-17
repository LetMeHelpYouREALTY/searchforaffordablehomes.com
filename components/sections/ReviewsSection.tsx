"use client";

import BrandPortrait from "@/components/brand/BrandPortrait";
import SectionExtras from "@/components/brand/SectionExtras";
import { gbpProfileUrl } from "@/lib/gbp-schema";

interface ReviewsSectionProps {
  title?: string;
  subtitle?: string;
  googleReviewsUrl?: string;
  className?: string;
}

/**
 * Points buyers to the live Google listing. This site does not display a
 * star rating or review count that has not been verified.
 */
export default function ReviewsSection({
  title = "Google Reviews for Affordable Homes Las Vegas",
  subtitle = "Read what buyers and sellers wrote on the Google listing for Affordable Homes Las Vegas. This page does not post a star rating.",
  googleReviewsUrl = gbpProfileUrl,
  className = "",
}: ReviewsSectionProps) {
  return (
    <section className={`bg-slate-50 py-16 md:py-24 ${className}`}>
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-5 flex justify-center">
            <BrandPortrait size="md" />
          </div>
          <h2 className="mb-4 text-3xl font-bold text-slate-900 md:text-4xl lg:text-5xl">
            {title}
          </h2>
          <p className="text-xl text-slate-600">{subtitle}</p>
          <a
            href={googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center rounded-md bg-[#1e4fd6] px-5 py-3 font-semibold text-white no-underline"
          >
            Read Google reviews
          </a>
        </div>
        <div className="mx-auto max-w-6xl">
          <SectionExtras headline="Book a time to look at homes for sale" />
        </div>
      </div>
    </section>
  );
}
