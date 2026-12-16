import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import RouteSeoDiscovery from "@/components/seo/RouteSeoDiscovery";
import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import LuxuryPageHero from "@/components/sections/LuxuryPageHero";
import ContentImageSection from "@/components/sections/ContentImageSection";
import OfficeListingsUnderHero from "@/components/realscout/OfficeListingsUnderHero";
import CalendlyBookingSection from "@/components/calendly/CalendlyBookingSection";
import CalendlyButton from "@/components/calendly/CalendlyButton";
import SchemaScript from "@/components/SchemaScript";
import { LeadCaptureForm } from "@/components/forms/LeadCaptureForm";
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
  title: "Contact Dr. Jan Duffy | Affordable Homes Las Vegas",
  description:
    "Contact luxury realtor Dr. Jan Duffy to search for affordable homes in Las Vegas. Call (702) 500-1942 or book Calendly. 8850 W. Sunset, Suite 200.",
};

const faqs = [
  {
    question: "What is the best way to reach Dr. Jan Duffy?",
    answer:
      "Call or text (702) 500-1942, book a Calendly slot, or use the contact form on this page. Office: 8850 W. Sunset, Suite 200, Las Vegas, NV 89148.",
  },
  {
    question: "Which Calendly meeting should I book?",
    answer:
      "Book a 30-minute buyer consultation to plan an affordable homes search, a home showing to tour listings, or a free 15-minute market strategy call for a quick read. In-person appointments are available at BHHS offices.",
  },
  {
    question: "What are office hours?",
    answer:
      "Consultations are by appointment seven days a week. Call (702) 500-1942 for same-day availability when possible.",
  },
];

const pageSchemas = combineSchemas(
  generateWebPageSchema({
    name: "Contact Dr. Jan Duffy — Affordable Homes Las Vegas",
    description:
      "Contact Dr. Jan Duffy to search for affordable homes with luxury realtor service.",
    url: "/contact",
  }),
  generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Contact", url: "/contact" },
  ]),
  generateFAQSchema(faqs),
);

export default function ContactPage() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(officeInfo.address.full)}&output=embed`;

  return (
    <>
      <SchemaScript schema={pageSchemas} id="contact-schema" />
      <Navbar />
      <main>
        <LuxuryPageHero
          brandEyebrow="Search for Affordable Homes · Contact"
          h1="Contact Dr. Jan Duffy to Find Your Affordable Home"
          subhead="Luxury realtor service for payment-fit MLS search across Las Vegas, Henderson, and Summerlin. Call, book Calendly, or visit the office."
          imageKey="heroNeighborhood"
          primaryCalendlyUrl={CALENDLY.appointment}
          primaryCalendlyText="Book In-Person Meeting"
        />

        <OfficeListingsUnderHero
          title="Browse Affordable Homes While You Reach Out"
          subtitle="Live office listings — schedule a showing when something fits."
        />

        <section className="bg-white py-16">
          <div className="container mx-auto grid max-w-6xl gap-10 px-4 lg:grid-cols-2">
            <div>
              <h2 className="mb-4 font-serif text-3xl font-semibold text-slate-900">
                Office NAP — Matches Google Business Profile
              </h2>
              <p className="mb-6 text-lg text-slate-600">
                {agentInfo.name}, {agentInfo.title} · License{" "}
                {agentInfo.license}
              </p>
              <ul className="space-y-4 text-slate-700">
                <li className="flex gap-3">
                  <MapPin className="mt-1 h-5 w-5 text-[#1e4fd6]" />
                  <span>{officeInfo.address.full}</span>
                </li>
                <li className="flex gap-3">
                  <Phone className="mt-1 h-5 w-5 text-[#1e4fd6]" />
                  <a href={agentInfo.phoneTel}>{agentInfo.phone}</a>
                </li>
                <li className="flex gap-3">
                  <Mail className="mt-1 h-5 w-5 text-[#1e4fd6]" />
                  <a href={`mailto:${agentInfo.email}`}>{agentInfo.email}</a>
                </li>
                <li className="flex gap-3">
                  <Clock className="mt-1 h-5 w-5 text-[#1e4fd6]" />
                  <span>By appointment · 7 days a week</span>
                </li>
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={agentInfo.phoneTel}
                  className="inline-flex items-center rounded-md bg-[#1e4fd6] px-5 py-3 font-semibold text-white no-underline hover:no-underline"
                >
                  Call Now
                </a>
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(officeInfo.address.full)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-md border border-slate-300 px-5 py-3 font-semibold text-slate-900 no-underline hover:no-underline"
                >
                  Directions
                </a>
                <CalendlyButton
                  url={CALENDLY.buyerConsultation}
                  text="Buyer Consultation"
                />
                <CalendlyButton
                  url={CALENDLY.showing}
                  text="Schedule Showing"
                  className="inline-flex items-center justify-center rounded-md border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-900 no-underline hover:bg-slate-50 hover:no-underline"
                />
              </div>

              <div className="mt-8 aspect-video overflow-hidden border border-slate-200">
                <iframe
                  title="Google Map — Berkshire Hathaway HomeServices Nevada Properties"
                  src={mapSrc}
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            <div>
              <h2 className="mb-4 font-serif text-3xl font-semibold text-slate-900">
                Send a Message
              </h2>
              <p className="mb-6 text-slate-600">
                Tell Dr. Jan your payment comfort zone and target corridors. She
                replies with next steps for your affordable homes search.
              </p>
              <LeadCaptureForm />
            </div>
          </div>
        </section>

        <ContentImageSection
          h2="Three Ways to Book with Calendly"
          lead="Maximize the scheduling tools that match how you want to work with a luxury realtor on an affordable home search."
          imageKey="services"
          blocks={[
            {
              h3: "Buyer consultation (30 min)",
              body: "Payment-fit plan, corridor matching, and MLS alert setup.",
            },
            {
              h3: "Home showing",
              body: "Tour shortlisted affordable homes with comps prepared in advance.",
            },
            {
              h3: "Market strategy call (15 min)",
              body: "Fast micro-market read — floating badge site-wide for quick booking.",
            },
          ]}
          calendlyHeadline="Or meet in person at a BHHS office"
          calendlyUrl={CALENDLY.appointment}
        />

        <section className="bg-slate-50 py-16">
          <div className="container mx-auto max-w-4xl px-4">
            <h2 className="mb-6 font-serif text-3xl font-semibold text-slate-900">
              Contact FAQ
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
          </div>
        </section>

        <AuthorityLinks />
        <CalendlyBookingSection
          url={CALENDLY.appointment}
          title="Meet Dr. Jan In Person"
          subtitle="Book an in-person consultation at a BHHS Nevada Properties office near you."
        />
      </main>
      <RouteSeoDiscovery />

      <Footer />
    </>
  );
}
