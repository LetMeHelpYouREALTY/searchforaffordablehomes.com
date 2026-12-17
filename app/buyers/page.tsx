import type { Metadata } from "next";
import Link from "next/link";
import {
  Phone,
  Search,
  FileText,
  Home,
  Key,
  CheckCircle,
  DollarSign,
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
  title: "Buy Affordable Homes Las Vegas | Luxury Buyer Agent",
  description:
    "Buy an affordable home in Las Vegas with luxury buyer agent Dr. Jan Duffy. Free buyer representation, payment-fit MLS search. Call (702) 500-1942.",
};

const faqs = [
  {
    question: "How does Dr. Jan Duffy help buyers find affordable homes?",
    answer:
      "She defines payment comfort first, filters live MLS and off-market options, sets RealScout alerts, coordinates showings, and negotiates offers with luxury-level diligence.",
  },
  {
    question: "Does a buyer’s agent cost me money?",
    answer:
      "Buyer representation is typically paid from the seller’s side of the commission. Dr. Jan explains compensation before you sign a buyer agreement.",
  },
  {
    question: "What should I do before touring affordable homes?",
    answer:
      "Get a lender pre-approval, book a buyer consultation, and lock your monthly payment target so tours stay inside homes you can actually close.",
  },
];

const buyingSteps = [
  {
    icon: DollarSign,
    h3: "Get payment-clear pre-approval",
    body: "Know the monthly number you can sustain before you fall for a list price.",
  },
  {
    icon: Search,
    h3: "Search affordable MLS inventory",
    body: "Dr. Jan tunes RealScout filters to your band across Las Vegas and Henderson.",
  },
  {
    icon: FileText,
    h3: "Tour with comps in hand",
    body: "Showings include recent sales context so you decide with data.",
  },
  {
    icon: Home,
    h3: "Offer & due diligence",
    body: "Negotiation, inspections, and repair credits protect your equity.",
  },
  {
    icon: Key,
    h3: "Close with clarity",
    body: "Coordination through escrow until keys are in your hand.",
  },
];

const pageSchemas = combineSchemas(
  generateWebPageSchema({
    name: "Buy Affordable Homes Las Vegas — Luxury Buyer Agent",
    description:
      "Buyer representation from Dr. Jan Duffy focused on affordable homes with luxury-level advocacy.",
    url: "/buyers",
  }),
  generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Buyers", url: "/buyers" },
  ]),
  generateServiceSchema({
    name: "Affordable Homes Buyer Representation Las Vegas",
    description:
      "Luxury buyer agent services for searching and purchasing affordable homes.",
    url: "/buyers",
  }),
  generateFAQSchema(faqs),
);

export default function BuyersPage() {
  return (
    <>
      <SchemaScript schema={pageSchemas} id="buyers-schema" />
      <Navbar />
      <main>
        <LuxuryPageHero
          brandEyebrow="Affordable Homes · Buyers"
          h1="Buy a Home in Las Vegas"
          subhead="Dr. Jan Duffy helps you buy affordable homes in Las Vegas, Henderson, and Summerlin. In most sales, the seller pays her fee. Call (702) 500-1942."
          imageKey="heroAffordable"
          primaryCalendlyUrl={CALENDLY.buyerConsultation}
          primaryCalendlyText="Book Buyer Consultation"
        />

        <OfficeListingsUnderHero
          title="Affordable Homes Ready to Tour"
          subtitle="Live office listings — book a showing when a home clears your payment band."
        />

        <ContentImageSection
          h2="Why Use a Las Vegas Realtor to Buy a Home"
          lead="Builders and listing agents work for someone else. Your agent works for your payment comfort, contingencies, and long-term equity."
          imageKey="townhome"
          blocks={[
            {
              h3: "Las Vegas homes for sale",
              body: "See what fits before the weekend open-house crowd does.",
            },
            {
              h3: "Help with the offer",
              body: "Price, credits, and timelines structured for your risk tolerance.",
            },
            {
              h3: "Lender & vendor network",
              body: "Trusted local introductions without pressure tactics.",
            },
          ]}
          calendlyHeadline="Book your buyer consultation"
          calendlyUrl={CALENDLY.buyerConsultation}
        />

        <section className="bg-slate-50 py-16">
          <div className="container mx-auto px-4">
            <div className="mx-auto mb-10 max-w-3xl text-center">
              <h2 className="mb-3 font-serif text-3xl font-semibold text-slate-900">
                The Affordable Homes Buying Path
              </h2>
              <p className="text-lg text-slate-600">
                Five steps from payment clarity to keys with Dr. Jan Duffy.
              </p>
            </div>
            <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2 lg:grid-cols-3">
              {buyingSteps.map(({ icon: Icon, h3, body }) => (
                <div key={h3} className="border border-slate-200 bg-white p-6">
                  <Icon className="mb-3 h-6 w-6 text-[#1e4fd6]" />
                  <h3 className="mb-2 text-lg font-semibold text-slate-900">
                    {h3}
                  </h3>
                  <p className="text-sm text-slate-600">{body}</p>
                </div>
              ))}
            </div>
            <div className="mx-auto max-w-5xl">
              <SectionExtras
                headline="Ready to tour? Schedule a showing"
                url={CALENDLY.showing}
                buttonText="Schedule a Showing"
              />
            </div>
          </div>
        </section>

        <ContentImageSection
          h2="Buyer Paths That Lead to Affordable Homes"
          lead="Choose the guide that matches your situation, then return to live MLS listings under every hero."
          imageKey="services"
          imageSide="right"
          tone="dark"
          calendlyHeadline="Free 15-minute market strategy call"
          calendlyUrl={CALENDLY.marketStrategy}
        >
          <ul className="mb-4 space-y-3">
            {[
              {
                href: "/buyers/first-time-buyers",
                label: "First-time buyers playbook",
              },
              {
                href: "/affordable-homes/under-400k",
                label: "Homes under $400K",
              },
              {
                href: "/buyers/california-relocator",
                label: "California relocators",
              },
              {
                href: "/affordable-homes",
                label: "Affordable homes pillar guide",
              },
              {
                href: "/buyers/down-payment-assistance",
                label: "Nevada down payment assistance",
              },
              {
                href: "/affordable-homes/condos",
                label: "Las Vegas condos",
              },
              {
                href: "/neighborhoods/enterprise",
                label: "Enterprise Affordable Homes",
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
          <div className="container mx-auto max-w-4xl px-4">
            <h2 className="mb-6 font-serif text-3xl font-semibold text-slate-900">
              Buyer FAQ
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
                Talk to Your Buyer’s Agent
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
