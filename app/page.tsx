import RouteSeoDiscovery from "@/components/seo/RouteSeoDiscovery";
import TopicPhoto from "@/components/sections/TopicPhoto";
import { PAGE_IMAGES } from "@/lib/page-images";
import Navbar from "@/components/layouts/Navbar";
import OfficeListingsUnderHero from "@/components/realscout/OfficeListingsUnderHero";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import ReviewsSection from "@/components/sections/ReviewsSection";
import FAQSection from "@/components/sections/FAQSection";
import CTASection from "@/components/sections/CTASection";
import Footer from "@/components/layouts/Footer";
import LuxuryPageHero from "@/components/sections/LuxuryPageHero";
import ContentImageSection from "@/components/sections/ContentImageSection";
import CalendlyBookingSection from "@/components/calendly/CalendlyBookingSection";
import SchemaScript from "@/components/SchemaScript";
import InternalLinkHub from "@/components/seo/InternalLinkHub";
import AuthorityLinks from "@/components/seo/AuthorityLinks";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { getPageDomainConfig } from "@/lib/get-domain-config";
import { CALENDLY } from "@/lib/calendly";
import {
  combineSchemas,
  generateFAQSchema,
  generateWebPageSchema,
  generateBreadcrumbSchema,
} from "@/lib/schema";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Affordable Homes Las Vegas | Luxury Realtor Dr. Jan Duffy",
  description:
    "Search for affordable homes in Las Vegas, Henderson, and Summerlin with luxury realtor Dr. Jan Duffy. Payment-fit MLS search. Call (702) 500-1942.",
  keywords: [
    "affordable homes",
    "affordable homes Las Vegas",
    "search for affordable homes",
    "luxury realtor Las Vegas",
    "Dr Jan Duffy",
  ],
};

const homeFaqs = [
  {
    question: "What counts as an affordable home in Las Vegas?",
    answer:
      "On this site, affordable homes usually means MLS listings that fit a buyer’s payment comfort—often $200K–$550K depending on down payment, rate, and HOA. Dr. Jan Duffy filters for payment fit, not just list price.",
  },
  {
    question: "Why work with a luxury realtor to find an affordable home?",
    answer:
      "Luxury-level representation means tighter offers, cleaner due diligence, and negotiation that protects your equity—even when the purchase price is value-focused. Dr. Jan Duffy applies the same process she uses on higher-priced deals.",
  },
  {
    question: "Can I search for affordable homes without a huge down payment?",
    answer:
      "Yes. FHA, VA, and some conventional programs start with low down payments. Dr. Jan connects buyers with trusted local lenders and matches inventory to the payment you can sustain.",
  },
  {
    question: "Where are affordable homes in Las Vegas right now?",
    answer:
      "Value inventory commonly shows up in North Las Vegas, Centennial Hills, Mountain’s Edge, and select Henderson corridors. Listings change daily—use the live RealScout office listings below the hero on every page.",
  },
  {
    question: "How do I schedule with Dr. Jan Duffy?",
    answer:
      "Book a buyer consultation, home showing, or free 15-minute market strategy call on Calendly, or call (702) 500-1942. Office: 8850 W. Sunset, Suite 200, Las Vegas, NV 89148.",
  },
];

export default async function Home() {
  const config = await getPageDomainConfig();

  const pageSchemas = combineSchemas(
    generateWebPageSchema({
      name: "Search for Affordable Homes in Las Vegas — Luxury Realtor Dr. Jan Duffy",
      description: config.description,
      url: "/",
    }),
    generateBreadcrumbSchema([
      { name: "Home", url: "/" },
      { name: "Affordable Homes", url: "/affordable-homes" },
    ]),
    generateFAQSchema(homeFaqs),
  );

  return (
    <>
      <SchemaScript schema={pageSchemas} id="home-schema" />
      <Navbar />
      <main>
        <LuxuryPageHero
          size="full"
          brandEyebrow="Search for Affordable Homes · Dr. Jan Duffy"
          h1={config.heroHeadline}
          subhead={config.heroSubheadline}
          imageKey="heroAffordable"
          showSearch
          realscoutAgentId={config.realscoutAgentId}
          primaryCalendlyUrl={CALENDLY.buyerConsultation}
          primaryCalendlyText="Book Buyer Consultation"
        />

        <OfficeListingsUnderHero />

        <ContentImageSection
          h2="How Dr. Jan Duffy Finds Affordable Homes"
          lead="You get luxury-level buyer advocacy aimed at payment-fit inventory—not a discount process. Dr. Jan reverse-engineers list price from the monthly payment you can sustain, then filters live MLS and off-market options."
          imageKey="houseDetail"
          imageSide="left"
          blocks={[
            {
              h3: "Payment-first MLS search",
              body: "HOA, taxes, insurance, and rate stack into the real number. We start there—then hunt homes that close without stretching you.",
            },
            {
              h3: "White-glove negotiation",
              body: "Offer strategy, inspection leverage, and repair credits get the same rigor as a seven-figure deal.",
            },
            {
              h3: "Showing-ready shortlists",
              body: "Tour only homes that clear your payment band. Book a showing when the shortlist is ready.",
            },
          ]}
          calendlyHeadline="Map your budget to live listings"
          calendlyUrl={CALENDLY.buyerConsultation}
        />

        <ContentImageSection
          h2="Luxury Realtor Service. Affordable Home Focus."
          lead="Berkshire Hathaway HomeServices Nevada Properties backs Dr. Jan Duffy—Top 1% Las Vegas REALTOR®, license S.0197614.LLC—with the resources buyers expect from a luxury brand and the discipline value buyers need."
          imageKey="heroLuxuryService"
          imageSide="right"
          tone="dark"
          blocks={[
            {
              h3: "$127M+ closed volume",
              body: "Results across every Las Vegas price band, including payment-focused purchases.",
            },
            {
              h3: "In real estate since 1983",
              body: "Local pattern recognition for inventory, builders, and offer timing.",
            },
            {
              h3: "One phone. Direct answers.",
              body: "Call (702) 500-1942 — Dr. Jan answers her own phone.",
            },
          ]}
          calendlyHeadline="Book a free 15-minute market strategy call"
          calendlyUrl={CALENDLY.marketStrategy}
        />

        <section className="bg-slate-50 py-16 md:py-20">
          <TopicPhoto compact src={PAGE_IMAGES.mountainsEdge.src} alt={PAGE_IMAGES.mountainsEdge.alt} />
          <div className="container mx-auto px-4">
            <div className="mx-auto mb-10 max-w-3xl text-center">
              <h2 className="mb-3 font-serif text-3xl font-semibold text-slate-900 md:text-4xl">
                Where Affordable Homes Still Show Up
              </h2>
              <p className="text-lg text-slate-600">
                Explore value corridors with square footage, amenities, and
                commute context—not vague lifestyle claims.
              </p>
            </div>
            <div className="mx-auto grid max-w-5xl gap-4 md:grid-cols-3">
              {[
                {
                  href: "/neighborhoods/north-las-vegas",
                  name: "North Las Vegas",
                  note: "Often the strongest entry-price inventory",
                },
                {
                  href: "/neighborhoods/centennial-hills",
                  name: "Centennial Hills",
                  note: "Mountain proximity with mid-range pricing",
                },
                {
                  href: "/neighborhoods/mountains-edge",
                  name: "Mountain's Edge",
                  note: "Southwest master-planned value options",
                },
                {
                  href: "/neighborhoods/henderson",
                  name: "Henderson",
                  note: "Master-planned communities across price bands",
                },
                {
                  href: "/affordable-homes/under-400k",
                  name: "Under $400K",
                  note: "Payment-first shortlist for first-time buyers",
                },
                {
                  href: "/buyers/first-time-buyers",
                  name: "First-Time Buyers",
                  note: "Programs, timelines, and offer strategy",
                },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="border border-slate-200 bg-white p-5 no-underline transition-shadow hover:shadow-md hover:no-underline"
                >
                  <div className="mb-2 flex items-center gap-2 text-[#1e4fd6]">
                    <MapPin className="h-4 w-4" />
                    <span className="font-semibold">{item.name}</span>
                  </div>
                  <p className="text-sm text-slate-600">{item.note}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <ContentImageSection
          h2="Tour Affordable Homes with a Clear Next Step"
          lead="When a listing clears your payment band, schedule a showing. Dr. Jan pulls street-level comps before you walk in so the tour is decision-ready—not a drive-by."
          imageKey="showingKeys"
          imageSide="left"
          blocks={[
            {
              h3: "Showing experience",
              body: "30 minutes at the property with recent sales, condition notes, and offer options.",
            },
            {
              h3: "Buyer consultation",
              body: "30 minutes to lock budget, corridors, and search alerts before you tour.",
            },
          ]}
          calendlyHeadline="Schedule a home showing"
          calendlyUrl={CALENDLY.showing}
        />

        <WhyChooseUs />
        <ReviewsSection />
        <InternalLinkHub />
        <AuthorityLinks />
        <FAQSection
          faqs={homeFaqs}
          title="Affordable Homes FAQ"
          subtitle="Direct answers for buyers searching Las Vegas value inventory with luxury-level representation"
        />

        <CalendlyBookingSection
          url={CALENDLY.buyerConsultation}
          title="Book Your Affordable Homes Buyer Consultation"
          subtitle="30 minutes with Dr. Jan Duffy — payment-fit search plan, live MLS options, and clear next steps."
        />
        <CTASection />
      </main>
      <RouteSeoDiscovery />

      <Footer />
    </>
  );
}
