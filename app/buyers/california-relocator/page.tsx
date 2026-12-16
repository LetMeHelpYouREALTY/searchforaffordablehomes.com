import type { Metadata } from "next";
import Link from "next/link";
import { Phone, CheckCircle } from "lucide-react";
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
import SectionExtras from "@/components/brand/SectionExtras";
import BrandPortrait from "@/components/brand/BrandPortrait";
import { CALENDLY } from "@/lib/calendly";
import { agentInfo, officeInfo } from "@/lib/site-config";
import {
  combineSchemas,
  generateBreadcrumbSchema,
  generateFAQSchema,
  generateWebPageSchema,
  generateServiceSchema,
} from "@/lib/schema";

export const metadata: Metadata = {
  title: "California to Las Vegas Relocation | Affordable Homes",
  description:
    "Moving from California to Las Vegas? Stretch equity into more square footage with luxury realtor Dr. Jan Duffy. Zero state income tax, payment-fit MLS search. Call (702) 500-1942.",
  keywords: [
    "California to Las Vegas relocation",
    "moving from California to Nevada",
    "California relocator Las Vegas",
    "no state income tax Nevada",
    "affordable homes Las Vegas California buyers",
  ],
};

const faqs = [
  {
    question: "How much can I save moving from California to Nevada?",
    answer:
      "Nevada has no state income tax. Combined with typically lower home prices than many California metros, relocators often buy more square footage for the same payment—or pocket equity after selling in CA. Exact savings depend on income, sale price, and the Las Vegas home you choose.",
  },
  {
    question: "What areas do California relocators tour first?",
    answer:
      "Many start in Summerlin and Henderson for master-planned amenities and commute patterns similar to coastal suburbs, then compare payment-fit inventory in North Las Vegas and Centennial Hills. Dr. Jan maps square footage and drive times—not lifestyle labels.",
  },
  {
    question: "How long does it take to establish Nevada residency?",
    answer:
      "Residency steps typically include updating your driver’s license, vehicle registration, and voter registration after you move. Most people complete the basics within about 30 days. Confirm tax residency rules with your CPA—Dr. Jan coordinates the real estate timeline.",
  },
  {
    question: "What does California home equity buy in Las Vegas?",
    answer:
      "Sale proceeds from a higher-priced California home often translate into a larger Las Vegas property, room to invest, or both. Start with the affordable homes search if you want payment efficiency; luxury inventory is an optional path when equity allows.",
  },
];

const pageSchemas = combineSchemas(
  generateWebPageSchema({
    name: "California to Las Vegas Relocation",
    description:
      "Relocation guide for California buyers searching Las Vegas affordable homes and optional luxury inventory with Dr. Jan Duffy.",
    url: "/buyers/california-relocator",
  }),
  generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Buyers", url: "/buyers" },
    {
      name: "California Relocator",
      url: "/buyers/california-relocator",
    },
  ]),
  generateServiceSchema({
    name: "California to Las Vegas Buyer Relocation",
    description:
      "Buyer representation for California relocators — equity stretch planning, payment-fit MLS search, and dual-state closing coordination.",
    url: "/buyers/california-relocator",
  }),
  generateFAQSchema(faqs),
);

export default function CaliforniaRelocatorPage() {
  return (
    <>
      <SchemaScript schema={pageSchemas} id="ca-relocator-schema" />
      <Navbar />
      <main>
        <LuxuryPageHero
          brandEyebrow="Search for Affordable Homes · California Relocators"
          h1="California to Las Vegas Relocation — Stretch Equity Into More Home"
          subhead="Zero state income tax and typically lower purchase prices mean your California equity can buy more square footage. Dr. Jan Duffy runs a payment-first MLS search with luxury-level negotiation."
          imageKey="heroNeighborhood"
          primaryCalendlyUrl={CALENDLY.buyerConsultation}
          primaryCalendlyText="Book Buyer Consultation"
        />

        <OfficeListingsUnderHero
          title="Las Vegas Homes California Buyers Are Watching"
          subtitle="Live MLS office listings for relocators comparing payment, square footage, and commute times across the valley."
          priceMin="250000"
          priceMax="750000"
        />

        <ContentImageSection
          h2="Why California Equity Stretches Further Here"
          lead="Many relocators keep California payment habits and underbuy—or chase luxury before locking a payment plan. Dr. Jan starts with affordable-homes math, then opens optional inventory only when equity and cash flow support it."
          imageKey="houseDetail"
          blocks={[
            {
              h3: "No Nevada state income tax",
              body: "Confirm residency and tax strategy with your CPA. Real estate timing—sale, bridge, or rent-back—gets sequenced with Dr. Jan.",
            },
            {
              h3: "More square footage per dollar",
              body: "Compare bedroom count, lot size, and HOA dues against what the same payment bought in your California metro.",
            },
            {
              h3: "Same sunshine, shorter flights home",
              body: "Frequent flights to LAX, SFO, SAN, and other California airports keep family visits practical while you settle.",
            },
          ]}
          calendlyHeadline="Map your CA equity to a Las Vegas payment plan"
          calendlyUrl={CALENDLY.buyerConsultation}
        />

        <ContentImageSection
          h2="A Relocation Search That Starts Affordable"
          lead="This site’s primary keyword is affordable homes. Luxury corridors are an optional path when your equity supports them—Dr. Jan represents both with the same white-glove process."
          imageKey="services"
          imageSide="right"
          tone="dark"
          blocks={[
            {
              h3: "Payment-fit MLS first",
              body: "Filter live inventory to the monthly number you want after the California sale closes.",
            },
            {
              h3: "Corridor comparisons that stay factual",
              body: "Summerlin, Henderson, North Las Vegas, and Centennial Hills compared on price, size, and commute—not vague labels.",
            },
            {
              h3: "Optional luxury when equity allows",
              body: "If proceeds support it, tour The Ridges or other higher bands—then circle back to affordable search if the payment stretches too far.",
            },
          ]}
          calendlyHeadline="Tour options on a showing appointment"
          calendlyUrl={CALENDLY.showing}
        >
          <ul className="mb-4 space-y-3">
            {[
              {
                href: "/affordable-homes",
                label: "Search for affordable homes hub",
              },
              {
                href: "/affordable-homes/under-400k",
                label: "Homes under $400K",
              },
              {
                href: "/relocation",
                label: "Full Las Vegas relocation guide",
              },
              {
                href: "/buyers/luxury-homes-las-vegas",
                label: "Optional luxury inventory path",
              },
            ].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex items-center text-amber-200/90 no-underline hover:text-white hover:underline"
                >
                  <CheckCircle className="mr-2 h-4 w-4" />
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </ContentImageSection>

        <section className="bg-white py-16">
          <div className="container mx-auto px-4">
            <div className="mx-auto mb-8 max-w-4xl">
              <h2 className="mb-6 font-serif text-3xl font-semibold text-slate-900">
                California Relocator FAQ
              </h2>
              <div className="space-y-4">
                {faqs.map((faq) => (
                  <div
                    key={faq.question}
                    className="border border-slate-200 p-5"
                  >
                    <h3 className="mb-2 font-semibold text-slate-900">
                      {faq.question}
                    </h3>
                    <p className="text-slate-600">{faq.answer}</p>
                  </div>
                ))}
              </div>
              <SectionExtras
                headline="Free 15-min market strategy for CA movers"
                url={CALENDLY.marketStrategy}
                buttonText="Free Market Strategy Call"
              />
            </div>

            <div className="mx-auto max-w-4xl bg-[#1e4fd6] p-8 text-center text-white md:p-12">
              <BrandPortrait
                size="md"
                className="mx-auto mb-4 ring-offset-[#1e4fd6]"
              />
              <h2 className="mb-3 font-serif text-3xl font-semibold">
                Plan Your California to Las Vegas Move
              </h2>
              <p className="mb-2 text-blue-100">
                {agentInfo.name} · {agentInfo.brokerage}
              </p>
              <p className="mb-6 text-blue-100">{officeInfo.address.full}</p>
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

        <InternalLinkHub
          title="Relocation and affordable homes guides"
          subtitle="Equity stretch planning, payment bands, and valley corridor pages."
        />
        <AuthorityLinks />
        <CalendlyBookingSection
          url={CALENDLY.buyerConsultation}
          title="Book Your Relocation Buyer Consultation"
          subtitle="30 minutes with Dr. Jan Duffy — California equity math, payment-fit MLS plan, and clear next steps."
        />
      </main>
      <RouteSeoDiscovery />

      <Footer />
    </>
  );
}
