import type { Metadata } from "next";
import Link from "next/link";
import {
  Phone,
  DollarSign,
  ArrowRight,
  Search,
  TrendingUp,
  MapPin,
  CheckCircle,
} from "lucide-react";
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
  title: "Las Vegas Homes for Sale | Affordable MLS Search",
  description:
    "Browse Las Vegas and Henderson homes for sale with live MLS listings. Payment-fit search with luxury realtor Dr. Jan Duffy. Call (702) 500-1942.",
  keywords: [
    "Las Vegas homes for sale",
    "affordable homes Las Vegas MLS",
    "Henderson real estate",
    "MLS listings Las Vegas",
    "houses for sale Las Vegas",
  ],
};

const popularSearches = [
  {
    name: "Summerlin Homes",
    href: "/neighborhoods/summerlin",
    count: "1,200+",
  },
  {
    name: "Henderson Properties",
    href: "/neighborhoods/henderson",
    count: "980+",
  },
  { name: "Green Valley", href: "/neighborhoods/green-valley", count: "450+" },
  {
    name: "The Ridges Luxury",
    href: "/neighborhoods/the-ridges",
    count: "85+",
  },
  {
    name: "Homes Under $400K",
    href: "/affordable-homes/under-400k",
    count: "Live",
  },
  { name: "New Construction", href: "/new-construction", count: "600+" },
];

const priceRanges = [
  {
    range: "Under $400K",
    description: "Condos, townhomes, and entry single-family inventory",
    count: "1,500+",
  },
  {
    range: "$400K – $600K",
    description: "Mid-range square footage across value corridors",
    count: "2,100+",
  },
  {
    range: "$600K – $1M",
    description: "Larger homes and amenity-dense communities",
    count: "1,200+",
  },
  {
    range: "$1M – $2M",
    description: "Luxury homes and guard-gated villages",
    count: "450+",
  },
  {
    range: "$2M+",
    description: "Ultra-luxury estates and custom builds",
    count: "180+",
  },
];

const neighborhoods = [
  {
    name: "Summerlin",
    slug: "summerlin",
    description:
      "Master-planned community with Red Rock proximity, 150+ parks, and Downtown Summerlin retail",
    medianPrice: "$625,000",
    daysOnMarket: 22,
  },
  {
    name: "Henderson",
    slug: "henderson",
    description:
      "Master-planned villages, Lake Las Vegas, and Green Valley amenity corridors",
    medianPrice: "$485,000",
    daysOnMarket: 24,
  },
  {
    name: "Green Valley",
    slug: "green-valley",
    description:
      "Established Henderson corridor with mature landscaping and golf courses",
    medianPrice: "$520,000",
    daysOnMarket: 26,
  },
  {
    name: "Southern Highlands",
    slug: "southern-highlands",
    description:
      "Guard-gated villages with championship golf and mountain views",
    medianPrice: "$750,000",
    daysOnMarket: 32,
  },
  {
    name: "North Las Vegas",
    slug: "north-las-vegas",
    description:
      "Entry-price and new-construction inventory with growing retail corridors",
    medianPrice: "$385,000",
    daysOnMarket: 18,
  },
  {
    name: "Skye Canyon",
    slug: "skye-canyon",
    description:
      "Northwest master-planned community with modern floor plans and mountain access",
    medianPrice: "$550,000",
    daysOnMarket: 20,
  },
];

const faqs = [
  {
    question: "How do I search for affordable homes on this listings page?",
    answer:
      "Start with the live office listings under the hero, then book a buyer consultation so Dr. Jan Duffy tunes RealScout filters to your monthly payment—including HOA, taxes, and insurance.",
  },
  {
    question: "How competitive is the Las Vegas housing market in 2026?",
    answer:
      "Inventory often runs near a slight seller’s market. Well-priced homes in Summerlin and Henderson can draw multiple offers. Pre-approval and an experienced buyer’s agent improve your odds.",
  },
  {
    question: "How much do I need for a down payment in Las Vegas?",
    answer:
      "FHA loans often require 3.5% down; conventional programs may allow 3–20%; VA loans may allow 0% for eligible buyers. Dr. Jan connects you with lenders who specialize in those programs.",
  },
  {
    question: "Are Las Vegas HOA fees expensive?",
    answer:
      "HOA dues range from roughly $25/month for basic maintenance to $400+/month for amenity-heavy guard-gated communities. Most standard neighborhoods fall between $50–$150/month. Dr. Jan reviews HOA documents before you offer.",
  },
];

const pageSchemas = combineSchemas(
  generateWebPageSchema({
    name: "Las Vegas Homes for Sale — Affordable MLS Search",
    description:
      "Live MLS property listings for Las Vegas, Henderson, and Summerlin with luxury realtor Dr. Jan Duffy.",
    url: "/listings",
  }),
  generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Listings", url: "/listings" },
  ]),
  generateServiceSchema({
    name: "Las Vegas MLS Property Search",
    description:
      "Live MLS property listings for Las Vegas, Henderson, and Summerlin homes for sale with payment-fit buyer representation.",
    url: "/listings",
  }),
  generateFAQSchema(faqs),
);

export default function ListingsPage() {
  return (
    <>
      <SchemaScript schema={pageSchemas} id="listings-schema" />
      <Navbar />
      <main>
        <LuxuryPageHero
          brandEyebrow="Search for Affordable Homes · Listings"
          h1="Las Vegas Homes for Sale—Payment-Fit MLS Search"
          subhead="Live MLS inventory across Las Vegas, Henderson, and Summerlin. Luxury realtor Dr. Jan Duffy filters for the monthly payment you can sustain—then books the showing."
          imageKey="heroAffordable"
          showSearch
          primaryCalendlyUrl={CALENDLY.showing}
          primaryCalendlyText="Schedule a Showing"
        />

        <OfficeListingsUnderHero
          title="Live Office Listings"
          subtitle="Updated MLS inventory — book a showing when a home clears your payment band."
        />

        <ContentImageSection
          h2="How to Use These Listings"
          lead="Sticker price is only the start. Dr. Jan Duffy reverse-engineers list price from your monthly payment, then shortlists homes you can actually close—across affordable corridors and luxury addresses."
          imageKey="houseDetail"
          blocks={[
            {
              h3: "Payment-first filters",
              body: "HOA, taxes, insurance, and rate stack into the real number before you tour.",
            },
            {
              h3: "Corridor matching",
              body: "Square footage, park access, golf, and commute times—not vague labels.",
            },
            {
              h3: "Showing-ready shortlists",
              body: "Tour only homes that clear your band with comps in hand.",
            },
          ]}
          calendlyHeadline="Book a buyer consultation first"
          calendlyUrl={CALENDLY.buyerConsultation}
        />

        <section className="bg-slate-50 py-16">
          <div className="container mx-auto px-4">
            <div className="mx-auto mb-10 max-w-3xl text-center">
              <h2 className="mb-3 font-serif text-3xl font-semibold text-slate-900">
                Popular Property Searches
              </h2>
              <p className="text-lg text-slate-600">
                Jump to neighborhood guides or payment-focused affordable-home
                paths, then return to live MLS under every hero.
              </p>
            </div>
            <div className="mx-auto grid max-w-5xl gap-4 md:grid-cols-3">
              {popularSearches.map((search) => (
                <Link
                  key={search.name}
                  href={search.href}
                  className="flex items-center justify-between border border-slate-200 bg-white p-4 no-underline transition-shadow hover:shadow-md hover:no-underline"
                >
                  <div>
                    <h3 className="font-semibold text-slate-900">
                      {search.name}
                    </h3>
                    <span className="text-sm text-slate-500">
                      {search.count} listings
                    </span>
                  </div>
                  <ArrowRight className="h-5 w-5 text-slate-400" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        <ContentImageSection
          h2="Las Vegas Home Price Bands"
          lead="Southern Nevada still offers more square footage per dollar than many coastal metros. Use these bands as a starting map—then lock your real monthly target with a lender and Dr. Jan."
          imageKey="valleyMarket"
          imageSide="right"
          tone="dark"
          calendlyHeadline="Free 15-minute market strategy call"
          calendlyUrl={CALENDLY.marketStrategy}
        >
          <ul className="mb-4 space-y-3">
            {priceRanges.map((price) => (
              <li
                key={price.range}
                className="flex items-start gap-3 border border-white/10 bg-white/5 p-3"
              >
                <DollarSign className="mt-0.5 h-5 w-5 shrink-0 text-amber-200/90" />
                <div>
                  <h3 className="font-semibold text-white">{price.range}</h3>
                  <p className="text-sm text-white/75">
                    {price.description} · {price.count} homes
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </ContentImageSection>

        <section className="bg-white py-16">
          <div className="container mx-auto px-4">
            <div className="mx-auto mb-10 max-w-3xl text-center">
              <h2 className="mb-3 font-serif text-3xl font-semibold text-slate-900">
                Neighborhoods with Active Inventory
              </h2>
              <p className="text-lg text-slate-600">
                Median price and days-on-market context for major corridors—pair
                with live listings above before you tour.
              </p>
            </div>
            <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-2 lg:grid-cols-3">
              {neighborhoods.map((neighborhood) => (
                <Link
                  key={neighborhood.name}
                  href={`/neighborhoods/${neighborhood.slug}`}
                  className="border border-slate-200 bg-white p-6 no-underline transition-shadow hover:shadow-md hover:no-underline"
                >
                  <h3 className="mb-2 text-lg font-semibold text-slate-900">
                    {neighborhood.name}
                  </h3>
                  <p className="mb-4 text-sm text-slate-600">
                    {neighborhood.description}
                  </p>
                  <div className="flex justify-between text-sm text-slate-500">
                    <span>
                      Median:{" "}
                      <strong className="text-slate-900">
                        {neighborhood.medianPrice}
                      </strong>
                    </span>
                    <span>
                      DOM:{" "}
                      <strong className="text-slate-900">
                        {neighborhood.daysOnMarket} days
                      </strong>
                    </span>
                  </div>
                </Link>
              ))}
            </div>
            <div className="mt-8 text-center">
              <Link
                href="/neighborhoods"
                className="inline-flex items-center font-semibold text-[#1e4fd6] no-underline hover:underline"
              >
                Explore All Neighborhoods{" "}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        <ContentImageSection
          h2="Why Work With a Buyer’s Agent on These Listings"
          lead="Builders and listing agents work for someone else. Your agent works for your payment comfort, contingencies, and long-term equity—whether the home is $350K or $3M."
          imageKey="services"
          blocks={[
            {
              h3: "Off-market access",
              body: "See quiet opportunities through a nationwide referral network.",
            },
            {
              h3: "Expert negotiation",
              body: "$127M+ closed volume means proven leverage on price and credits.",
            },
            {
              h3: "Local corridor knowledge",
              body: "Insider context on amenities, commute patterns, and upcoming inventory.",
            },
          ]}
          calendlyHeadline="Schedule a home showing"
          calendlyUrl={CALENDLY.showing}
        />

        <section className="bg-slate-50 py-16">
          <div className="container mx-auto max-w-5xl px-4">
            <h2 className="mb-8 text-center font-serif text-3xl font-semibold text-slate-900">
              From Search to Keys
            </h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  icon: Search,
                  h3: "Pre-approve & set payment",
                  body: "Know the monthly number before list prices distract you.",
                },
                {
                  icon: MapPin,
                  h3: "Filter corridors",
                  body: "Match square footage and commute to live MLS options.",
                },
                {
                  icon: TrendingUp,
                  h3: "Tour with comps",
                  body: "Showings include recent sales so you decide with data.",
                },
                {
                  icon: CheckCircle,
                  h3: "Offer & close",
                  body: "Negotiation and due diligence protect your equity.",
                },
              ].map(({ icon: Icon, h3, body }) => (
                <div key={h3} className="border border-slate-200 bg-white p-5">
                  <Icon className="mb-3 h-6 w-6 text-[#1e4fd6]" />
                  <h3 className="mb-2 font-semibold text-slate-900">{h3}</h3>
                  <p className="text-sm text-slate-600">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-16">
          <div className="container mx-auto max-w-4xl px-4">
            <h2 className="mb-6 font-serif text-3xl font-semibold text-slate-900">
              Listings FAQ
            </h2>
            <div className="space-y-4">
              {faqs.map((faq) => (
                <div key={faq.question} className="border border-slate-200 p-5">
                  <h3 className="mb-2 font-semibold text-slate-900">
                    {faq.question}
                  </h3>
                  <p className="text-slate-600">{faq.answer}</p>
                </div>
              ))}
            </div>
            <div className="mt-10 bg-[#1e4fd6] p-8 text-center text-white">
              <h2 className="mb-3 font-serif text-2xl font-semibold">
                Ready to Tour?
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
          url={CALENDLY.showing}
          title="Schedule Your Home Showing"
          subtitle="Tour affordable homes with Dr. Jan — comps pulled before you walk in."
        />
      </main>
      <RouteSeoDiscovery />

      <Footer />
    </>
  );
}
