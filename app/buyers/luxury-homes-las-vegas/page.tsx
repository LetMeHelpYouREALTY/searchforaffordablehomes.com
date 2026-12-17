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
  title: "Luxury Homes Las Vegas | Optional Path + Affordable Search",
  description:
    "Explore Las Vegas luxury homes as an optional path—then connect back to affordable homes search with Dr. Jan Duffy’s dual expertise. Call (702) 500-1942.",
  keywords: [
    "luxury homes Las Vegas",
    "The Ridges Las Vegas",
    "affordable homes Las Vegas",
    "luxury realtor affordable homes",
    "MacDonald Highlands",
  ],
};

const faqs = [
  {
    question: "Is this site only for luxury buyers?",
    answer:
      "No. Search for Affordable Homes is the primary focus. Luxury inventory is an optional path when budget allows. Dr. Jan Duffy represents both with the same white-glove process and always connects buyers back to payment-fit MLS search.",
  },
  {
    question: "What price bands count as luxury in Las Vegas?",
    answer:
      "Luxury typically starts near $1M+ depending on corridor and amenities, with ultra-luxury estates well above that. Exact thresholds move with the market—confirm current comps with Dr. Jan before you tour.",
  },
  {
    question: "Can the same realtor help with affordable and luxury?",
    answer:
      "Yes. Dr. Jan Duffy’s dual expertise means you can start with affordable homes search, then evaluate luxury inventory only if equity and payment support it—without switching agents mid-process.",
  },
  {
    question: "Where should I start if I’m unsure about budget?",
    answer:
      "Start on the affordable homes hub and the live MLS widget tuned for value-focused buyers. Book a buyer consultation to map payment comfort before touring higher bands.",
  },
];

const pageSchemas = combineSchemas(
  generateWebPageSchema({
    name: "Luxury Homes Las Vegas — Optional Path",
    description:
      "Luxury homes in Las Vegas framed as an optional path alongside Search for Affordable Homes with Dr. Jan Duffy.",
    url: "/buyers/luxury-homes-las-vegas",
  }),
  generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Buyers", url: "/buyers" },
    {
      name: "Luxury Homes Las Vegas",
      url: "/buyers/luxury-homes-las-vegas",
    },
  ]),
  generateServiceSchema({
    name: "Luxury & Affordable Homes Buyer Representation Las Vegas",
    description:
      "Dual-expertise buyer representation — affordable homes search first, luxury inventory as an optional path.",
    url: "/buyers/luxury-homes-las-vegas",
  }),
  generateFAQSchema(faqs),
);

export default function LuxuryHomesLasVegasPage() {
  return (
    <>
      <SchemaScript schema={pageSchemas} id="luxury-homes-buyers-schema" />
      <Navbar />
      <main>
        <LuxuryPageHero
          brandEyebrow="Search for Affordable Homes · Optional Luxury Path"
          h1="Luxury Homes in Las Vegas — Optional Path, Same Realtor Who Finds Affordable Homes"
          subhead="Dr. Jan Duffy’s dual expertise: start with payment-fit affordable search, then evaluate luxury inventory only when equity and cash flow support it."
          imageKey="heroLuxuryService"
          primaryCalendlyUrl={CALENDLY.buyerConsultation}
          primaryCalendlyText="Book Buyer Consultation"
        />

        <OfficeListingsUnderHero
          title="Start With Affordable Homes on the Market"
          subtitle="Primary keyword first: live MLS office listings for value-focused buyers. Luxury tours come after payment clarity."
          priceMin="200000"
          priceMax="550000"
        />

        <ContentImageSection
          h2="Affordable First — Luxury When It Fits"
          lead="This page exists for buyers who want to see higher bands without losing the site’s core promise: Search for Affordable Homes. Dr. Jan runs payment math first, then opens optional luxury corridors only when the numbers work."
          imageKey="luxuryKitchen"
          blocks={[
            {
              h3: "Payment comfort before prestige addresses",
              body: "List price theater does not help if the monthly payment breaks your plan. We reverse-engineer from payment—then decide whether luxury inventory is optional or unnecessary.",
            },
            {
              h3: "Dual expertise, one advocate",
              body: "The same agent who filters under-$400K and first-time inventory can also tour The Ridges, MacDonald Highlands, or Strip high-rises when equity allows.",
            },
            {
              h3: "Always a path back to affordable search",
              body: "Every luxury conversation links back to the affordable homes hub, under-$400K guide, and live MLS widgets tuned for value buyers.",
            },
          ]}
          calendlyHeadline="Clarify budget on a buyer consultation"
          calendlyUrl={CALENDLY.buyerConsultation}
        />

        <ContentImageSection
          h2="When Luxury Inventory Makes Sense"
          lead="Higher bands can mean more square footage, views, or amenities—but only after affordable-homes math clears. Use luxury as a comparison set, not a default."
          imageKey="services"
          imageSide="right"
          tone="dark"
          blocks={[
            {
              h3: "Corridors often compared",
              body: "Summerlin higher bands, Henderson view communities, and select high-rise inventory. Comps and HOA dues matter as much as the address.",
            },
            {
              h3: "Discrete representation",
              body: "Privacy, inspection rigor, and contract leverage scale with price—Dr. Jan brings the same discipline used on affordable purchases.",
            },
            {
              h3: "Showings with both shortlists",
              body: "Tour a luxury option beside a payment-fit affordable home so the tradeoffs stay concrete.",
            },
          ]}
          calendlyHeadline="Schedule a showing — affordable and optional luxury"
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
                href: "/luxury-homes",
                label: "Luxury homes pillar guide",
              },
              {
                href: "/neighborhoods/the-ridges",
                label: "The Ridges corridor page",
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
                Luxury vs Affordable Homes FAQ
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
                headline="Prefer a quick strategy call before touring luxury?"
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
                Start With Affordable Search — Tour Luxury Only If It Fits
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
          title="Back to affordable homes search"
          subtitle="Payment-fit guides, first-time paths, and live MLS inventory."
        />
        <AuthorityLinks />
        <CalendlyBookingSection
          url={CALENDLY.buyerConsultation}
          title="Book Your Buyer Consultation"
          subtitle="30 minutes with Dr. Jan Duffy — affordable-homes plan first, optional luxury path if the numbers support it."
        />
      </main>
      <RouteSeoDiscovery />

      <Footer />
    </>
  );
}
