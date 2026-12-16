import type { Metadata } from "next";
import { Phone } from "lucide-react";
import RouteSeoDiscovery from "@/components/seo/RouteSeoDiscovery";
import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import LuxuryPageHero from "@/components/sections/LuxuryPageHero";
import ContentImageSection from "@/components/sections/ContentImageSection";
import OfficeListingsUnderHero from "@/components/realscout/OfficeListingsUnderHero";
import CalendlyBookingSection from "@/components/calendly/CalendlyBookingSection";
import SchemaScript from "@/components/SchemaScript";
import InternalLinkHub from "@/components/seo/InternalLinkHub";
import AuthorityLinks from "@/components/seo/AuthorityLinks";
import { CALENDLY } from "@/lib/calendly";
import { agentInfo, officeInfo } from "@/lib/site-config";
import {
  combineSchemas,
  generateBreadcrumbSchema,
  generateFAQSchema,
  generateWebPageSchema,
} from "@/lib/schema";

export const metadata: Metadata = {
  title: "FAQ | Affordable Homes & Luxury Realtor Las Vegas",
  description:
    "FAQ on searching for affordable homes in Las Vegas with luxury realtor Dr. Jan Duffy—buying, selling, payment fit. Call (702) 500-1942.",
  keywords: [
    "affordable homes FAQ Las Vegas",
    "Las Vegas real estate questions",
    "buying a home Las Vegas",
    "selling a home Henderson",
    "Dr Jan Duffy FAQ",
  ],
};

const faqCategories = [
  {
    title: "About Dr. Jan Duffy",
    faqs: [
      {
        q: "Why work with Dr. Jan Duffy to search for affordable homes?",
        a: "Dr. Jan Duffy is a Top 1% Las Vegas REALTOR® (license S.0197614.LLC) with Berkshire Hathaway HomeServices Nevada Properties. You get luxury-level offer strategy and due diligence aimed at payment-fit inventory—not a discount process.",
      },
      {
        q: "What areas does Dr. Jan Duffy serve?",
        a: "Las Vegas, Henderson, North Las Vegas, Summerlin, The Ridges, Skye Canyon, Southern Highlands, Green Valley, Inspirada, Centennial Hills, Mountain’s Edge, and surrounding Clark County corridors.",
      },
      {
        q: "Does using a buyer’s agent cost more on an affordable home?",
        a: "Buyer representation is typically paid from the seller’s side of the commission. Dr. Jan explains compensation before you sign a buyer agreement so there are no surprises.",
      },
    ],
  },
  {
    title: "Buying Affordable Homes in Las Vegas",
    faqs: [
      {
        q: "What counts as an affordable home in Las Vegas?",
        a: "On this site, affordable usually means MLS homes that fit a buyer’s monthly payment comfort—often roughly $200K–$550K depending on down payment, rate, and HOA. Dr. Jan filters for payment fit, not sticker price alone.",
      },
      {
        q: "How long does the home buying process take?",
        a: "Typically 30–45 days from offer acceptance to closing. Cash purchases can close in as little as 7–14 days. Timeline depends on financing, inspections, and contingencies.",
      },
      {
        q: "Do I need a pre-approval before looking at homes?",
        a: "Yes. A pre-approval clarifies the monthly payment you can sustain and shows sellers you are ready. Dr. Jan connects buyers with trusted local lenders.",
      },
      {
        q: "How much do I need for a down payment?",
        a: "FHA loans often start at 3.5% down; conventional programs may allow 3–20%; VA loans may allow 0% for eligible buyers. Dr. Jan keeps your offer strategy aligned with the program you choose.",
      },
      {
        q: "Does Dr. Jan help with new construction?",
        a: "Yes. She provides buyer representation on new construction from builders such as Toll Brothers, Lennar, and Century Communities—protecting your interests while the builder typically pays the commission.",
      },
    ],
  },
  {
    title: "Selling Your Home",
    faqs: [
      {
        q: "What is my home worth in today’s market?",
        a: "Value depends on location, condition, square footage, and recent comparable sales. Dr. Jan provides free valuations using current MLS data and local pattern recognition since 1983.",
      },
      {
        q: "How long will it take to sell my home?",
        a: "Well-priced Las Vegas homes often average around 28 days on market; $1M+ inventory may take longer. Pricing strategy from day one matters more than waiting for a perfect season.",
      },
      {
        q: "How does Dr. Jan market my home?",
        a: "Professional photography, virtual tours, MLS syndication, social promotion, nationwide referral network exposure, and targeted digital advertising through Berkshire Hathaway HomeServices channels.",
      },
    ],
  },
  {
    title: "Investment Properties",
    faqs: [
      {
        q: "Does Dr. Jan help with investment purchases?",
        a: "Yes. She analyzes cash flow, HOA and tax loads, and resale liquidity across Las Vegas corridors—and connects investors with property management resources when needed.",
      },
      {
        q: "What returns are typical for Las Vegas rentals?",
        a: "Returns vary by property type and location. Many rental properties target roughly 5–8% cash-on-cash; Dr. Jan runs deal-specific numbers rather than averages alone.",
      },
    ],
  },
  {
    title: "Relocating to Las Vegas",
    faqs: [
      {
        q: "Can Dr. Jan help with relocations?",
        a: "Yes. A nationwide referral network coordinates the sale or purchase in your current city while Dr. Jan handles Las Vegas corridors, commute planning, and payment-fit search.",
      },
      {
        q: "How should relocators compare Las Vegas neighborhoods?",
        a: "Compare square footage, HOA dues, park and golf access, and drive times to employment centers. Summerlin, Henderson (Green Valley, Inspirada), Centennial Hills, and North Las Vegas cover different price and amenity bands.",
      },
      {
        q: "How does Las Vegas cost of living compare for relocators?",
        a: "Many relocators from California and other high-cost metros see lower housing costs and no state income tax. Dr. Jan maps your payment target to live MLS inventory before you tour.",
      },
    ],
  },
  {
    title: "Working with Dr. Jan Duffy",
    faqs: [
      {
        q: "What is Dr. Jan Duffy’s experience?",
        a: "In real estate since 1983, with $127M+ in closed transactions. She specializes in residential, luxury, investment, relocation, and payment-focused affordable-home searches across Southern Nevada.",
      },
      {
        q: "How do I contact Dr. Jan Duffy?",
        a: "Call or text (702) 500-1942 or email homes@heyberkshire.com. Office: 8850 W. Sunset, Suite 200, Las Vegas, NV 89148.",
      },
      {
        q: "How do I schedule a consultation?",
        a: "Book a buyer consultation, listing consultation, home showing, or free 15-minute market strategy call on Calendly, or call (702) 500-1942.",
      },
    ],
  },
];

const allFaqs = faqCategories.flatMap((category) =>
  category.faqs.map((faq) => ({
    question: faq.q,
    answer: faq.a,
  })),
);

const pageSchemas = combineSchemas(
  generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "FAQ", url: "/faq" },
  ]),
  generateWebPageSchema({
    name: "FAQ — Affordable Homes & Luxury Realtor Las Vegas",
    description:
      "Frequently asked questions about searching for affordable homes and working with luxury realtor Dr. Jan Duffy.",
    url: "/faq",
    dateModified: "2026-04-16",
  }),
  generateFAQSchema(allFaqs),
);

export default function FAQPage() {
  return (
    <>
      <SchemaScript schema={pageSchemas} id="faq-page-schema" />
      <Navbar />
      <main>
        <LuxuryPageHero
          brandEyebrow="Search for Affordable Homes · FAQ"
          h1="Affordable Homes FAQ with Luxury Realtor Answers"
          subhead="Direct answers on payment-fit buying, selling, relocating, and working with Dr. Jan Duffy across Las Vegas, Henderson, and Summerlin."
          imageKey="services"
          primaryCalendlyUrl={CALENDLY.buyerConsultation}
          primaryCalendlyText="Book Buyer Consultation"
        />

        <OfficeListingsUnderHero
          title="Live MLS Listings While You Read"
          subtitle="Browse office inventory, then book a consultation when a home clears your payment band."
        />

        <ContentImageSection
          h2="Why These Answers Focus on Payment Fit"
          lead="Search for Affordable Homes is built around luxury-level representation aimed at homes you can actually close. Every FAQ below ties back to monthly payment comfort, offer strategy, and clear next steps."
          imageKey="houseDetail"
          blocks={[
            {
              h3: "Buyer questions",
              body: "Pre-approval, down payment programs, and corridor matching before you tour.",
            },
            {
              h3: "Seller questions",
              body: "Pricing, marketing, and timeline expectations with BHHS Nevada Properties reach.",
            },
            {
              h3: "Still stuck?",
              body: "Book 30 minutes with Dr. Jan or call (702) 500-1942 for a direct answer.",
            },
          ]}
          calendlyHeadline="Get answers in a buyer consultation"
          calendlyUrl={CALENDLY.buyerConsultation}
        />

        <section className="bg-slate-50 py-16 md:py-20">
          <div className="container mx-auto max-w-4xl px-4">
            <div className="mb-10 text-center">
              <h2 className="mb-3 font-serif text-3xl font-semibold text-slate-900 md:text-4xl">
                Frequently Asked Questions
              </h2>
              <p className="text-lg text-slate-600">
                Organized by buying, selling, investing, relocating, and working
                with Dr. Jan Duffy.
              </p>
            </div>
            <div className="space-y-12">
              {faqCategories.map((category) => (
                <div key={category.title}>
                  <h2 className="mb-6 border-b border-slate-200 pb-2 font-serif text-2xl font-semibold text-slate-900">
                    {category.title}
                  </h2>
                  <div className="space-y-4">
                    {category.faqs.map((faq) => (
                      <div
                        key={faq.q}
                        className="border border-slate-200 bg-white p-5"
                      >
                        <h3 className="mb-2 font-semibold text-slate-900">
                          {faq.q}
                        </h3>
                        <p className="text-slate-600">{faq.a}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 bg-[#1e4fd6] p-8 text-center text-white">
              <h2 className="mb-3 font-serif text-2xl font-semibold">
                Still Have Questions?
              </h2>
              <p className="mb-4 text-blue-100">
                {agentInfo.name} · {officeInfo.address.full}
              </p>
              <a
                href={agentInfo.phoneTel}
                className="inline-flex items-center rounded-md bg-white px-6 py-3 font-semibold text-[#1e4fd6] no-underline hover:no-underline"
              >
                <Phone className="mr-2 h-5 w-5" />
                {agentInfo.phone}
              </a>
            </div>
          </div>
        </section>

        <ContentImageSection
          h2="From FAQ to Live Inventory"
          lead="When the answers are clear, the next step is a payment-fit shortlist. Dr. Jan pulls live MLS options and books showings only for homes that clear your band."
          imageKey="services"
          imageSide="right"
          tone="dark"
          calendlyHeadline="Schedule a home showing"
          calendlyUrl={CALENDLY.showing}
        />

        <InternalLinkHub />
        <AuthorityLinks />
        <CalendlyBookingSection
          url={CALENDLY.buyerConsultation}
          title="Book Your Affordable Homes Buyer Consultation"
          subtitle="30 minutes with Dr. Jan Duffy — payment-fit search plan, live MLS options, and clear next steps."
        />
      </main>
      <RouteSeoDiscovery />

      <Footer />
    </>
  );
}
