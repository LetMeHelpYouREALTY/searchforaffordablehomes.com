import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle, Phone } from "lucide-react";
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
import { agentInfo, officeInfo, agentStats } from "@/lib/site-config";
import {
  combineSchemas,
  generateBreadcrumbSchema,
  generateFAQSchema,
  generateWebPageSchema,
} from "@/lib/schema";

export const metadata: Metadata = {
  title: "About Dr. Jan Duffy | Luxury Realtor for Affordable Homes",
  description:
    "Meet Dr. Jan Duffy — luxury realtor hyper-focused on helping buyers search for affordable homes in Las Vegas, Henderson, and Summerlin. Call (702) 500-1942.",
  keywords: [
    "Dr. Jan Duffy",
    "Las Vegas realtor",
    "affordable homes realtor",
    "luxury realtor Las Vegas",
    "Henderson real estate agent",
  ],
};

const faqs = [
  {
    question: "Who is Dr. Jan Duffy?",
    answer:
      "Dr. Jan Duffy is a REALTOR® (license S.0197614.LLC) with Berkshire Hathaway HomeServices Nevada Properties. She provides luxury-level buyer and seller representation with a hyper-focus on searching for affordable homes across Las Vegas, Henderson, and Summerlin.",
  },
  {
    question: "What does luxury realtor service mean for affordable homes?",
    answer:
      "It means payment-first MLS filtering, white-glove negotiation, inspection leverage, and clear communication—the same process used on higher-priced deals, applied to value-focused purchases.",
  },
  {
    question: "How do I contact Dr. Jan Duffy?",
    answer:
      "Call (702) 500-1942, book a Calendly buyer consultation, or visit 8850 W. Sunset, Suite 200, Las Vegas, NV 89148.",
  },
];

const pageSchemas = combineSchemas(
  generateWebPageSchema({
    name: "About Dr. Jan Duffy — Luxury Realtor for Affordable Homes",
    description:
      "About Dr. Jan Duffy and her luxury realtor services for finding affordable homes in Las Vegas.",
    url: "/about",
  }),
  generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "About", url: "/about" },
  ]),
  generateFAQSchema(faqs),
  {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": "https://www.searchforaffordablehomes.com/#person",
    name: "Dr. Jan Duffy",
    jobTitle: "REALTOR®",
    telephone: "+1-702-500-1942",
    email: agentInfo.email,
    url: "https://www.searchforaffordablehomes.com/about",
    image:
      "https://www.searchforaffordablehomes.com/images/agent/dr-jan-duffy-portrait.png",
    worksFor: {
      "@type": "RealEstateAgent",
      name: officeInfo.name,
      address: {
        "@type": "PostalAddress",
        streetAddress: officeInfo.address.street,
        addressLocality: officeInfo.address.city,
        addressRegion: officeInfo.address.state,
        postalCode: officeInfo.address.zip,
      },
    },
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "Real Estate License",
      identifier: agentInfo.license,
    },
    knowsAbout: [
      "Affordable homes Las Vegas",
      "Payment-fit MLS search",
      "Buyer representation",
      "Henderson real estate",
      "Summerlin real estate",
    ],
  },
);

export default function AboutPage() {
  return (
    <>
      <SchemaScript schema={pageSchemas} id="about-schema" />
      <Navbar />
      <main>
        <LuxuryPageHero
          brandEyebrow="Search for Affordable Homes · About"
          h1="Dr. Jan Duffy — Luxury Realtor for Affordable Homes"
          subhead={`In real estate since 1983. ${agentStats.transactionsClosed}+ transactions and ${agentStats.volumeClosed} closed. Hyper-focused on helping buyers search for affordable homes without cutting corners on advocacy.`}
          imageKey="story"
          primaryCalendlyUrl={CALENDLY.buyerConsultation}
          primaryCalendlyText="Book Buyer Consultation"
        />

        <OfficeListingsUnderHero
          title="Homes Dr. Jan Helps Buyers Find Right Now"
          subtitle="Live MLS office listings tuned for affordable, payment-fit searches."
        />

        <ContentImageSection
          h2="Why Buyers Hire Dr. Jan to Search for Affordable Homes"
          lead="Value-focused buyers still deserve white-glove representation. Dr. Jan treats every payment-fit purchase with the same offer discipline, disclosure review, and negotiation rigor used on luxury transactions."
          imageKey="story"
          blocks={[
            {
              h3: "Payment-first shortlists",
              body: "She reverse-engineers list price from the monthly payment you can sustain—then filters RealScout MLS inventory.",
            },
            {
              h3: "Direct access",
              body: "Call (702) 500-1942. She answers her own phone and owns the next step.",
            },
            {
              h3: "Berkshire Hathaway platform",
              body: "Global brand resources with local Las Vegas execution through BHHS Nevada Properties.",
            },
          ]}
          calendlyHeadline="Start with a buyer consultation"
          calendlyUrl={CALENDLY.buyerConsultation}
        />

        <ContentImageSection
          h2="Credentials That Back Every Affordable Home Search"
          lead={`${officeInfo.address.full}. License ${agentInfo.license}. Average client rating ${agentStats.averageRating}/5 across ${agentStats.reviewCount}+ reviews.`}
          imageKey="mission"
          imageSide="right"
          tone="dark"
          blocks={[
            {
              h3: "License & brokerage",
              body: `${agentInfo.license} · ${agentInfo.brokerage}`,
            },
            {
              h3: "Markets served",
              body: "Las Vegas, Henderson, Summerlin, North Las Vegas, and surrounding Clark County corridors.",
            },
            {
              h3: "Service mix",
              body: "Affordable home search, first-time buyers, relocators, new construction buyer advocacy, and select luxury assignments.",
            },
          ]}
          calendlyHeadline="Prefer a quick market read first?"
          calendlyUrl={CALENDLY.marketStrategy}
        />

        <section className="bg-white py-16">
          <div className="container mx-auto max-w-4xl px-4">
            <h2 className="mb-6 font-serif text-3xl font-semibold text-slate-900">
              About Dr. Jan — FAQ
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
            <ul className="mt-8 space-y-2 text-slate-700">
              {[
                { href: "/affordable-homes", label: "Affordable homes pillar" },
                { href: "/services", label: "Realtor services" },
                { href: "/buyers", label: "Buyer representation" },
                { href: "/contact", label: "Contact & office map" },
              ].map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="inline-flex items-center text-[#1e4fd6]"
                  >
                    <CheckCircle className="mr-2 h-4 w-4" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <SectionExtras
              headline="Talk affordable homes with Dr. Jan"
              url={CALENDLY.buyerConsultation}
            />
            <div className="mt-10 bg-[#1e4fd6] p-8 text-center text-white">
              <h2 className="mb-3 font-serif text-2xl font-semibold">
                Ready When You Are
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
          title="Book a Buyer Consultation with Dr. Jan"
          subtitle="30 minutes to map your payment comfort to live Las Vegas affordable homes."
        />
      </main>
      <RouteSeoDiscovery />

      <Footer />
    </>
  );
}
