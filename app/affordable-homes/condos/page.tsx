import type { Metadata } from "next";
import SchemaScript from "@/components/SchemaScript";
import GuidePage from "@/components/seo/GuidePage";
import {
  combineSchemas,
  generateBreadcrumbSchema,
  generateFAQSchema,
  generateServiceSchema,
  generateWebPageSchema,
} from "@/lib/schema";

export const metadata: Metadata = {
  title: "Las Vegas Condos | Affordable Homes",
  description:
    "Affordable Homes search for Las Vegas condos. Compare price, square footage, and HOA dues with Dr. Jan Duffy. Call (702) 500-1942.",
  keywords: [
    "Affordable Homes",
    "Las Vegas condos",
    "condos for sale Las Vegas",
    "HOA dues Las Vegas",
  ],
};

const faqs = [
  {
    question: "Are Las Vegas condos part of an Affordable Homes search?",
    answer:
      "Yes. Buyers compare condos, townhomes, and single-family homes by price, square footage, and HOA dues. A condo can fit the payment when the HOA is included in the model.",
  },
  {
    question: "What HOA costs matter on a condo?",
    answer:
      "The monthly dues, what they cover, and any special assessment in the resale package. Dr. Jan reads those before you write an offer. She does not guess the dues from the listing photo.",
  },
  {
    question: "Where do condo photos on this page come from?",
    answer:
      "The office listings widget shows current for-sale photos. Dr. Jan filters to condos that match your payment. Call (702) 500-1942.",
  },
  {
    question: "Can a condo use Nevada down payment assistance?",
    answer:
      "Some programs allow condos and some do not. A participating lender confirms eligibility. Dr. Jan does not quote program dollar amounts on this page.",
  },
];

const pageSchemas = combineSchemas(
  generateWebPageSchema({
    name: "Las Vegas condos for Affordable Homes buyers",
    description:
      "Compare Las Vegas condos by price, square footage, and HOA dues with Dr. Jan Duffy.",
    url: "/affordable-homes/condos",
  }),
  generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Affordable Homes", url: "/affordable-homes" },
    { name: "Condos", url: "/affordable-homes/condos" },
  ]),
  generateServiceSchema({
    name: "Las Vegas condo search",
    description:
      "Buyer representation for Affordable Homes condo searches in Las Vegas and Henderson.",
    url: "/affordable-homes/condos",
    areaServed: ["Las Vegas", "Henderson", "Spring Valley", "Enterprise"],
  }),
  generateFAQSchema(faqs),
);

export default function CondosPage() {
  return (
    <>
      <SchemaScript schema={pageSchemas} id="condos-schema" />
      <GuidePage
        eyebrow="Affordable Homes · Condos"
        h1="Las Vegas Condos for Sale"
        subhead="A condo search is a payment search. Dr. Jan Duffy puts the list price, square footage, and HOA dues in one number before you tour."
        imageKey="condoBalcony"
        listingsTitle="Office listings to sort for condos"
        listingsSubtitle="Live photos of homes for sale. Dr. Jan keeps the condos that fit the payment band."
        sections={[
          {
            h2: "What to check before you tour a condo",
            lead: "Affordable Homes buyers lose time on condos that look inexpensive until the HOA is added. The first pass is price, interior square footage, and the monthly dues in the resale documents.",
            imageKey: "showingKeys",
            blocks: [
              {
                h3: "HOA package",
                body: "Dues, reserves, and rental rules live in the association documents. Those get read before the offer, not after the inspection.",
              },
              {
                h3: "Square footage",
                body: "Balcony and garage space are not the same as indoor square footage. The comparison uses the interior number.",
              },
              {
                h3: "Building versus house",
                body: "If the condo payment matches a townhome or a small single-family home, Dr. Jan shows both so you choose with the same math.",
              },
            ],
          },
        ]}
        faqs={faqs}
        links={[
          { href: "/affordable-homes/townhomes", label: "Las Vegas townhomes" },
          { href: "/affordable-homes/under-400k", label: "Homes under $400K" },
          { href: "/buyers/down-payment-assistance", label: "Down payment assistance" },
          { href: "/neighborhoods/spring-valley", label: "Spring Valley Affordable Homes" },
        ]}
      />
    </>
  );
}
