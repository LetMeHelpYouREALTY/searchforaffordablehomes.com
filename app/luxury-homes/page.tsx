import type { Metadata } from "next";
import Link from "next/link";
import {
  Phone,
  Shield,
  Globe,
  Eye,
  Star,
  CheckCircle,
  Home,
  DollarSign,
  ArrowRight,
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
  title: "Las Vegas Luxury Homes | Dual Expertise Realtor",
  description:
    "Luxury homes and affordable-home search with Dr. Jan Duffy. The Ridges, Southern Highlands, Summerlin—plus payment-fit MLS. Call (702) 500-1942.",
  keywords: [
    "Las Vegas luxury homes",
    "The Ridges Las Vegas",
    "Summerlin luxury real estate",
    "luxury realtor affordable homes",
    "Dr Jan Duffy luxury",
  ],
};

const luxuryNeighborhoods = [
  {
    name: "The Ridges",
    location: "Summerlin",
    priceRange: "$2M – $15M+",
    description:
      "Guard-gated custom estates with Bear’s Best Golf Club and Red Rock or Strip view corridors.",
    features: [
      "Guard-gated",
      "Custom estates",
      "Bear's Best Golf",
      "View lots",
    ],
  },
  {
    name: "MacDonald Highlands",
    location: "Henderson",
    priceRange: "$1.5M – $10M+",
    description:
      "Hillside community with Dragon Ridge Country Club and panoramic Strip views.",
    features: ["Hillside lots", "Strip views", "Country club", "Private sites"],
  },
  {
    name: "Southern Highlands",
    location: "Las Vegas",
    priceRange: "$800K – $5M+",
    description:
      "Guard-gated villages with championship golf, mountain views, and resort amenities.",
    features: [
      "Guard-gated",
      "Championship golf",
      "Mountain views",
      "Multiple villages",
    ],
  },
  {
    name: "The Summit Club",
    location: "Summerlin",
    priceRange: "$3M – $20M+",
    description:
      "Private Tom Fazio golf community with limited homesites and invitation-oriented membership.",
    features: [
      "Private golf",
      "Limited homesites",
      "Tom Fazio design",
      "Exclusive access",
    ],
  },
  {
    name: "Ascaya",
    location: "Henderson",
    priceRange: "$2M – $12M+",
    description:
      "Contemporary custom architecture on dramatic hillside lots with panoramic views.",
    features: [
      "Modern architecture",
      "Panoramic views",
      "Custom homes",
      "Hillside lots",
    ],
  },
  {
    name: "Lake Las Vegas",
    location: "Henderson",
    priceRange: "$800K – $8M+",
    description:
      "Resort-style living on a private lake with golf, water recreation, and Mediterranean-inspired architecture.",
    features: [
      "Lakefront living",
      "Resort amenities",
      "Golf courses",
      "Mediterranean style",
    ],
  },
];

const luxuryServices = [
  "Private, off-market listing opportunities",
  "Professional architectural photography",
  "Drone and aerial video production",
  "Global syndication to luxury platforms",
  "Targeted marketing to qualified buyers",
  "Confidential transaction options",
  "International buyer connections",
  "Concierge closing coordination",
  "Staging consultations with luxury specialists",
  "Market analysis for pricing strategy",
];

const faqs = [
  {
    question: "What defines a luxury home in Las Vegas?",
    answer:
      "Homes at roughly $1M and above are generally considered luxury; ultra-luxury often starts near $3M. Typical features include custom architecture, premium locations, high-end finishes, and amenities such as private pools, home theaters, and wine cellars.",
  },
  {
    question: "Why does a luxury realtor also focus on affordable homes?",
    answer:
      "Dr. Jan Duffy applies the same white-glove process across price bands. Search for Affordable Homes is the primary CTA for payment-fit buyers; luxury expertise covers The Ridges, Southern Highlands, and similar corridors when goals move up-market—or when sellers need both audiences.",
  },
  {
    question: "How long do luxury homes take to sell in Las Vegas?",
    answer:
      "Luxury inventory often averages longer than the overall market—commonly around 45 days—though correctly priced exceptional properties can move faster. Pricing and marketing strategy matter at this level.",
  },
  {
    question: "Can I sell my luxury home privately without a public listing?",
    answer:
      "Yes. Dr. Jan offers confidential, off-market sales through her professional network when discretion is the priority.",
  },
  {
    question: "Do you work with international buyers?",
    answer:
      "Yes. A global referral network includes agents in major international markets. Dr. Jan has experience coordinating with buyers interested in Las Vegas luxury properties.",
  },
  {
    question: "How do I start if I’m not sure luxury is my price band?",
    answer:
      "Book an affordable-homes buyer consultation. Dr. Jan locks your payment comfort first, then expands the search only if your financing and goals support higher corridors. Call (702) 500-1942.",
  },
];

const pageSchemas = combineSchemas(
  generateWebPageSchema({
    name: "Las Vegas Luxury Homes — Dual Expertise with Affordable Search",
    description:
      "Luxury real estate and affordable-home search with Dr. Jan Duffy across Las Vegas, Henderson, and Summerlin.",
    url: "/luxury-homes",
  }),
  generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Luxury Homes", url: "/luxury-homes" },
  ]),
  generateServiceSchema({
    name: "Las Vegas Luxury Home Services",
    description:
      "Luxury buyer and seller representation with dual expertise in affordable-home payment-fit search.",
    url: "/luxury-homes",
    areaServed: ["Las Vegas, NV", "Henderson, NV", "Summerlin, NV"],
  }),
  generateFAQSchema(faqs),
);

export default function LuxuryHomesPage() {
  return (
    <>
      <SchemaScript schema={pageSchemas} id="luxury-homes-schema" />
      <Navbar />
      <main>
        <LuxuryPageHero
          brandEyebrow="Search for Affordable Homes · Luxury Expertise"
          h1="Luxury Homes—and Affordable Search—with One Realtor"
          subhead="Dr. Jan Duffy brings white-glove representation to The Ridges and Southern Highlands while Search for Affordable Homes remains the primary path for payment-fit MLS buyers."
          imageKey="heroLuxuryService"
          primaryCalendlyUrl={CALENDLY.buyerConsultation}
          primaryCalendlyText="Book Buyer Consultation"
        />

        <OfficeListingsUnderHero
          title="Live Inventory Across Price Bands"
          subtitle="Office listings span value corridors and luxury addresses — book a consultation to filter by payment or estate criteria."
        />

        <ContentImageSection
          h2="Dual Expertise, One Standard of Care"
          lead="Luxury buyers expect discretion and flawless execution. Affordable-home buyers deserve the same offer rigor. Dr. Jan Duffy does not run a discount process for payment-fit purchases—or a disconnected boutique for $1M+ deals."
          imageKey="heroLuxuryService"
          blocks={[
            {
              h3: "Primary CTA: affordable search",
              body: "Start with a buyer consultation that locks monthly payment comfort and live MLS filters.",
            },
            {
              h3: "Luxury when goals require it",
              body: "The Ridges, MacDonald Highlands, Summit Club–adjacent Summerlin, Ascaya, and Lake Las Vegas.",
            },
            {
              h3: "Same phone. Direct answers.",
              body: "Call (702) 500-1942 — Dr. Jan answers her own phone.",
            },
          ]}
          calendlyHeadline="Start with an affordable-homes consultation"
          calendlyUrl={CALENDLY.buyerConsultation}
        />

        <section className="bg-slate-50 py-16">
          <div className="container mx-auto px-4">
            <div className="mx-auto mb-10 max-w-3xl text-center">
              <h2 className="mb-3 font-serif text-3xl font-semibold text-slate-900">
                Why Choose Dr. Jan Duffy for Luxury Real Estate
              </h2>
              <p className="text-lg text-slate-600">
                Brand reach, global referrals, and concierge execution—backed by
                Berkshire Hathaway HomeServices Nevada Properties.
              </p>
            </div>
            <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  icon: Shield,
                  title: "Trusted brand",
                  desc: "BHHS reputation that attracts serious, qualified buyers",
                },
                {
                  icon: Globe,
                  title: "Global reach",
                  desc: "Referral network connecting listings to affluent markets",
                },
                {
                  icon: Eye,
                  title: "Discretion",
                  desc: "Privacy-focused marketing and off-market options",
                },
                {
                  icon: Star,
                  title: "White glove",
                  desc: "Concierge coordination from first showing to close",
                },
              ].map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  className="border border-slate-200 bg-white p-6 text-center"
                >
                  <Icon className="mx-auto mb-3 h-8 w-8 text-[#1e4fd6]" />
                  <h3 className="mb-2 font-semibold text-slate-900">{title}</h3>
                  <p className="text-sm text-slate-600">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <ContentImageSection
          h2="Premier Las Vegas Luxury Communities"
          lead="From guard-gated custom estates to lakefront architecture—compare square footage, golf access, and view corridors before you tour."
          imageKey="heroNeighborhood"
          imageSide="right"
          tone="dark"
          calendlyHeadline="Free 15-minute market strategy call"
          calendlyUrl={CALENDLY.marketStrategy}
        >
          <ul className="mb-4 space-y-3">
            {luxuryNeighborhoods.slice(0, 4).map((n) => (
              <li
                key={n.name}
                className="border border-white/10 bg-white/5 p-3"
              >
                <h3 className="font-semibold text-white">
                  {n.name}{" "}
                  <span className="text-sm font-normal text-amber-200/90">
                    · {n.priceRange}
                  </span>
                </h3>
                <p className="text-sm text-white/75">{n.description}</p>
              </li>
            ))}
          </ul>
          <Link
            href="/neighborhoods"
            className="inline-flex items-center text-amber-200/90 no-underline hover:text-white hover:underline"
          >
            Explore all neighborhoods <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </ContentImageSection>

        <section className="bg-white py-16">
          <div className="container mx-auto max-w-6xl px-4">
            <h2 className="mb-8 text-center font-serif text-3xl font-semibold text-slate-900">
              Luxury Community Snapshot
            </h2>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {luxuryNeighborhoods.map((neighborhood) => (
                <div
                  key={neighborhood.name}
                  className="border border-slate-200 p-6"
                >
                  <div className="mb-3 flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-semibold text-slate-900">
                        {neighborhood.name}
                      </h3>
                      <p className="text-sm text-slate-500">
                        {neighborhood.location}
                      </p>
                    </div>
                    <span className="bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-800">
                      {neighborhood.priceRange}
                    </span>
                  </div>
                  <p className="mb-4 text-sm text-slate-600">
                    {neighborhood.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {neighborhood.features.map((feature) => (
                      <span
                        key={feature}
                        className="bg-slate-50 px-2 py-1 text-xs text-slate-600"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <ContentImageSection
          h2="Luxury Buyer & Seller Services"
          lead="Buyers get off-market access and private showings. Sellers get premium media and global syndication. Payment-fit buyers still start on the affordable-homes path."
          imageKey="houseDetail"
          blocks={[
            {
              h3: "For luxury buyers",
              body: "Off-market access, scheduled private showings, expert negotiation, confidential representation.",
            },
            {
              h3: "For luxury sellers",
              body: "Architectural photography, global syndication, off-market options, strategic pricing.",
            },
            {
              h3: "For affordable-home buyers",
              body: "Primary CTA remains a buyer consultation—payment plan, corridors, and MLS next steps.",
            },
          ]}
          calendlyHeadline="Book your buyer consultation"
          calendlyUrl={CALENDLY.buyerConsultation}
        />

        <section className="bg-slate-900 py-16 text-white">
          <div className="container mx-auto max-w-5xl px-4">
            <h2 className="mb-4 text-center font-serif text-3xl font-semibold">
              Luxury Home Marketing Services
            </h2>
            <p className="mx-auto mb-8 max-w-3xl text-center text-white/75">
              Selling a luxury home requires more than an MLS listing. Dr. Jan
              Duffy showcases your property to qualified buyers through premium
              channels.
            </p>
            <div className="grid gap-3 md:grid-cols-2">
              {luxuryServices.map((service) => (
                <div
                  key={service}
                  className="flex items-center border border-white/10 bg-white/5 p-4"
                >
                  <CheckCircle className="mr-3 h-5 w-5 shrink-0 text-amber-200/90" />
                  <span>{service}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-16">
          <div className="container mx-auto max-w-4xl px-4">
            <div className="mb-8 grid gap-6 md:grid-cols-2">
              <div className="border border-slate-200 p-6">
                <h3 className="mb-3 flex items-center text-lg font-semibold text-slate-900">
                  <Home className="mr-2 h-5 w-5 text-[#1e4fd6]" />
                  Luxury buyers
                </h3>
                <p className="mb-4 text-sm text-slate-600">
                  Exclusive listings, off-market opportunities, and discrete
                  showings for discerning purchasers.
                </p>
                <Link
                  href="/buyers"
                  className="text-sm font-semibold text-[#1e4fd6] no-underline hover:underline"
                >
                  Buyer representation →
                </Link>
              </div>
              <div className="border border-slate-200 p-6">
                <h3 className="mb-3 flex items-center text-lg font-semibold text-slate-900">
                  <DollarSign className="mr-2 h-5 w-5 text-[#1e4fd6]" />
                  Affordable-home path
                </h3>
                <p className="mb-4 text-sm text-slate-600">
                  Payment-fit MLS search remains the primary CTA—start here if
                  your monthly target drives the decision.
                </p>
                <Link
                  href="/affordable-homes"
                  className="text-sm font-semibold text-[#1e4fd6] no-underline hover:underline"
                >
                  Affordable homes guide →
                </Link>
              </div>
            </div>

            <h2 className="mb-6 font-serif text-3xl font-semibold text-slate-900">
              Luxury Homes FAQ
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
                Talk Dual Strategy with Dr. Jan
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
          subtitle="30 minutes with Dr. Jan Duffy — payment-fit search plan first; luxury corridors when your goals require them."
        />
      </main>
      <RouteSeoDiscovery />

      <Footer />
    </>
  );
}
