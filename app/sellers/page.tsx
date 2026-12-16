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
import { CALENDLY } from "@/lib/calendly";
import { agentInfo, officeInfo } from "@/lib/site-config";
import {
  combineSchemas,
  generateBreadcrumbSchema,
  generateFAQSchema,
  generateServiceSchema,
  generateWebPageSchema,
} from "@/lib/schema";

export const metadata: Metadata = {
  title: "Sell Your Las Vegas Home | Luxury Listing Agent",
  description:
    "Sell your Las Vegas or Henderson home with luxury listing agent Dr. Jan Duffy. Free valuation, BHHS marketing. Call (702) 500-1942.",
  keywords: [
    "sell home Las Vegas",
    "Las Vegas listing agent",
    "Henderson home selling",
    "what is my home worth Las Vegas",
    "luxury listing agent Las Vegas",
  ],
};

const sellingProcess = [
  {
    step: 1,
    h3: "Free home valuation",
    body: "Comparable sales, condition, and square footage priced for today’s buyers—not a generic Zestimate.",
  },
  {
    step: 2,
    h3: "Preparation & staging plan",
    body: "A prioritized checklist so repairs and staging dollars protect your net, not inflate it.",
  },
  {
    step: 3,
    h3: "Professional marketing",
    body: "Photography, virtual tours, MLS syndication, and BHHS nationwide referral exposure.",
  },
  {
    step: 4,
    h3: "Showings & feedback",
    body: "Coordinated tours with weekly activity reports so you know how the market responds.",
  },
  {
    step: 5,
    h3: "Offer review & negotiation",
    body: "Price, terms, contingencies, and buyer qualification scored before you accept.",
  },
  {
    step: 6,
    h3: "Contract to close",
    body: "Inspections, appraisal, repairs, title, and escrow managed through keys.",
  },
];

const includedServices = [
  "Professional photography & virtual tour",
  "Drone video for view or large-lot properties",
  "Comprehensive market analysis & pricing strategy",
  "MLS listing syndicated to 100+ websites",
  "Social media marketing campaign",
  "Targeted digital advertising",
  "Open house coordination",
  "Showing feedback & regular updates",
  "Expert negotiation on all offers",
  "Transaction coordination through closing",
  "Staging consultation with recommendations",
];

const faqs = [
  {
    question: "How long will it take to sell my Las Vegas home?",
    answer:
      "Well-priced homes often average around 28 days on market; $1M+ inventory may take longer. Pricing correctly from day one protects both timeline and net proceeds.",
  },
  {
    question: "What do I need to do to prepare my home for sale?",
    answer:
      "Dr. Jan provides a personalized checklist. Decluttering, minor repairs, fresh paint, and staging consultation typically deliver the highest return relative to cost.",
  },
  {
    question: "How does Dr. Jan market my home?",
    answer:
      "Professional media, MLS syndication, BHHS nationwide referral network exposure, social promotion, and targeted digital ads aimed at qualified buyers—including relocators searching for affordable homes and luxury purchasers.",
  },
  {
    question: "What are your commission rates?",
    answer:
      "Commission structures are negotiable and discussed in your listing consultation. Transparent pricing and marketing scope are covered before you sign.",
  },
  {
    question: "Should I wait for prices to go higher?",
    answer:
      "Recent appreciation has been gradual. Most sellers do better listing when ready rather than trying to time the market. Dr. Jan can run a personalized analysis for your address.",
  },
  {
    question: "Do I need to be moved out before listing?",
    answer:
      "Not always. Occupied homes sell every week. Vacant homes are easier to show and stage. Dr. Jan builds a plan around your timeline and next purchase—especially if you are selling into an affordable-home or move-up purchase.",
  },
];

const pageSchemas = combineSchemas(
  generateWebPageSchema({
    name: "Sell Your Las Vegas Home — Luxury Listing Agent",
    description:
      "Seller representation from Dr. Jan Duffy with luxury marketing and pricing strategy across Las Vegas and Henderson.",
    url: "/sellers",
  }),
  generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Sellers", url: "/sellers" },
  ]),
  generateServiceSchema({
    name: "Home Selling Services Las Vegas",
    description:
      "Luxury listing agent services for selling homes in Las Vegas, Henderson, and Summerlin.",
    url: "/sellers",
  }),
  generateFAQSchema(faqs),
);

export default function SellersPage() {
  return (
    <>
      <SchemaScript schema={pageSchemas} id="sellers-schema" />
      <Navbar />
      <main>
        <LuxuryPageHero
          brandEyebrow="Search for Affordable Homes · Sellers"
          h1="Sell Your Las Vegas Home with Luxury Listing Power"
          subhead="Dr. Jan Duffy prices, markets, and negotiates with Berkshire Hathaway HomeServices reach—whether buyers are payment-focused or shopping $1M+ corridors."
          imageKey="heroLuxuryService"
          primaryCalendlyUrl={CALENDLY.listingConsultation}
          primaryCalendlyText="Book Listing Consultation"
        />

        <OfficeListingsUnderHero
          title="What Buyers Are Seeing Right Now"
          subtitle="Live office listings — understand your competition while we price your home."
        />

        <ContentImageSection
          h2="The Dr. Jan Duffy Selling Advantage"
          lead="Search for Affordable Homes attracts value buyers; luxury marketing still reaches relocators and up-market purchasers. Your listing gets both audiences through one agent."
          imageKey="services"
          blocks={[
            {
              h3: "World-class marketing",
              body: "Professional media and syndication across 100+ sites plus BHHS brand channels.",
            },
            {
              h3: "Global buyer network",
              body: "Nationwide referrals—especially important for Las Vegas relocation demand.",
            },
            {
              h3: "Pricing that protects net",
              body: "In real estate since 1983—accurate comps so you attract offers without leaving money on the table.",
            },
            {
              h3: "Negotiation through close",
              body: "$127M+ closed volume means inspection and appraisal leverage handled with discipline.",
            },
          ]}
          calendlyHeadline="Book your listing consultation"
          calendlyUrl={CALENDLY.listingConsultation}
        />

        <section className="bg-slate-50 py-16">
          <div className="container mx-auto px-4">
            <div className="mx-auto mb-10 max-w-3xl text-center">
              <h2 className="mb-3 font-serif text-3xl font-semibold text-slate-900">
                The Home Selling Process
              </h2>
              <p className="text-lg text-slate-600">
                Six steps from valuation to closing with Dr. Jan Duffy managing
                the details.
              </p>
            </div>
            <div className="mx-auto grid max-w-5xl gap-4 md:grid-cols-2">
              {sellingProcess.map((item) => (
                <div
                  key={item.step}
                  className="flex gap-4 border border-slate-200 bg-white p-5"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#1e4fd6] font-semibold text-white">
                    {item.step}
                  </div>
                  <div>
                    <h3 className="mb-1 font-semibold text-slate-900">
                      {item.h3}
                    </h3>
                    <p className="text-sm text-slate-600">{item.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <ContentImageSection
          h2="Specialized Paths for Every Seller"
          lead="Move-up, downsize, divorce/probate, or relocate—each path needs a different timing and equity strategy. Choose your guide, then book a listing consultation."
          imageKey="story"
          imageSide="right"
          tone="dark"
          calendlyHeadline="Get a listing strategy with Dr. Jan"
          calendlyUrl={CALENDLY.listingConsultation}
        >
          <ul className="mb-4 space-y-3">
            {[
              {
                href: "/sellers/move-up",
                label: "Move-up sellers — coordinate buy & sell",
              },
              {
                href: "/sellers/downsizing",
                label: "Downsizing — extract equity, simplify",
              },
              {
                href: "/sellers/divorce-probate",
                label: "Divorce & probate — discreet handling",
              },
              {
                href: "/sellers/relocation",
                label: "Relocation — nationwide referral network",
              },
              {
                href: "/home-valuation",
                label: "Free home valuation",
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
          <div className="container mx-auto max-w-5xl px-4">
            <h2 className="mb-4 text-center font-serif text-3xl font-semibold text-slate-900">
              What’s Included When You List
            </h2>
            <p className="mx-auto mb-8 max-w-3xl text-center text-slate-600">
              Comprehensive marketing and transaction support designed to
              maximize exposure and protect your net proceeds.
            </p>
            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {includedServices.map((item) => (
                <div
                  key={item}
                  className="flex items-center border border-slate-200 bg-slate-50 p-4"
                >
                  <CheckCircle className="mr-3 h-5 w-5 shrink-0 text-[#1e4fd6]" />
                  <span className="text-sm text-slate-700">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <ContentImageSection
          h2="What’s Your Home Worth?"
          lead="Get a free, no-obligation valuation from Dr. Jan Duffy using current MLS comps and local pattern recognition—not a black-box algorithm. Office: 8850 W. Sunset, Suite 200."
          imageKey="houseDetail"
          blocks={[
            {
              h3: "Subdivision-level comps",
              body: "Recent sales matched to your square footage, condition, and amenities.",
            },
            {
              h3: "Net-sheet clarity",
              body: "See estimated proceeds after commissions, closing costs, and credits.",
            },
            {
              h3: "Next-home options",
              body: "If you’re buying again, we align sale timing with affordable or luxury inventory.",
            },
          ]}
          calendlyHeadline="Book a listing consultation"
          calendlyUrl={CALENDLY.listingConsultation}
        />

        <section className="bg-slate-50 py-16">
          <div className="container mx-auto max-w-4xl px-4">
            <h2 className="mb-6 font-serif text-3xl font-semibold text-slate-900">
              Seller FAQ
            </h2>
            <div className="space-y-4">
              {faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="border border-slate-200 bg-white p-5"
                >
                  <h3 className="mb-2 font-semibold text-slate-900">
                    {faq.question}
                  </h3>
                  <p className="text-slate-600">{faq.answer}</p>
                </div>
              ))}
            </div>
            <div className="mt-10 bg-[#1e4fd6] p-8 text-center text-white">
              <h2 className="mb-3 font-serif text-2xl font-semibold">
                Talk Listing Strategy with Dr. Jan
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

        <InternalLinkHub />
        <AuthorityLinks />
        <CalendlyBookingSection
          url={CALENDLY.listingConsultation}
          title="Book a Listing Consultation"
          subtitle="Subdivision comps, pricing strategy, and a plan to protect your equity."
        />
      </main>
      <RouteSeoDiscovery />

      <Footer />
    </>
  );
}
