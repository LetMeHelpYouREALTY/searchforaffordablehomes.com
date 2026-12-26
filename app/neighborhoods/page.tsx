import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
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
  title: "Las Vegas Neighborhoods | Homes for Sale",
  description:
    "Compare Las Vegas and Henderson neighborhoods by price band, square footage, parks, golf, and commute. Luxury realtor Dr. Jan Duffy. Call (702) 500-1942.",
  keywords: [
    "Las Vegas neighborhoods",
    "Henderson communities",
    "Summerlin real estate",
    "affordable homes Las Vegas neighborhoods",
    "where to buy affordable homes Las Vegas",
  ],
};

const neighborhoods = [
  {
    name: "Summerlin",
    slug: "summerlin",
    medianPrice: "$730,000",
    priceChange: "Median sale, ZIP 89138 · Rechat, Nov 2026",
    description:
      "Master-planned community with 150+ parks, trail networks, Red Rock Canyon proximity, and Downtown Summerlin retail.",
    highlights: [
      "150+ Parks",
      "Red Rock Views",
      "Downtown Summerlin",
      "Trail Networks",
    ],
    note: "Mid-to-upper price band; strong amenities density",
  },
  {
    name: "Henderson",
    slug: "henderson",
    medianPrice: "$472,375",
    priceChange: "Median sale, Henderson · Rechat, Nov 2026",
    description:
      "Nevada’s second-largest city with master-planned villages, Lake Las Vegas, Green Valley retail, and varied square-footage inventory.",
    highlights: [
      "Lake Las Vegas",
      "Green Valley",
      "Master-Planned Villages",
      "Park Systems",
    ],
    note: "Broad price bands from value to luxury",
  },
  {
    name: "Green Valley",
    slug: "green-valley",
    medianPrice: "$407,500",
    priceChange: "Median sale, ZIP 89074 · Rechat, Nov 2026",
    description:
      "Established Henderson corridor with mature landscaping, golf courses, walking trails, and The District at Green Valley Ranch.",
    highlights: [
      "Golf Courses",
      "Walking Trails",
      "The District",
      "Mature Trees",
    ],
    note: "Established inventory with amenity access",
  },
  {
    name: "The Ridges",
    slug: "the-ridges",
    medianPrice: "Ask for comps",
    priceChange: "5 sold in Nov 2026, too few for a median · Rechat",
    description:
      "Guard-gated Summerlin community with custom estates, Bear’s Best Golf Club, and Strip or Red Rock view corridors.",
    highlights: [
      "Guard-Gated",
      "Custom Estates",
      "Bear's Best Golf",
      "Strip Views",
    ],
    note: "Ultra-luxury custom and estate inventory",
  },
  {
    name: "Southern Highlands",
    slug: "southern-highlands",
    medianPrice: "$497,450",
    priceChange: "Median sale, ZIP 89141 · Rechat, Nov 2026",
    description:
      "Master-planned community with championship golf, mountain views, and guard-gated villages across multiple price bands.",
    highlights: [
      "Championship Golf",
      "Guard-Gated Villages",
      "Mountain Views",
      "Resort Amenities",
    ],
    note: "Luxury and upper mid-market options",
  },
  {
    name: "North Las Vegas",
    slug: "north-las-vegas",
    medianPrice: "$408,000",
    priceChange: "Median sale, North Las Vegas · Rechat, Nov 2026",
    description:
      "Strong entry-price and new-construction inventory with growing retail corridors and larger lot options in select villages.",
    highlights: ["New Construction", "Entry Price Bands", "Larger Lot Options"],
    note: "Often the strongest affordable-home inventory",
  },
  {
    name: "Skye Canyon",
    slug: "skye-canyon",
    medianPrice: "$532,000",
    priceChange: "Median sale, ZIP 89166 · Rechat, Nov 2026",
    description:
      "Northwest master-planned community with mountain views, Skye Center amenities, and newer square-footage floor plans.",
    highlights: [
      "Newer Homes",
      "Mountain Views",
      "Skye Center",
      "Amenity Campus",
    ],
    note: "Move-up value with modern floor plans",
  },
  {
    name: "Centennial Hills",
    slug: "centennial-hills",
    medianPrice: "$564,888",
    priceChange: "Median sale, ZIP 89149 · Rechat, Nov 2026",
    description:
      "Northwest Las Vegas corridor with mountain proximity, parks, and mid-range pricing relative to Summerlin proper.",
    highlights: ["Mountain Access", "Parks", "Shopping Corridors"],
    note: "Mid-range pricing with outdoor access",
  },
  {
    name: "Inspirada",
    slug: "inspirada",
    medianPrice: "$478,250",
    priceChange: "Median sale, ZIP 89044 · Rechat, Nov 2026",
    description:
      "Henderson master-planned community with resort-style pools, walking trails, and newer construction floor plans.",
    highlights: [
      "Resort Pools",
      "Walking Trails",
      "New Construction",
      "Amenity Centers",
    ],
    note: "Newer inventory with resort amenities",
  },
  {
    name: "Mountain's Edge",
    slug: "mountains-edge",
    medianPrice: "$469,750",
    priceChange: "Median sale, ZIP 89178 · Rechat, Nov 2026",
    description:
      "Southwest Las Vegas master-planned community with mountain views, parks, and payment-friendly single-family options.",
    highlights: [
      "Mountain Views",
      "Parks",
      "Value Inventory",
      "Single-Family Focus",
    ],
    note: "Southwest value corridor for affordable homes",
  },
  {
    name: "Rhodes Ranch",
    slug: "rhodes-ranch",
    medianPrice: "Live MLS",
    priceChange: "",
    description:
      "Spring Valley master-planned community in southwest Las Vegas. Compare price, square footage, and HOA dues before you tour.",
    highlights: ["Spring Valley", "HOA comparison", "Southwest Las Vegas"],
    note: "Named on the Affordable Homes profile",
  },
  {
    name: "Spring Valley",
    slug: "spring-valley",
    medianPrice: "Live MLS",
    priceChange: "",
    description:
      "Southwest Las Vegas area that includes Rhodes Ranch. Condos, townhomes, and single-family homes sorted by payment.",
    highlights: ["Rhodes Ranch", "Condos", "Townhomes"],
    note: "Southwest search area",
  },
  {
    name: "Enterprise",
    slug: "enterprise",
    medianPrice: "Live MLS",
    priceChange: "",
    description:
      "Unincorporated southwest community that includes Mountain's Edge and Southern Highlands. Payments are not the same in both.",
    highlights: ["Mountain's Edge", "Southern Highlands", "Clark County"],
    note: "Two communities, two payment bands",
  },
];

const faqs = [
  {
    question: "Which Las Vegas neighborhoods have more affordable homes?",
    answer:
      "North Las Vegas, Centennial Hills, Mountain’s Edge, and parts of Henderson often have more affordable homes for sale. Listings change daily. Dr. Jan Duffy filters them by the monthly payment you can carry.",
  },
  {
    question: "How does Dr. Jan Duffy match buyers to neighborhoods?",
    answer:
      "She starts with payment comfort, then compares square footage, HOA dues, park and golf access, and commute times to your work or routine—not vague lifestyle labels.",
  },
  {
    question: "Can I tour multiple neighborhoods in one day?",
    answer:
      "Yes. Book a buyer consultation first so the shortlist fits your payment, then schedule showings in the areas that fit. Call (702) 500-1942.",
  },
  {
    question: "Where is Dr. Jan Duffy’s office?",
    answer:
      "8850 W. Sunset, Suite 200, Las Vegas, NV 89148. Phone (702) 500-1942.",
  },
];

const pageSchemas = combineSchemas(
  generateWebPageSchema({
    name: "Las Vegas Neighborhoods — Affordable Homes & Luxury Corridors",
    description:
      "Compare Las Vegas and Henderson neighborhoods by price, amenities, and commute with luxury realtor Dr. Jan Duffy.",
    url: "/neighborhoods",
  }),
  generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Neighborhoods", url: "/neighborhoods" },
  ]),
  generateFAQSchema(faqs),
);

export default function NeighborhoodsPage() {
  return (
    <>
      <SchemaScript schema={pageSchemas} id="neighborhoods-schema" />
      <Navbar />
      <main>
        <LuxuryPageHero
          brandEyebrow="Affordable Homes · Neighborhoods"
          h1="Las Vegas Neighborhoods with Homes for Sale"
          subhead="Dr. Jan Duffy maps affordable homes for sale to square footage, parks, golf, and commute times across Las Vegas, Henderson, and Summerlin."
          imageKey="heroNeighborhood"
          primaryCalendlyUrl={CALENDLY.buyerConsultation}
          primaryCalendlyText="Book Buyer Consultation"
        />

        <OfficeListingsUnderHero
          title="Homes Across Las Vegas Neighborhoods"
          subtitle="Live office listings — filter by corridor after your payment target is clear."
        />

        <ContentImageSection
          h2="Compare Las Vegas Homes for Sale by Neighborhood"
          lead="Luxury-level buyer advocacy means corridor facts, not slogans. Dr. Jan Duffy compares median price bands, typical square footage, amenity density, and drive times so your shortlist matches what you can close."
          imageKey="heroNeighborhood"
          blocks={[
            {
              h3: "Monthly payment first",
              body: "HOA, taxes, and insurance stack into the real monthly number before we tour.",
            },
            {
              h3: "Amenities you can count",
              body: "Park counts, golf access, trail miles, and retail corridors—not vague claims.",
            },
            {
              h3: "Commute & square footage",
              body: "Match floor plans and drive times to how you actually live week to week.",
            },
          ]}
          calendlyHeadline="Map your budget to the right corridor"
          calendlyUrl={CALENDLY.buyerConsultation}
        />

        <section className="bg-slate-50 py-16 md:py-20">
          <div className="container mx-auto px-4">
            <div className="mx-auto mb-10 max-w-3xl text-center">
              <h2 className="mb-3 font-serif text-3xl font-semibold text-slate-900 md:text-4xl">
                Explore Las Vegas & Henderson Communities
              </h2>
              <p className="text-lg text-slate-600">
                From entry-price North Las Vegas inventory to The Ridges
                estates— each corridor linked below includes live MLS context.
              </p>
            </div>
            <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-2">
              {neighborhoods.map((neighborhood) => (
                <Link
                  key={neighborhood.slug}
                  href={`/neighborhoods/${neighborhood.slug}`}
                  className="border border-slate-200 bg-white p-6 no-underline transition-shadow hover:shadow-md hover:no-underline"
                >
                  <div className="mb-3 flex items-start justify-between gap-4">
                    <div>
                      <div className="mb-1 flex items-center gap-2 text-[#1e4fd6]">
                        <MapPin className="h-4 w-4" />
                        <h3 className="text-lg font-semibold text-slate-900">
                          {neighborhood.name}
                        </h3>
                      </div>
                      <p className="text-sm text-slate-500">
                        {neighborhood.note}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-slate-900">
                        {neighborhood.medianPrice}
                      </div>
                      <div className="text-sm text-slate-500">
                        {neighborhood.priceChange
                          ? neighborhood.priceChange
                          : "Ask for a current comp"}
                      </div>
                    </div>
                  </div>
                  <p className="mb-4 text-sm text-slate-600">
                    {neighborhood.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {neighborhood.highlights.map((highlight) => (
                      <span
                        key={highlight}
                        className="bg-slate-100 px-2 py-1 text-xs text-slate-700"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <ContentImageSection
          h2="Affordable Homes and Luxury Homes for Sale"
          lead="Start with affordable homes in Las Vegas. The same help covers The Ridges, Southern Highlands, and MacDonald Highlands when your budget is higher."
          imageKey="southernHighlands"
          imageSide="right"
          tone="dark"
          blocks={[
            {
              h3: "Affordable homes in Las Vegas",
              body: "North Las Vegas, Centennial Hills, Mountain’s Edge, and select Henderson villages.",
            },
            {
              h3: "Luxury homes for sale",
              body: "The Ridges, Southern Highlands, Summit Club–adjacent Summerlin, and Ascaya.",
            },
            {
              h3: "One agent across both",
              body: "Dr. Jan Duffy applies the same diligence from first payment plan to seven-figure offers.",
            },
          ]}
          calendlyHeadline="Book a free 15-minute market strategy call"
          calendlyUrl={CALENDLY.marketStrategy}
        />

        <section className="bg-white py-16">
          <div className="container mx-auto max-w-4xl px-4">
            <h2 className="mb-6 font-serif text-3xl font-semibold text-slate-900">
              Neighborhood FAQ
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
                Talk Corridor Strategy with Dr. Jan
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
          url={CALENDLY.buyerConsultation}
          title="Book Your Affordable Homes Buyer Consultation"
          subtitle="30 minutes with Dr. Jan Duffy — payment plan, corridors, and MLS next steps."
        />
      </main>
      <RouteSeoDiscovery />

      <Footer />
    </>
  );
}
