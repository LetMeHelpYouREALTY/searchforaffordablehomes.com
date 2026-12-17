import Link from "next/link";
import { CheckCircle, Phone } from "lucide-react";
import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import LuxuryPageHero from "@/components/sections/LuxuryPageHero";
import ContentImageSection from "@/components/sections/ContentImageSection";
import OfficeListingsUnderHero from "@/components/realscout/OfficeListingsUnderHero";
import CalendlyBookingSection from "@/components/calendly/CalendlyBookingSection";
import RouteSeoDiscovery from "@/components/seo/RouteSeoDiscovery";
import { CALENDLY } from "@/lib/calendly";
import { agentInfo, officeInfo } from "@/lib/site-config";
import type { PageImageKey } from "@/lib/page-images";

export type GuideFaq = { question: string; answer: string };

export type GuideSection = {
  h2: string;
  lead: string;
  imageKey: PageImageKey;
  imageSide?: "left" | "right";
  tone?: "light" | "dark";
  blocks: Array<{ h3: string; body: string }>;
};

type GuidePageProps = {
  eyebrow: string;
  h1: string;
  subhead: string;
  imageKey: PageImageKey;
  listingsTitle: string;
  listingsSubtitle: string;
  priceMin?: string;
  priceMax?: string;
  sections: GuideSection[];
  faqs: GuideFaq[];
  links: Array<{ href: string; label: string }>;
};

/**
 * Answer-first local guide: H1, office listing photos, direct answers, and FAQs.
 */
export default function GuidePage({
  eyebrow,
  h1,
  subhead,
  imageKey,
  listingsTitle,
  listingsSubtitle,
  priceMin,
  priceMax,
  sections,
  faqs,
  links,
}: GuidePageProps) {
  return (
    <>
      <Navbar />
      <main>
        <LuxuryPageHero
          brandEyebrow={eyebrow}
          h1={h1}
          subhead={subhead}
          imageKey={imageKey}
          primaryCalendlyUrl={CALENDLY.buyerConsultation}
          primaryCalendlyText="Book Buyer Consultation"
        />
        <OfficeListingsUnderHero
          title={listingsTitle}
          subtitle={listingsSubtitle}
          priceMin={priceMin}
          priceMax={priceMax}
        />
        {sections.map((section) => (
          <ContentImageSection
            key={section.h2}
            h2={section.h2}
            lead={section.lead}
            imageKey={section.imageKey}
            imageSide={section.imageSide}
            tone={section.tone}
            blocks={section.blocks}
          />
        ))}
        <section className="bg-slate-50 py-16">
          <div className="container mx-auto max-w-3xl px-4">
            <h2 className="mb-8 font-serif text-3xl font-semibold text-slate-900">
              Questions About Affordable Homes in Las Vegas
            </h2>
            <dl className="space-y-6">
              {faqs.map((faq) => (
                <div key={faq.question}>
                  <dt className="text-lg font-semibold text-slate-900">
                    {faq.question}
                  </dt>
                  <dd className="mt-2 text-slate-700">{faq.answer}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-8 text-sm text-slate-600">
              {agentInfo.name}, REALTOR® · {officeInfo.address.full} ·{" "}
              <a href={agentInfo.phoneTel} className="font-medium text-[#1e4fd6]">
                {agentInfo.phone}
              </a>
              . Open 8:00 AM–8:00 PM daily.
            </p>
          </div>
        </section>
        <section className="bg-white py-16">
          <div className="container mx-auto max-w-3xl px-4">
            <h2 className="mb-6 font-serif text-3xl font-semibold text-slate-900">
              More Las Vegas Homes for Sale
            </h2>
            <ul className="space-y-3">
              {links.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center text-[#1e4fd6] no-underline hover:underline"
                  >
                    <CheckCircle className="mr-2 h-4 w-4" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <a
              href={agentInfo.phoneTel}
              className="mt-8 inline-flex items-center rounded-md bg-[#1e4fd6] px-5 py-3 font-semibold text-white no-underline"
            >
              <Phone className="mr-2 h-5 w-5" />
              Call {agentInfo.phone}
            </a>
          </div>
        </section>
        <CalendlyBookingSection
          url={CALENDLY.buyerConsultation}
          title="Book an Affordable Homes consultation"
          subtitle="Bring your payment target. Dr. Jan builds the shortlist from live MLS before you tour."
        />
        <RouteSeoDiscovery />
      </main>
      <Footer />
    </>
  );
}
