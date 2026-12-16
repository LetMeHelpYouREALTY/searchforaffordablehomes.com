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
  title: "First-Time Buyers Affordable Homes Las Vegas",
  description:
    "First-time buyers: search for affordable homes in Las Vegas with luxury realtor Dr. Jan Duffy. Pre-approval path, MLS shortlists, and Calendly booking. Call (702) 500-1942.",
  keywords: [
    "first time buyer affordable homes",
    "first time home buyer Las Vegas",
    "affordable homes Las Vegas first time",
  ],
};

const faqs = [
  {
    question:
      "What is the first step for first-time buyers seeking affordable homes?",
    answer:
      "Get a lender pre-approval that states a payment comfort zone, then let Dr. Jan Duffy filter MLS inventory to that payment—not a wish-list price.",
  },
  {
    question: "How long does it take to buy an affordable home in Las Vegas?",
    answer:
      "Most financed purchases close in 30–45 days after offer acceptance. Cash can close faster. Timeline depends on inspections, appraisal, and loan conditions.",
  },
  {
    question: "Do I need 20% down as a first-time buyer?",
    answer:
      "No. FHA, VA, and some conventional loans allow lower down payments. Dr. Jan introduces trusted lenders and keeps your offer strategy aligned with your payment comfort.",
  },
  {
    question: "Where should first-time buyers start searching?",
    answer:
      "Start with the live MLS widget on this page, then narrow by square footage, commute time, and HOA dues. Related guides cover homes under $400K and North Las Vegas inventory.",
  },
];

const pageSchemas = combineSchemas(
  generateWebPageSchema({
    name: "First-Time Buyers Affordable Homes Las Vegas",
    description:
      "Step-by-step path for first-time buyers searching for affordable homes in Las Vegas with Dr. Jan Duffy.",
    url: "/affordable-homes/first-time-buyers",
  }),
  generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Affordable Homes", url: "/affordable-homes" },
    {
      name: "First-Time Buyers",
      url: "/affordable-homes/first-time-buyers",
    },
  ]),
  generateServiceSchema({
    name: "First-Time Buyer Affordable Homes Las Vegas",
    description:
      "Payment-first buyer representation for first-time purchasers searching affordable homes in Las Vegas and Henderson.",
    url: "/affordable-homes/first-time-buyers",
  }),
  generateFAQSchema(faqs),
);

export default function AffordableFirstTimeBuyersPage() {
  return (
    <>
      <SchemaScript schema={pageSchemas} id="affordable-ftb-schema" />
      <Navbar />
      <main>
        <LuxuryPageHero
          brandEyebrow="Search for Affordable Homes · First-Time Buyers"
          h1="First-Time Buyers: Affordable Homes Path in Las Vegas"
          subhead="Clear steps, live MLS listings, and luxury-level advocacy from Dr. Jan Duffy so your first purchase starts with payment confidence."
          imageKey="heroAffordable"
          primaryCalendlyUrl={CALENDLY.buyerConsultation}
          primaryCalendlyText="Book Buyer Consultation"
        />

        <OfficeListingsUnderHero
          title="Starter Inventory for First-Time Buyers"
          subtitle="Affordable homes currently listed for sale — filtered for value-focused first-time buyers."
          priceMin="200000"
          priceMax="500000"
        />

        <ContentImageSection
          h2="Your 5-Step Affordable Homes Path"
          lead="First purchases fail when buyers chase list price instead of payment. Dr. Jan sequences lender clarity, MLS filters, and protected offers so you close with eyes open."
          imageKey="houseDetail"
          blocks={[
            {
              h3: "1. Confirm payment comfort",
              body: "A trusted lender states the monthly number you can sustain—before weekend opens distract you.",
            },
            {
              h3: "2. Map square footage and commute must-haves",
              body: "Bedroom count, yard size, and drive times to work beat vague lifestyle labels.",
            },
            {
              h3: "3. Tour a payment-fit shortlist",
              body: "RealScout alerts and office listings keep you focused on homes you can actually close.",
            },
            {
              h3: "4. Write a clean, protected offer",
              body: "Inspection and appraisal strategy that first-time buyers need when reserves are thin.",
            },
            {
              h3: "5. Close with coordinated escrow",
              body: "Lender, title, and repairs sequenced so keys arrive without last-week panic.",
            },
          ]}
          calendlyHeadline="Walk the path on a live buyer consultation"
          calendlyUrl={CALENDLY.buyerConsultation}
        />

        <ContentImageSection
          h2="Programs and Inventory That Stretch a First Purchase"
          lead="Lower down-payment products and payment-band MLS filters make entry pricing achievable—without sacrificing negotiation quality."
          imageKey="houseDetail"
          imageSide="right"
          tone="dark"
          blocks={[
            {
              h3: "FHA, VA, and conventional options",
              body: "Dr. Jan introduces lenders who explain product fit in plain numbers—not acronym soup.",
            },
            {
              h3: "Under-$400K and starter corridors",
              body: "Pair this page with the under-$400K guide and North Las Vegas inventory when payment targets sit near entry pricing.",
            },
            {
              h3: "Full playbook when you need depth",
              body: "The buyers’ first-time guide covers incentives, timelines, and offer mechanics in more detail.",
            },
          ]}
          calendlyHeadline="Or schedule a showing when the shortlist is ready"
          calendlyUrl={CALENDLY.showing}
        >
          <ul className="mb-4 space-y-3">
            {[
              {
                href: "/buyers/first-time-buyers",
                label: "Full first-time buyer playbook",
              },
              {
                href: "/affordable-homes/under-400k",
                label: "Homes under $400K in Las Vegas",
              },
              {
                href: "/affordable-homes",
                label: "Affordable homes hub",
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
                First-Time Affordable Homes FAQ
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
                headline="Bring your pre-approval questions to a free strategy call"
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
                Start Your First Purchase With Clarity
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
          title="Next steps for first-time buyers"
          subtitle="Programs, corridors, and live MLS paths that keep payment first."
        />
        <AuthorityLinks />
        <CalendlyBookingSection
          url={CALENDLY.buyerConsultation}
          title="Schedule Your First-Time Buyer Consultation"
          subtitle="30 minutes with Dr. Jan Duffy — payment-fit search plan for your first Las Vegas home."
        />
      </main>
      <RouteSeoDiscovery />

      <Footer />
    </>
  );
}
