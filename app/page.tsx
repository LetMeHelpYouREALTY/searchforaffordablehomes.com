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
  title: {
    absolute: "Affordable Homes in Las Vegas | Dr. Jan Duffy",
  },
  description:
    "Affordable homes in Las Vegas, Henderson, and Summerlin. Homes for sale, first-time home buyer help, and homes under $400,000. Call (702) 500-1942.",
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
    question: "Where can I find affordable homes in Las Vegas?",
    answer:
      "Affordable homes in Las Vegas show up in North Las Vegas, Centennial Hills, Mountain's Edge, and parts of Henderson. Dr. Jan Duffy compares the price, the size, and the HOA fees before you tour.",
  },
  {
    question: "Do I need a Las Vegas realtor to buy a home?",
    answer:
      "A Las Vegas realtor writes the offer, checks the inspection, and compares recent sales nearby. Dr. Jan Duffy does that for affordable homes and for higher-priced homes.",
  },
  {
    question: "Can I search for affordable homes without a huge down payment?",
    answer:
      "Yes. FHA, VA, and some conventional programs start with low down payments. Dr. Jan connects buyers with trusted local lenders and matches inventory to the payment you can sustain.",
  },
  {
    question: "Where are affordable homes in Las Vegas right now?",
    answer:
      "Affordable homes for sale commonly show up in North Las Vegas, Centennial Hills, Mountain’s Edge, and parts of Henderson. Listings change daily. Use the live listings below the hero on every page.",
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
      name: "Affordable Homes by Dr. Jan Duffy",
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
          brandEyebrow="Affordable Homes by Dr. Jan Duffy"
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
          h2="Affordable Homes for Sale in Las Vegas"
          lead="Dr. Jan Duffy starts with the monthly payment you can afford, then shows homes for sale in Las Vegas, Henderson, and Summerlin that fit that number."
          imageKey="houseDetail"
          imageSide="left"
          blocks={[
            {
              h3: "Homes that fit your monthly payment",
              body: "The price, HOA fees, taxes, and insurance all go into one monthly number before you tour.",
            },
            {
              h3: "Help writing the offer",
              body: "Dr. Jan compares recent sales nearby and uses the inspection to ask for repairs or a lower price.",
            },
            {
              h3: "Homes to tour this week",
              body: "You only visit homes for sale that fit the payment. Book a showing when the list is ready.",
            },
          ]}
          calendlyHeadline="Map your budget to live listings"
          calendlyUrl={CALENDLY.buyerConsultation}
        />

        <ContentImageSection
          h2="Las Vegas Realtor for Affordable Homes"
          lead="Dr. Jan Duffy is a Las Vegas realtor who helps buyers find affordable homes, including first-time home buyers and buyers searching under $400,000."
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
                Affordable Homes in Henderson and Summerlin
              </h2>
              <p className="text-lg text-slate-600">
                Compare homes for sale by price, size, and drive time in
                Henderson, Summerlin, North Las Vegas, and Mountain&apos;s Edge.
              </p>
            </div>
            <div className="mx-auto grid max-w-5xl gap-4 md:grid-cols-3">
              {[
                {
                  href: "/neighborhoods/north-las-vegas",
                  name: "North Las Vegas Homes for Sale",
                  note: "Affordable homes in North Las Vegas",
                },
                {
                  href: "/neighborhoods/centennial-hills",
                  name: "Centennial Hills Homes for Sale",
                  note: "Northwest Las Vegas homes for sale",
                },
                {
                  href: "/neighborhoods/mountains-edge",
                  name: "Mountain's Edge Homes for Sale",
                  note: "Affordable homes in southwest Las Vegas",
                },
                {
                  href: "/neighborhoods/henderson",
                  name: "Affordable Homes in Henderson",
                  note: "Henderson homes for sale",
                },
                {
                  href: "/neighborhoods/summerlin",
                  name: "Affordable Homes in Summerlin",
                  note: "Summerlin homes for sale",
                },
                {
                  href: "/affordable-homes/under-400k",
                  name: "Homes Under $400,000",
                  note: "Las Vegas homes for sale under $400,000",
                },
                {
                  href: "/buyers/first-time-buyers",
                  name: "First-Time Home Buyer",
                  note: "First-time home buyer help in Las Vegas",
                },
                {
                  href: "/neighborhoods/rhodes-ranch",
                  name: "Rhodes Ranch Homes for Sale",
                  note: "Homes for sale in southwest Las Vegas",
                },
                {
                  href: "/neighborhoods/spring-valley",
                  name: "Spring Valley Homes for Sale",
                  note: "Central Las Vegas homes for sale",
                },
                {
                  href: "/neighborhoods/enterprise",
                  name: "Enterprise Homes for Sale",
                  note: "Southwest Las Vegas homes for sale",
                },
                {
                  href: "/affordable-homes/condos",
                  name: "Condos for Sale in Las Vegas",
                  note: "Affordable condos in Las Vegas",
                },
                {
                  href: "/affordable-homes/townhomes",
                  name: "Townhomes for Sale in Las Vegas",
                  note: "Townhomes for sale in Las Vegas",
                },
                {
                  href: "/buyers/down-payment-assistance",
                  name: "Down Payment Assistance",
                  note: "Nevada down payment help for home buyers",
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
          h2="Schedule a Showing for Homes for Sale"
          lead="When a Las Vegas home for sale fits your payment, schedule a showing. Dr. Jan brings recent nearby sales so you can decide at the house."
          imageKey="showingKeys"
          imageSide="left"
          blocks={[
            {
              h3: "Showing experience",
              body: "30 minutes at the property with recent sales, condition notes, and offer options.",
            },
            {
              h3: "Buyer consultation",
              body: "30 minutes to lock your budget, the areas you want, and search alerts before you tour.",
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
          subtitle="Direct answers for buyers searching Las Vegas value inventory with representation"
        />

        <CalendlyBookingSection
          url={CALENDLY.buyerConsultation}
          title="Book Your Affordable Homes Buyer Consultation"
          subtitle="Book 30 minutes to look at affordable homes for sale in Las Vegas."
        />
        <CTASection />
      </main>
      <RouteSeoDiscovery />

      <Footer />
    </>
  );
}
