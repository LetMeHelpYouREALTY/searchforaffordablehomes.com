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
  title: "Enterprise Homes for Sale",
  description:
    "Affordable Homes in Enterprise, Nevada, including Mountain's Edge and Southern Highlands. Dr. Jan Duffy compares price, size, and HOA. Call (702) 500-1942.",
  keywords: [
    "Affordable Homes",
    "Enterprise NV homes",
    "Mountain's Edge",
    "Southern Highlands",
  ],
};

const faqs = [
  {
    question: "What is Enterprise in the Las Vegas housing search?",
    answer:
      "Enterprise is an unincorporated community in southwest Clark County. Mountain's Edge and Southern Highlands both sit in Enterprise, and they do not share one price band.",
  },
  {
    question: "Which Enterprise community fits an Affordable Homes payment?",
    answer:
      "Mountain's Edge is the southwest value corridor buyers use for payment-fit single-family homes. Southern Highlands is the higher band in the same area. Dr. Jan sorts them by your monthly number, not by the Enterprise label.",
  },
  {
    question: "How do I avoid touring the wrong Enterprise village?",
    answer:
      "Use the office photos as the inventory, then ask Dr. Jan to keep only the village you named. Call (702) 500-1942 or book a buyer consultation before showings.",
  },
  {
    question: "Are new Enterprise homes available with a buyer’s agent?",
    answer:
      "Yes. New-construction representation can be paid by the builder. Register Dr. Jan before the model-home visit.",
  },
];

const pageSchemas = combineSchemas(
  generateWebPageSchema({
    name: "Enterprise Affordable Homes",
    description:
      "Affordable Homes in Enterprise, Nevada, with Mountain's Edge and Southern Highlands compared by Dr. Jan Duffy.",
    url: "/neighborhoods/enterprise",
  }),
  generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Neighborhoods", url: "/neighborhoods" },
    { name: "Enterprise", url: "/neighborhoods/enterprise" },
  ]),
  generateServiceSchema({
    name: "Enterprise home search",
    description:
      "Buyer representation for Affordable Homes in Enterprise, Mountain's Edge, and Southern Highlands.",
    url: "/neighborhoods/enterprise",
    areaServed: ["Enterprise", "Mountain's Edge", "Southern Highlands", "Las Vegas"],
  }),
  generateFAQSchema(faqs),
);

export default function EnterprisePage() {
  return (
    <>
      <SchemaScript schema={pageSchemas} id="enterprise-schema" />
      <GuidePage
        eyebrow="Affordable Homes · Enterprise"
        h1="Affordable Homes in Enterprise"
        subhead="Enterprise covers more than one southwest community. Dr. Jan Duffy separates Mountain's Edge from Southern Highlands, then compares price, square footage, and HOA dues."
        imageKey="mountainsEdge"
        listingsTitle="Office listings for an Enterprise search"
        listingsSubtitle="Live listing photos. Village names are confirmed before a tour is booked."
        sections={[
          {
            h2: "Two Enterprise communities, two payments",
            lead: "Calling every southwest listing “Enterprise” hides the payment gap between Mountain's Edge and Southern Highlands. Affordable Homes buyers need that gap on paper before they pick a Saturday tour.",
            imageKey: "southernHighlands",
            imageSide: "right",
            blocks: [
              {
                h3: "Mountain's Edge",
                body: "Production homes, parks, and a mountain backdrop. This is the usual starting corridor when the payment has to stay in an entry or mid band.",
              },
              {
                h3: "Southern Highlands",
                body: "Golf and guard-gated villages with a wider price range. Dr. Jan only opens this path when the payment model clears it.",
              },
            ],
          },
        ]}
        faqs={faqs}
        links={[
          { href: "/neighborhoods/mountains-edge", label: "Mountain's Edge homes" },
          { href: "/neighborhoods/southern-highlands", label: "Southern Highlands homes" },
          { href: "/neighborhoods/rhodes-ranch", label: "Rhodes Ranch homes" },
          { href: "/affordable-homes", label: "Affordable Homes guide" },
        ]}
      />
    </>
  );
}
