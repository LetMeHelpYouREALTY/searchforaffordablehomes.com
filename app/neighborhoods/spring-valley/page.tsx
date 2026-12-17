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
  title: "Spring Valley Homes for Sale",
  description:
    "Affordable Homes in Spring Valley, Las Vegas, including Rhodes Ranch. Compare condos, townhomes, and single-family homes. Call (702) 500-1942.",
  keywords: [
    "Affordable Homes",
    "Spring Valley homes",
    "Spring Valley Las Vegas",
    "Rhodes Ranch",
  ],
};

const faqs = [
  {
    question: "Is Spring Valley part of the Affordable Homes search?",
    answer:
      "Yes. Spring Valley is in southwest Las Vegas and includes Rhodes Ranch. Buyers compare condos, townhomes, and single-family homes by price, square footage, and HOA dues.",
  },
  {
    question: "Are the photos on this page only Spring Valley listings?",
    answer:
      "The office widget shows the brokerage’s current for-sale photos. Dr. Jan Duffy then keeps the addresses that are actually in Spring Valley. Call (702) 500-1942 to start that shortlist.",
  },
  {
    question: "Which Spring Valley community is called out most often?",
    answer:
      "Rhodes Ranch is the master-planned community buyers ask about inside Spring Valley. It has its own guide so golf-village and non-golf streets are not mixed together.",
  },
  {
    question: "Can I compare Spring Valley with Enterprise?",
    answer:
      "Yes. Enterprise includes Mountain's Edge and Southern Highlands. Dr. Jan lines up payment, size, and HOA across those corridors in one consult.",
  },
];

const pageSchemas = combineSchemas(
  generateWebPageSchema({
    name: "Spring Valley Affordable Homes",
    description:
      "Affordable Homes in Spring Valley, Las Vegas, with Dr. Jan Duffy.",
    url: "/neighborhoods/spring-valley",
  }),
  generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Neighborhoods", url: "/neighborhoods" },
    { name: "Spring Valley", url: "/neighborhoods/spring-valley" },
  ]),
  generateServiceSchema({
    name: "Spring Valley home search",
    description:
      "Buyer representation for Affordable Homes in Spring Valley and Rhodes Ranch.",
    url: "/neighborhoods/spring-valley",
    areaServed: ["Spring Valley", "Rhodes Ranch", "Las Vegas"],
  }),
  generateFAQSchema(faqs),
);

export default function SpringValleyPage() {
  return (
    <>
      <SchemaScript schema={pageSchemas} id="spring-valley-schema" />
      <GuidePage
        eyebrow="Affordable Homes · Spring Valley"
        h1="Affordable Homes in Spring Valley"
        subhead="Spring Valley is a southwest Las Vegas search area. Dr. Jan Duffy separates Rhodes Ranch from the rest of the valley, then compares payment, size, and HOA."
        imageKey="heroNeighborhood"
        listingsTitle="Office listings for a Spring Valley search"
        listingsSubtitle="Live listing photos. Dr. Jan marks which ones are in Spring Valley before you tour."
        sections={[
          {
            h2: "How a Spring Valley shortlist is built",
            lead: "A Spring Valley search fails when every southwest listing is treated as the same place. Dr. Jan starts with the monthly payment, then keeps homes whose square footage and HOA fit that number.",
            imageKey: "townhome",
            blocks: [
              {
                h3: "Condos and townhomes",
                body: "Attached homes can lower the purchase price and raise the HOA. Both numbers go into the payment model.",
              },
              {
                h3: "Single-family homes",
                body: "Detached homes in Spring Valley vary by lot and age. Recent nearby sales set the offer, not a Las Vegas average.",
              },
            ],
          },
        ]}
        faqs={faqs}
        links={[
          { href: "/neighborhoods/rhodes-ranch", label: "Rhodes Ranch Affordable Homes" },
          { href: "/neighborhoods/enterprise", label: "Enterprise Affordable Homes" },
          { href: "/affordable-homes/condos", label: "Las Vegas condos" },
          { href: "/affordable-homes/townhomes", label: "Las Vegas townhomes" },
        ]}
      />
    </>
  );
}
