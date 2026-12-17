import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle, Phone, MapPin, DollarSign, Home } from "lucide-react";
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
  title: "Affordable Homes Las Vegas | Luxury Realtor Search Guide",
  description:
    "Search for affordable homes in Las Vegas with luxury realtor Dr. Jan Duffy. Payment-fit MLS filters for Henderson and Summerlin. Call (702) 500-1942.",
  keywords: [
    "affordable homes",
    "affordable homes Las Vegas",
    "search for affordable homes",
    "homes under 500k Las Vegas",
    "luxury realtor affordable homes",
  ],
};

const faqs = [
  {
    question: "What is an affordable home in Las Vegas in 2026?",
    answer:
      "Most buyers searching for affordable homes target roughly $200,000–$550,000 depending on rate, down payment, and HOA dues. Dr. Jan Duffy builds a payment-first shortlist from live MLS data.",
  },
  {
    question: "Which areas have more affordable homes?",
    answer:
      "North Las Vegas, Centennial Hills, Mountain’s Edge, and select Henderson corridors often list more payment-friendly inventory. Availability changes daily.",
  },
  {
    question: "Do I need 20% down for an affordable home?",
    answer:
      "No. FHA, VA, and some conventional loans allow lower down payments. Dr. Jan introduces trusted lenders and keeps your offer strategy aligned with your payment comfort.",
  },
  {
    question: "How does luxury realtor service help on an affordable purchase?",
    answer:
      "White-glove representation means tighter offers, inspection leverage, and contract protection—so a value-priced home does not mean a risky process.",
  },
];

const pageSchemas = combineSchemas(
  generateWebPageSchema({
    name: "Affordable Homes Las Vegas — Luxury Realtor Guide",
    description:
      "Pillar guide to searching for affordable homes in Las Vegas with luxury realtor Dr. Jan Duffy.",
    url: "/affordable-homes",
  }),
  generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Affordable Homes", url: "/affordable-homes" },
  ]),
  generateServiceSchema({
    name: "Affordable Homes Search Las Vegas",
    description:
      "Buyer representation focused on affordable homes and search for affordable homes with negotiation.",
    url: "/affordable-homes",
  }),
  generateFAQSchema(faqs),
);

export default function AffordableHomesPage() {
  return (
    <>
      <SchemaScript schema={pageSchemas} id="affordable-homes-schema" />
      <Navbar />
      <main>
        <LuxuryPageHero
          brandEyebrow="Affordable Homes by Dr. Jan Duffy"
          h1="Affordable Homes in Las Vegas"
          subhead="Homes for sale in Las Vegas, Henderson, and Summerlin. Dr. Jan Duffy helps first-time home buyers and buyers looking under $400,000. Call (702) 500-1942."
          imageKey="heroAffordable"
          primaryCalendlyUrl={CALENDLY.buyerConsultation}
          primaryCalendlyText="Book Buyer Consultation"
        />

        <OfficeListingsUnderHero
          title="Live Affordable Homes Inventory"
          subtitle="Office listings filtered for value-focused buyers across the Las Vegas Valley."
        />

        <ContentImageSection
          h2="What Affordable Homes in Las Vegas Means"
          lead="Affordable means payment fit. Sticker price alone can mislead when HOA, taxes, insurance, and rate stack up. Dr. Jan maps your monthly target to real MLS homes you can actually close."
          imageKey="houseDetail"
          blocks={[
            {
              h3: "Monthly payment first",
              body: "We reverse-engineer list price from the payment you can sustain.",
            },
            {
              h3: "Homes for sale, including ones not listed yet",
              body: "Full RealScout access plus quiet opportunities when they appear.",
            },
            {
              h3: "Las Vegas neighborhoods that fit",
              body: "Square footage, amenities, and commute times—not vague labels.",
            },
          ]}
          calendlyHeadline="Get your list of affordable homes"
          calendlyUrl={CALENDLY.buyerConsultation}
        />

        <section className="bg-slate-50 py-16">
          <div className="container mx-auto px-4">
            <div className="mx-auto mb-10 max-w-3xl text-center">
              <div className="mb-4 flex justify-center">
                <BrandPortrait size="md" />
              </div>
              <h2 className="mb-3 font-serif text-3xl font-semibold text-slate-900">
                Dr. Jan Duffy’s Affordable Homes Search Process
              </h2>
              <p className="text-lg text-slate-600">
                Three steps from budget clarity to keys—with luxury realtor
                discipline at every stage.
              </p>
            </div>
            <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
              {[
                {
                  icon: DollarSign,
                  h3: "Define payment comfort",
                  text: "Lender intro + monthly target before you fall for a list price.",
                },
                {
                  icon: Home,
                  h3: "Filter live MLS",
                  text: "RealScout alerts tuned to your band across Las Vegas and Henderson.",
                },
                {
                  icon: MapPin,
                  h3: "Tour & negotiate",
                  text: "Showings with comps in hand, then offers that protect contingencies.",
                },
              ].map(({ icon: Icon, h3, text }) => (
                <div key={h3} className="border border-slate-200 bg-white p-6">
                  <Icon className="mb-3 h-6 w-6 text-[#1e4fd6]" />
                  <h3 className="mb-2 text-lg font-semibold text-slate-900">
                    {h3}
                  </h3>
                  <p className="text-sm text-slate-600">{text}</p>
                </div>
              ))}
            </div>
            <div className="mx-auto max-w-5xl">
              <SectionExtras
                headline="Book a buyer consultation to start"
                url={CALENDLY.buyerConsultation}
                buttonText="Book Buyer Consultation"
              />
            </div>
          </div>
        </section>

        <ContentImageSection
          h2="Start With These Affordable Homes Guides"
          lead="Deepen your search with payment-band and corridor guides, then book a showing when the shortlist is ready."
          imageKey="services"
          imageSide="right"
          tone="dark"
          calendlyHeadline="Prefer a live walkthrough? Schedule a showing"
          calendlyUrl={CALENDLY.showing}
        >
          <ul className="mb-4 space-y-3">
            {[
              {
                href: "/affordable-homes/under-400k",
                label: "Homes under $400K in Las Vegas",
              },
              {
                href: "/affordable-homes/first-time-buyers",
                label: "First-time buyers: affordable path",
              },
              {
                href: "/neighborhoods/north-las-vegas",
                label: "North Las Vegas value inventory",
              },
              {
                href: "/buyers/first-time-buyers",
                label: "Full first-time buyer playbook",
              },
              {
                href: "/affordable-homes/condos",
                label: "Las Vegas condos",
              },
              {
                href: "/affordable-homes/townhomes",
                label: "Las Vegas townhomes",
              },
              {
                href: "/neighborhoods/rhodes-ranch",
                label: "Rhodes Ranch Affordable Homes",
              },
              {
                href: "/buyers/down-payment-assistance",
                label: "Nevada down payment assistance",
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
                Affordable Homes FAQ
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
                headline="Ask Dr. Jan your budget question live"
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
                Ready to find Affordable Homes?
              </h2>
              <p className="mb-6 text-blue-100">
                Call or text {agentInfo.name} — {officeInfo.address.full}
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

        <InternalLinkHub
          title="Related affordable homes guides"
          subtitle="Keep exploring affordable neighborhoods, programs, and live MLS inventory."
        />
        <AuthorityLinks />
        <CalendlyBookingSection
          url={CALENDLY.buyerConsultation}
          title="Book Your Affordable Homes Buyer Consultation"
          subtitle="30 minutes — plan to find affordable homes and clear next steps with Dr. Jan Duffy."
        />
      </main>
      <RouteSeoDiscovery />

      <Footer />
    </>
  );
}
