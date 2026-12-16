import type { Metadata } from "next";
import Link from "next/link";
import {
  Home,
  TrendingUp,
  Star,
  Building,
  DollarSign,
  Plane,
  Calculator,
  Phone,
} from "lucide-react";
import RouteSeoDiscovery from "@/components/seo/RouteSeoDiscovery";
import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import LuxuryPageHero from "@/components/sections/LuxuryPageHero";
import ContentImageSection from "@/components/sections/ContentImageSection";
import OfficeListingsUnderHero from "@/components/realscout/OfficeListingsUnderHero";
import CalendlyBookingSection from "@/components/calendly/CalendlyBookingSection";
import SchemaScript from "@/components/SchemaScript";
import SectionExtras from "@/components/brand/SectionExtras";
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
  title: "Realtor Services | Affordable Homes Search Las Vegas",
  description:
    "Luxury realtor services from Dr. Jan Duffy focused on searching for affordable homes — buying, selling, relocation, and new construction. Call (702) 500-1942.",
};

const faqs = [
  {
    question: "What realtor services help me find an affordable home?",
    answer:
      "Dr. Jan Duffy provides payment-first MLS search, buyer representation, showing coordination, offer negotiation, and closing support—luxury-level process aimed at affordable inventory.",
  },
  {
    question: "Is buyer representation free?",
    answer:
      "Buyer representation is typically compensated by the seller’s side of the transaction. Dr. Jan explains all costs before you sign anything.",
  },
  {
    question: "Can Dr. Jan help if I am selling to buy an affordable home?",
    answer:
      "Yes. She coordinates listing strategy and purchase timing so your next payment-fit home lines up with your sale.",
  },
];

const coreServices = [
  {
    icon: Home,
    title: "Affordable Homes Buyer Representation",
    href: "/buyers",
    text: "Payment-fit MLS search, shortlists, showings, and negotiation for Las Vegas value inventory.",
  },
  {
    icon: TrendingUp,
    title: "Home Selling",
    href: "/sellers",
    text: "Pricing, marketing, and negotiation when you need equity for your next affordable purchase.",
  },
  {
    icon: Star,
    title: "Luxury Advocacy on Every Deal",
    href: "/luxury-homes",
    text: "White-glove process whether the list price is value-focused or seven figures.",
  },
  {
    icon: Building,
    title: "New Construction Buyer Advocacy",
    href: "/new-construction",
    text: "Independent representation for builder contracts, upgrades, and incentives.",
  },
  {
    icon: DollarSign,
    title: "Investment Property Consulting",
    href: "/investment-properties",
    text: "Entry-price rentals and portfolio buys with yield and corridor analysis.",
  },
  {
    icon: Plane,
    title: "Relocation to Las Vegas",
    href: "/relocation",
    text: "Remote search and tour planning for buyers moving into affordable Nevada inventory.",
  },
  {
    icon: Calculator,
    title: "Home Valuation",
    href: "/home-valuation",
    text: "MLS-backed valuation when you are selling to fund your next home.",
  },
];

const pageSchemas = combineSchemas(
  generateWebPageSchema({
    name: "Realtor Services — Affordable Homes Search Las Vegas",
    description:
      "Dr. Jan Duffy realtor services focused on finding affordable homes with luxury-level representation.",
    url: "/services",
  }),
  generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Services", url: "/services" },
  ]),
  generateServiceSchema({
    name: "Affordable Homes Realtor Services Las Vegas",
    description:
      "Luxury realtor services for searching and purchasing affordable homes in Las Vegas.",
    url: "/services",
  }),
  generateFAQSchema(faqs),
);

export default function ServicesPage() {
  return (
    <>
      <SchemaScript schema={pageSchemas} id="services-schema" />
      <Navbar />
      <main>
        <LuxuryPageHero
          brandEyebrow="Search for Affordable Homes · Services"
          h1="Realtor Services Built to Find Affordable Homes"
          subhead="Dr. Jan Duffy delivers luxury realtor service with a hyper-focus on payment-fit MLS search, negotiation, and closing support across Las Vegas, Henderson, and Summerlin."
          imageKey="services"
          primaryCalendlyUrl={CALENDLY.buyerConsultation}
          primaryCalendlyText="Book Buyer Consultation"
        />

        <OfficeListingsUnderHero />

        <section className="bg-white py-16">
          <div className="container mx-auto px-4">
            <div className="mx-auto mb-10 max-w-3xl text-center">
              <h2 className="mb-3 font-serif text-3xl font-semibold text-slate-900">
                How Dr. Jan Duffy Works for Affordable-Home Buyers
              </h2>
              <p className="text-lg text-slate-600">
                Every service below supports the same outcome: find an
                affordable home with advocacy that protects your equity.
              </p>
            </div>
            <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2 lg:grid-cols-3">
              {coreServices.map(({ icon: Icon, title, href, text }) => (
                <Link
                  key={href}
                  href={href}
                  className="border border-slate-200 p-6 no-underline transition-shadow hover:shadow-md hover:no-underline"
                >
                  <Icon className="mb-3 h-6 w-6 text-[#1e4fd6]" />
                  <h3 className="mb-2 text-lg font-semibold text-slate-900">
                    {title}
                  </h3>
                  <p className="text-sm text-slate-600">{text}</p>
                </Link>
              ))}
            </div>
            <div className="mx-auto max-w-6xl">
              <SectionExtras
                headline="Match services to your payment band"
                url={CALENDLY.buyerConsultation}
              />
            </div>
          </div>
        </section>

        <ContentImageSection
          h2="The Affordable Homes Search Service Stack"
          lead="Luxury process. Affordable inventory. Clear next steps from first call to keys."
          imageKey="houseDetail"
          blocks={[
            {
              h3: "Discover",
              body: "Budget clarity, corridor matching, and RealScout alerts under your payment ceiling.",
            },
            {
              h3: "Tour",
              body: "Showings with street-level comps so you decide with data, not guesswork.",
            },
            {
              h3: "Close",
              body: "Offer strategy, inspection leverage, and coordination through escrow.",
            },
          ]}
          calendlyHeadline="Schedule a showing when your shortlist is ready"
          calendlyUrl={CALENDLY.showing}
        />

        <ContentImageSection
          h2="Book the Right Conversation"
          lead={`${agentInfo.name} · ${officeInfo.address.full} · ${agentInfo.phone}`}
          imageKey="services"
          imageSide="right"
          tone="dark"
          blocks={[
            {
              h3: "Buyer consultation",
              body: "30 minutes to lock payment fit and search plan.",
            },
            {
              h3: "Market strategy call",
              body: "15 minutes for a sharp micro-market read.",
            },
            {
              h3: "Listing consultation",
              body: "If you are selling to buy, start with valuation and timing.",
            },
          ]}
          calendlyHeadline="Free 15-minute market strategy call"
          calendlyUrl={CALENDLY.marketStrategy}
        />

        <section className="bg-slate-50 py-16">
          <div className="container mx-auto max-w-4xl px-4">
            <h2 className="mb-6 font-serif text-3xl font-semibold text-slate-900">
              Services FAQ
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
                Start Your Affordable Homes Search
              </h2>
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
          title="Book Your Buyer Consultation"
          subtitle="Luxury realtor service aimed at finding your affordable Las Vegas home."
        />
      </main>
      <RouteSeoDiscovery />

      <Footer />
    </>
  );
}
