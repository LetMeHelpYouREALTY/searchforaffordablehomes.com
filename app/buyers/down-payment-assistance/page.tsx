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
  title: "Nevada Down Payment Assistance | Affordable Homes",
  description:
    "Affordable Homes buyers in Las Vegas can ask about Nevada down payment assistance through participating lenders. Dr. Jan Duffy coordinates the search. Call (702) 500-1942.",
  keywords: [
    "Affordable Homes",
    "Nevada down payment assistance",
    "Las Vegas first time buyer",
    "down payment help Las Vegas",
  ],
};

const faqs = [
  {
    question: "Who explains Nevada down payment assistance?",
    answer:
      "A participating lender explains the program, the income limits, and whether a condo, townhome, or single-family home qualifies. Dr. Jan Duffy introduces you to that lender and keeps the home search inside the payment they approve.",
  },
  {
    question: "Does this page list grant amounts?",
    answer:
      "No. Assistance amounts, rates, and eligibility change. This page will not invent a dollar figure. Confirm the current program with the lender before you write an offer.",
  },
  {
    question: "Can assistance be used on Affordable Homes in southwest Las Vegas?",
    answer:
      "It depends on the program and the property. Mountain's Edge, Southern Highlands, and Rhodes Ranch are search areas. The lender decides which addresses qualify.",
  },
  {
    question: "What should I do first?",
    answer:
      "Call (702) 500-1942 or book a buyer consultation. Bring the payment you want. Dr. Jan will not tour homes the lender cannot support.",
  },
];

const pageSchemas = combineSchemas(
  generateWebPageSchema({
    name: "Nevada down payment assistance for Affordable Homes buyers",
    description:
      "How Las Vegas buyers use participating lenders for Nevada down payment assistance while Dr. Jan Duffy runs the home search.",
    url: "/buyers/down-payment-assistance",
  }),
  generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Buyers", url: "/buyers" },
    { name: "Down payment assistance", url: "/buyers/down-payment-assistance" },
  ]),
  generateServiceSchema({
    name: "Down payment assistance home search",
    description:
      "Buyer representation coordinated with participating lenders for Nevada down payment assistance.",
    url: "/buyers/down-payment-assistance",
    areaServed: ["Las Vegas", "Henderson", "Enterprise", "Clark County"],
  }),
  generateFAQSchema(faqs),
);

export default function DownPaymentAssistancePage() {
  return (
    <>
      <SchemaScript schema={pageSchemas} id="dpa-schema" />
      <GuidePage
        eyebrow="Affordable Homes · Down payment"
        h1="Down Payment Assistance in Las Vegas"
        subhead="Assistance runs through participating lenders. Dr. Jan Duffy keeps the Las Vegas home search inside the payment that lender will actually approve."
        imageKey="showingKeys"
        listingsTitle="Office listings for a search for affordable homes"
        listingsSubtitle="Live photos. The lender’s approval, not the list price alone, decides which homes stay on the tour."
        sections={[
          {
            h2: "What Dr. Jan does, and what the lender does",
            lead: "Affordable Homes buyers often need help with the down payment. Nevada programs are explained by participating lenders. Dr. Jan does not replace that lender, and she does not publish a program amount that may already be out of date.",
            imageKey: "mission",
            blocks: [
              {
                h3: "Lender step",
                body: "The lender checks income, the property type, and the current assistance rules. Condo, townhome, and single-family eligibility can differ.",
              },
              {
                h3: "Search step",
                body: "After the payment ceiling is real, Dr. Jan filters MLS by price, square footage, and HOA dues in southwest Las Vegas and the rest of the valley.",
              },
              {
                h3: "Offer step",
                body: "The offer matches both the home and the assistance timeline. A deadline in the lender’s program can change the closing date.",
              },
            ],
          },
        ]}
        faqs={faqs}
        links={[
          { href: "/buyers/first-time-buyers", label: "First-time buyer guide" },
          { href: "/affordable-homes/under-400k", label: "Homes under $400K" },
          { href: "/affordable-homes/condos", label: "Las Vegas condos" },
          { href: "/affordable-homes/townhomes", label: "Las Vegas townhomes" },
        ]}
      />
    </>
  );
}
