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
  title: "Homes Under $400K Las Vegas | Affordable Homes Search",
  description:
    "Find affordable homes under $400K in Las Vegas and Henderson with luxury realtor Dr. Jan Duffy. Live MLS listings capped at $400,000. Call (702) 500-1942.",
  keywords: [
    "homes under 400k Las Vegas",
    "affordable homes under 400000",
    "homes under 400000 Henderson",
    "first time buyer homes Las Vegas",
  ],
};

const faqs = [
  {
    question: "Are there still homes under $400K in Las Vegas?",
    answer:
      "Yes—inventory fluctuates daily, but North Las Vegas and select valley corridors regularly list single-family homes, townhomes, and condos under $400K. Use the live RealScout office listings on this page for current MLS results.",
  },
  {
    question: "What should my monthly payment look like under $400K?",
    answer:
      "Payment depends on rate, down payment, taxes, insurance, and HOA dues. Dr. Jan Duffy builds a payment model before you tour so you do not fall for a list price outside your comfort zone.",
  },
  {
    question: "Do under-$400K homes need renovations?",
    answer:
      "Some are turnkey; others need light updates. Dr. Jan helps you price repairs against comps so you negotiate credits or walk when the math fails.",
  },
  {
    question: "Can I still get luxury realtor service at this price?",
    answer:
      "Yes. White-glove representation means tighter offers, inspection leverage, and contract protection—entry pricing does not mean a risky process.",
  },
];

const pageSchemas = combineSchemas(
  generateWebPageSchema({
    name: "Homes Under $400K Las Vegas",
    description:
      "Affordable homes under $400K with live MLS listings and buyer guidance from Dr. Jan Duffy.",
    url: "/affordable-homes/under-400k",
  }),
  generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Affordable Homes", url: "/affordable-homes" },
    { name: "Under $400K", url: "/affordable-homes/under-400k" },
  ]),
  generateServiceSchema({
    name: "Homes Under $400K Search Las Vegas",
    description:
      "Payment-first MLS search for Las Vegas and Henderson homes listed under $400,000.",
    url: "/affordable-homes/under-400k",
  }),
  generateFAQSchema(faqs),
);

export default function Under400kPage() {
  return (
    <>
      <SchemaScript schema={pageSchemas} id="under-400k-schema" />
      <Navbar />
      <main>
        <LuxuryPageHero
          brandEyebrow="Search for Affordable Homes · Under $400K"
          h1="Las Vegas Homes Under $400,000 — Payment-First Search"
          subhead="Luxury-level representation from Dr. Jan Duffy — live MLS capped at $400K, payment modeling before you tour, and offers that protect your equity."
          imageKey="heroAffordable"
          primaryCalendlyUrl={CALENDLY.buyerConsultation}
          primaryCalendlyText="Book Buyer Consultation"
        />

        <OfficeListingsUnderHero
          title="MLS Homes Under $400K"
          subtitle="Live office listings capped at $400,000 for affordable homes shoppers across Las Vegas and Henderson."
          priceMin="150000"
          priceMax="400000"
        />

        <ContentImageSection
          h2="What $400K Actually Buys in 2026"
          lead="Under-$400K inventory can include townhomes, smaller single-family footprints, and homes needing light updates. Dr. Jan maps square footage, HOA dues, and commute times to your payment target—not a wish-list sticker price."
          imageKey="houseDetail"
          blocks={[
            {
              h3: "Price band vs payment band",
              body: "A $389K list with high HOA can cost more monthly than a $410K home with lower dues. We reverse-engineer from payment comfort.",
            },
            {
              h3: "Repair math before you fall for it",
              body: "Roof, HVAC, and cosmetic updates get priced against comps so your offer accounts for real work—not surprise escrow drama.",
            },
            {
              h3: "Corridor shortlists",
              body: "North Las Vegas, Centennial Hills, and Mountain’s Edge often list more inventory in this band. Availability changes daily on the MLS widget above.",
            },
          ]}
          calendlyHeadline="Get your under-$400K shortlist"
          calendlyUrl={CALENDLY.buyerConsultation}
        />

        <ContentImageSection
          h2="How Dr. Jan Wins Offers Under $400K"
          lead="Entry pricing still means competition. Luxury realtor discipline—clean contingencies, inspection leverage, and lender readiness—keeps you competitive without overpaying."
          imageKey="services"
          imageSide="right"
          tone="dark"
          blocks={[
            {
              h3: "Pre-approval that matches the band",
              body: "Lenders confirm you can close at this price before you tour weekend opens.",
            },
            {
              h3: "Comps in hand at every showing",
              body: "You walk in knowing what sold nearby and what the seller’s list really implies.",
            },
            {
              h3: "Contract protection that sticks",
              body: "Inspection and appraisal strategies that protect buyers who cannot absorb surprise costs.",
            },
          ]}
          calendlyHeadline="Prefer a live walkthrough? Schedule a showing"
          calendlyUrl={CALENDLY.showing}
        >
          <ul className="mb-4 space-y-3">
            {[
              {
                href: "/affordable-homes",
                label: "Affordable homes hub",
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
                Homes Under $400K FAQ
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
                headline="Confirm what $400K buys in your ZIP — or book a showing"
                url={CALENDLY.showing}
                buttonText="Schedule a Showing"
              />
            </div>

            <div className="mx-auto max-w-4xl bg-[#1e4fd6] p-8 text-center text-white md:p-12">
              <BrandPortrait
                size="md"
                className="mx-auto mb-4 ring-offset-[#1e4fd6]"
              />
              <h2 className="mb-3 font-serif text-3xl font-semibold">
                Ready to Tour Under-$400K Homes?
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
          title="More affordable homes paths"
          subtitle="Keep exploring payment-fit guides, corridors, and live MLS inventory."
        />
        <AuthorityLinks />
        <CalendlyBookingSection
          url={CALENDLY.buyerConsultation}
          title="Book Your Under-$400K Buyer Consultation"
          subtitle="30 minutes with Dr. Jan Duffy — payment-fit shortlist and clear next steps for homes under $400,000."
        />
      </main>
      <RouteSeoDiscovery />

      <Footer />
    </>
  );
}
