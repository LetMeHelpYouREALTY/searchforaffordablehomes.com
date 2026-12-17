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
  title: "Las Vegas Townhomes | Affordable Homes",
  description:
    "Affordable Homes search for Las Vegas townhomes. Compare price, square footage, and HOA dues with Dr. Jan Duffy. Call (702) 500-1942.",
  keywords: [
    "Affordable Homes",
    "Las Vegas townhomes",
    "townhomes for sale Las Vegas",
    "Henderson townhomes",
  ],
};

const faqs = [
  {
    question: "Why do Affordable Homes buyers look at townhomes?",
    answer:
      "Townhomes often sit between a condo and a detached house on price and on HOA dues. Dr. Jan compares all three with the same monthly-payment model.",
  },
  {
    question: "What is different about a townhome HOA?",
    answer:
      "Dues may cover exterior maintenance and shared amenities, and they still count in the payment. The amount comes from the association documents, not from a guess.",
  },
  {
    question: "Where are townhome photos on this page from?",
    answer:
      "The office widget shows current for-sale photos. Dr. Jan filters to townhomes in your price and size range. Call (702) 500-1942.",
  },
  {
    question: "Can I tour townhomes in more than one community in a day?",
    answer:
      "Yes, after the payment band is set. She will not book a route that mixes homes you cannot afford.",
  },
];

const pageSchemas = combineSchemas(
  generateWebPageSchema({
    name: "Las Vegas townhomes for Affordable Homes buyers",
    description:
      "Compare Las Vegas and Henderson townhomes by price, square footage, and HOA dues.",
    url: "/affordable-homes/townhomes",
  }),
  generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Affordable Homes", url: "/affordable-homes" },
    { name: "Townhomes", url: "/affordable-homes/townhomes" },
  ]),
  generateServiceSchema({
    name: "Las Vegas townhome search",
    description:
      "Buyer representation for Affordable Homes townhome searches in Las Vegas and Henderson.",
    url: "/affordable-homes/townhomes",
    areaServed: ["Las Vegas", "Henderson", "Enterprise", "Spring Valley"],
  }),
  generateFAQSchema(faqs),
);

export default function TownhomesPage() {
  return (
    <>
      <SchemaScript schema={pageSchemas} id="townhomes-schema" />
      <GuidePage
        eyebrow="Affordable Homes · Townhomes"
        h1="Las Vegas Townhomes for Sale"
        subhead="Townhomes are a middle path: more house than many condos, and an HOA that has to fit the payment. Dr. Jan Duffy runs that math first."
        imageKey="townhome"
        listingsTitle="Office listings to sort for townhomes"
        listingsSubtitle="Live photos of homes for sale. Dr. Jan keeps the townhomes inside your payment band."
        sections={[
          {
            h2: "Townhome versus condo versus single-family",
            lead: "Affordable Homes shoppers should see all three types on one sheet: purchase price, indoor square footage, and HOA dues. The type with the lowest list price is not always the lowest monthly cost.",
            imageKey: "patioHome",
            imageSide: "right",
            blocks: [
              {
                h3: "Shared walls",
                body: "A townhome shares a wall. The inspection still covers roof, HVAC, and the HOA’s responsibility versus yours.",
              },
              {
                h3: "Parking and storage",
                body: "Garage count changes daily use. Dr. Jan puts that next to the floor plan, not in a footnote after you have already offered.",
              },
            ],
          },
        ]}
        faqs={faqs}
        links={[
          { href: "/affordable-homes/condos", label: "Las Vegas condos" },
          { href: "/affordable-homes/under-400k", label: "Homes under $400K" },
          { href: "/neighborhoods/enterprise", label: "Enterprise Affordable Homes" },
          { href: "/neighborhoods/north-las-vegas", label: "North Las Vegas homes" },
        ]}
      />
    </>
  );
}
