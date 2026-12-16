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
  title: "First-Time Home Buyers Las Vegas | Affordable Path",
  description:
    "First-time buyer in Las Vegas? Down payment options, builder incentives, and luxury-level guidance from Dr. Jan Duffy for affordable homes. Call (702) 500-1942.",
  keywords: [
    "first time home buyer Las Vegas",
    "first time buyer Nevada",
    "down payment assistance Las Vegas",
    "FHA loans Las Vegas",
    "affordable homes first time buyer",
  ],
};

const faqs = [
  {
    question: "How much down payment do I need for my first home in Las Vegas?",
    answer:
      "Requirements vary by loan type: FHA often requires 3.5% down, some conventional products allow as low as 3%, and VA loans may require 0% down for eligible veterans. Nevada assistance programs can help qualified buyers with down payment funds—ask Dr. Jan for current lender introductions.",
  },
  {
    question: "What is the FHA loan limit in Las Vegas for 2026?",
    answer:
      "Confirm the current Clark County FHA limit with your lender before you write an offer—limits adjust annually. Dr. Jan keeps your search band aligned with the product you actually qualify for.",
  },
  {
    question: "Where do first-time buyers find more inventory?",
    answer:
      "North Las Vegas, Mountain’s Edge, and Centennial Hills often list more payment-friendly single-family and townhome inventory. Start with the live MLS widget on this page, then filter by square footage, HOA dues, and commute time.",
  },
  {
    question: "Are there builder incentives for first-time buyers?",
    answer:
      "Las Vegas builders periodically offer closing-cost credits, rate buydowns, and upgrade packages. Incentives change by community and month—Dr. Jan compares new construction math against resale comps so you do not overpay for the package.",
  },
];

const pageSchemas = combineSchemas(
  generateWebPageSchema({
    name: "First-Time Home Buyers Las Vegas",
    description:
      "Complete first-time buyer playbook for Las Vegas affordable homes with Dr. Jan Duffy.",
    url: "/buyers/first-time-buyers",
  }),
  generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Buyers", url: "/buyers" },
    { name: "First-Time Buyers", url: "/buyers/first-time-buyers" },
  ]),
  generateServiceSchema({
    name: "First-Time Buyer Representation Las Vegas",
    description:
      "Buyer representation for first-time purchasers — financing path, MLS shortlists, and negotiation with luxury-level discipline.",
    url: "/buyers/first-time-buyers",
  }),
  generateFAQSchema(faqs),
);

export default function FirstTimeBuyersPage() {
  return (
    <>
      <SchemaScript schema={pageSchemas} id="buyers-ftb-schema" />
      <Navbar />
      <main>
        <LuxuryPageHero
          brandEyebrow="Search for Affordable Homes · First-Time Buyers"
          h1="First-Time Home Buyers in Las Vegas — Luxury Guidance, Entry Pricing"
          subhead="Dr. Jan Duffy pairs payment-first MLS search with white-glove negotiation so your first purchase closes clean—without guessing on down payment, incentives, or offer strategy."
          imageKey="heroAffordable"
          primaryCalendlyUrl={CALENDLY.buyerConsultation}
          primaryCalendlyText="Book Buyer Consultation"
        />

        <OfficeListingsUnderHero
          title="Homes First-Time Buyers Are Touring Now"
          subtitle="Live MLS office listings tuned for value-focused first purchases across Las Vegas, Henderson, and Summerlin."
          priceMin="200000"
          priceMax="550000"
        />

        <ContentImageSection
          h2="Financing That Makes the First Purchase Possible"
          lead="Down payment size, rate product, and monthly payment must fit before you fall for a floor plan. Dr. Jan introduces trusted lenders and keeps the search band honest."
          imageKey="houseDetail"
          blocks={[
            {
              h3: "Pre-approval before weekend opens",
              body: "Know your payment comfort and max list price before Saturday tours rewrite your budget.",
            },
            {
              h3: "FHA, VA, conventional, and assistance",
              body: "Product fit explained in dollars and timelines—not jargon. Assistance programs change; we verify current terms with lenders.",
            },
            {
              h3: "New construction vs resale math",
              body: "Builder credits and buydowns get compared to resale comps so the “deal” is real after HOA and taxes.",
            },
          ]}
          calendlyHeadline="Review financing options on a buyer consultation"
          calendlyUrl={CALENDLY.buyerConsultation}
        />

        <ContentImageSection
          h2="From Shortlist to Keys — How First Offers Win"
          lead="First-time buyers lose homes on messy contingencies and weak lender letters. Luxury realtor process keeps your offer competitive and protected."
          imageKey="services"
          imageSide="right"
          tone="dark"
          blocks={[
            {
              h3: "Payment-fit shortlists only",
              body: "RealScout filters and office listings stay inside the band your lender already confirmed.",
            },
            {
              h3: "Showings with comps in hand",
              body: "You tour knowing what sold nearby—and what repairs usually cost in that price band.",
            },
            {
              h3: "Inspection leverage that sticks",
              body: "Repair credits and walk-away clarity for buyers who cannot absorb surprise costs.",
            },
          ]}
          calendlyHeadline="Ready to tour? Schedule a showing"
          calendlyUrl={CALENDLY.showing}
        >
          <ul className="mb-4 space-y-3">
            {[
              {
                href: "/affordable-homes/first-time-buyers",
                label: "Affordable homes first-time path",
              },
              {
                href: "/affordable-homes/under-400k",
                label: "Homes under $400K",
              },
              {
                href: "/affordable-homes",
                label: "Search for affordable homes hub",
              },
              {
                href: "/new-construction",
                label: "New construction incentives",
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
                First-Time Buyer FAQ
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
                headline="Ask Dr. Jan your first-purchase questions live"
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
                Buy Your First Las Vegas Home With Confidence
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
          title="Related buyer guides"
          subtitle="Affordable homes paths, corridors, and financing next steps."
        />
        <AuthorityLinks />
        <CalendlyBookingSection
          url={CALENDLY.buyerConsultation}
          title="Book Your First-Time Buyer Consultation"
          subtitle="30 minutes with Dr. Jan Duffy — financing clarity, payment-fit MLS plan, and next steps."
        />
      </main>
      <RouteSeoDiscovery />

      <Footer />
    </>
  );
}
