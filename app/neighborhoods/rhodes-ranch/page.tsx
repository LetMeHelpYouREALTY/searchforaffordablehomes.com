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
  title: "Rhodes Ranch Homes for Sale",
  description:
    "Affordable Homes in Rhodes Ranch, southwest Las Vegas. Compare price, square footage, and HOA dues with Dr. Jan Duffy. Call (702) 500-1942.",
  keywords: [
    "Affordable Homes",
    "Rhodes Ranch homes",
    "Rhodes Ranch Las Vegas",
    "Spring Valley homes",
  ],
};

const faqs = [
  {
    question: "Where is Rhodes Ranch?",
    answer:
      "Rhodes Ranch is a master-planned community in Spring Valley, southwest Las Vegas. Buyers compare single-family homes, townhomes, and condos there by price, square footage, and HOA dues.",
  },
  {
    question: "How do I see current Rhodes Ranch homes for sale?",
    answer:
      "The office listings under the hero are live MLS photos from Dr. Jan Duffy’s office. She then removes addresses that are not in Rhodes Ranch before you tour. Call (702) 500-1942.",
  },
  {
    question: "What should I compare besides the list price?",
    answer:
      "Compare square footage, HOA dues, and the monthly payment after taxes and insurance. A lower list price with a high HOA can cost more each month than a nearby single-family home.",
  },
  {
    question: "Does new construction in southwest Las Vegas include buyer representation?",
    answer:
      "New-construction buyers can have representation paid by the builder. Register Dr. Jan Duffy before you visit the sales office so the builder contract is reviewed for you.",
  },
];

const pageSchemas = combineSchemas(
  generateWebPageSchema({
    name: "Rhodes Ranch Affordable Homes",
    description:
      "Affordable Homes search in Rhodes Ranch, Spring Valley, Las Vegas, with Dr. Jan Duffy.",
    url: "/neighborhoods/rhodes-ranch",
  }),
  generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Neighborhoods", url: "/neighborhoods" },
    { name: "Rhodes Ranch", url: "/neighborhoods/rhodes-ranch" },
  ]),
  generateServiceSchema({
    name: "Rhodes Ranch home search",
    description:
      "Buyer representation for Affordable Homes in Rhodes Ranch, southwest Las Vegas.",
    url: "/neighborhoods/rhodes-ranch",
    areaServed: ["Rhodes Ranch", "Spring Valley", "Las Vegas"],
  }),
  generateFAQSchema(faqs),
);

export default function RhodesRanchPage() {
  return (
    <>
      <SchemaScript schema={pageSchemas} id="rhodes-ranch-schema" />
      <GuidePage
        eyebrow="Affordable Homes · Rhodes Ranch"
        h1="Affordable Homes in Rhodes Ranch"
        subhead="Southwest Las Vegas buyers compare Rhodes Ranch homes by price, square footage, and HOA dues. Dr. Jan Duffy pulls the live shortlist before you drive the community."
        imageKey="rhodesRanch"
        listingsTitle="Office listings for a Rhodes Ranch search"
        listingsSubtitle="Photos from listings currently for sale. Dr. Jan confirms which addresses are inside Rhodes Ranch."
        sections={[
          {
            h2: "What buyers compare in Rhodes Ranch",
            lead: "Rhodes Ranch is one of the southwest Las Vegas communities named for Affordable Homes searches. The useful comparison is price, finished square footage, and the HOA bill, not a valley-wide average.",
            imageKey: "houseDetail",
            blocks: [
              {
                h3: "Price and payment",
                body: "List price is the start. Dr. Jan models taxes, insurance, and HOA dues so the monthly number is clear before an offer.",
              },
              {
                h3: "Square footage",
                body: "Two homes with the same bedroom count can differ by hundreds of square feet. She puts the floor plan next to the payment.",
              },
              {
                h3: "HOA dues",
                body: "Master-planned dues change what you can afford. A townhome HOA and a single-family HOA are not interchangeable.",
              },
            ],
          },
          {
            h2: "Rhodes Ranch sits in Spring Valley",
            lead: "Rhodes Ranch is in Spring Valley, inside the southwest Las Vegas search Dr. Jan runs for entry-level and move-up buyers. Nearby guides cover Spring Valley as a whole and Enterprise communities such as Mountain's Edge.",
            imageKey: "heroNeighborhood",
            imageSide: "right",
            blocks: [
              {
                h3: "Showings",
                body: "Book a consultation first. She will not stack a tour of homes that miss the payment band.",
              },
              {
                h3: "Sellers",
                body: "Seller pricing is built from recent nearby sales, not a citywide average.",
              },
            ],
          },
        ]}
        faqs={faqs}
        links={[
          { href: "/neighborhoods/spring-valley", label: "Spring Valley Affordable Homes" },
          { href: "/neighborhoods/mountains-edge", label: "Mountain's Edge homes" },
          { href: "/neighborhoods/southern-highlands", label: "Southern Highlands homes" },
          { href: "/affordable-homes", label: "Affordable Homes guide" },
        ]}
      />
    </>
  );
}
