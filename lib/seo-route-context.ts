import { NEIGHBORHOOD_HERO } from "@/lib/neighborhood-hero-config";
import {
  pillarInternalLinks,
  type SeoLink,
  PRIMARY_HOST,
} from "@/lib/seo-links";
import { agentInfo, officeInfo } from "@/lib/site-config";

export type AeoPair = { question: string; answer: string };

export type SeoRouteContext = {
  id: string;
  pathname: string;
  geoHeadline: string;
  geoLead: string;
  serviceAreas: string[];
  faqs: AeoPair[];
  showAeoBlock: boolean;
  showLinkHub: boolean;
  showAuthority: boolean;
  linkHubTitle: string;
  linkHubSubtitle: string;
  links: SeoLink[];
};

/** Pages that already include FAQSection and/or FAQPage JSON-LD in the page body */
const PATHS_WITH_EXISTING_FAQ = new Set([
  "/",
  "/about",
  "/affordable-homes",
  "/affordable-homes/under-400k",
  "/affordable-homes/first-time-buyers",
  "/buyers",
  "/buyers/first-time-buyers",
  "/buyers/california-relocator",
  "/buyers/luxury-homes-las-vegas",
  "/contact",
  "/faq",
  "/google-business",
  "/listings",
  "/luxury-homes",
  "/neighborhoods",
  "/sellers",
  "/services",
  "/new-construction",
  "/home-valuation",
  "/55-plus-communities",
  "/55-plus-communities/sun-city-anthem",
  "/affordable-homes/condos",
  "/affordable-homes/townhomes",
  "/buyers/down-payment-assistance",
]);

function pathHasExistingFaq(pathname: string): boolean {
  if (PATHS_WITH_EXISTING_FAQ.has(pathname)) return true;
  if (/^\/neighborhoods\/[^/]+$/.test(pathname)) return true;
  if (/^\/sellers\/[^/]+$/.test(pathname)) return true;
  if (pathname === "/market-report") return true;
  if (
    pathname === "/relocation" ||
    pathname === "/investment-properties" ||
    pathname === "/why-berkshire-hathaway"
  ) {
    return true;
  }
  return false;
}

/** Pages that already render InternalLinkHub + AuthorityLinks in the page body */
const PILLAR_PATHS = new Set([
  "/",
  "/affordable-homes",
  "/affordable-homes/under-400k",
  "/affordable-homes/first-time-buyers",
  "/buyers",
  "/buyers/first-time-buyers",
  "/buyers/california-relocator",
  "/buyers/luxury-homes-las-vegas",
  "/about",
  "/services",
  "/contact",
  "/faq",
  "/listings",
  "/luxury-homes",
  "/sellers",
  "/neighborhoods",
]);

const DEFAULT_AEO: AeoPair[] = [
  {
    question: "Who helps buyers search for affordable homes in Las Vegas?",
    answer: `${agentInfo.name}, REALTOR®. Office: ${officeInfo.address.full}. Call ${agentInfo.phone} or email ${agentInfo.email}.`,
  },
  {
    question: "What does Affordable Homes mean on this site?",
    answer:
      "Affordable homes in Las Vegas are homes for sale that fit the monthly payment you can afford. Dr. Jan Duffy compares the price, the size, and the HOA fees before you tour.",
  },
  {
    question: "Where is the Affordable Homes office?",
    answer: `Affordable Homes Las Vegas, ${officeInfo.address.full}. Phone ${agentInfo.phone}. Email ${agentInfo.email}. Open 8:00 AM–8:00 PM daily.`,
  },
];

function neighborhoodSlug(pathname: string): string | null {
  const m = pathname.match(/^\/neighborhoods\/([^/]+)$/);
  return m?.[1] ?? null;
}

function contextualLinks(pathname: string): SeoLink[] {
  const slug = neighborhoodSlug(pathname);
  if (slug && NEIGHBORHOOD_HERO[slug]) {
    const name = NEIGHBORHOOD_HERO[slug].h1.replace(/ Real Estate.*/, "");
    return [
      {
        href: "/neighborhoods",
        label: "All Las Vegas Neighborhoods",
        description: "Compare neighborhoods by price and drive time",
      },
      {
        href: `/neighborhoods/${slug}`,
        label: name,
        description: "Homes for sale in this neighborhood",
      },
      {
        href: "/affordable-homes",
        label: "Affordable Homes Guide",
        description: "Affordable homes in Las Vegas",
      },
      {
        href: "/listings",
        label: "Live MLS Listings",
        description: "RealScout office feed",
      },
      {
        href: "/buyers",
        label: "Buyer Representation",
        description: "Luxury service, affordable focus",
      },
      {
        href: "/faq",
        label: "FAQ",
        description: "Snippet-ready answers",
      },
    ];
  }

  if (pathname.startsWith("/sellers")) {
    return [
      {
        href: "/sellers",
        label: "Sell Your Home",
        description: "Listing strategy and marketing",
      },
      {
        href: "/home-valuation",
        label: "Free Home Valuation",
        description: "Pricing before you list",
      },
      {
        href: "/affordable-homes",
        label: "Affordable Homes Hub",
        description: "Buy-side search for your move-up purchase",
      },
      {
        href: "/market-report",
        label: "Market Report",
        description: "Las Vegas seller context",
      },
      {
        href: "/contact",
        label: "Contact",
        description: "Call or book listing consult",
      },
      {
        href: "/faq",
        label: "FAQ",
        description: "Buyer and seller answers",
      },
    ];
  }

  if (pathname.startsWith("/55-plus-communities")) {
    return [
      {
        href: "/55-plus-communities",
        label: "55+ Communities Index",
        description: "Las Vegas active-adult options",
      },
      {
        href: "/sellers/downsizing",
        label: "Downsizing Sellers",
        description: "Equity and lifestyle transition",
      },
      {
        href: "/affordable-homes",
        label: "Affordable Homes",
        description: "Value inventory for rightsizing buyers",
      },
      {
        href: "/neighborhoods",
        label: "Neighborhoods",
        description: "Corridor comparison",
      },
      {
        href: "/contact",
        label: "Contact Dr. Jan",
        description: "Schedule a consult",
      },
    ];
  }

  if (pathname.startsWith("/market")) {
    return [
      {
        href: "/market-report",
        label: "Market Report",
        description: "Las Vegas housing trends",
      },
      {
        href: "/market-update",
        label: "Weekly Update",
        description: "Latest stats",
      },
      {
        href: "/market-insights",
        label: "Market Insights",
        description: "Analysis for buyers and sellers",
      },
      {
        href: "/affordable-homes",
        label: "Affordable Homes",
        description: "Value-focused search",
      },
      {
        href: "/listings",
        label: "Live Listings",
        description: "Current MLS",
      },
    ];
  }

  return pillarInternalLinks.slice(0, 9);
}

function contextualFaqs(pathname: string): AeoPair[] {
  const slug = neighborhoodSlug(pathname);
  if (slug && NEIGHBORHOOD_HERO[slug]) {
    const cfg = NEIGHBORHOOD_HERO[slug];
    return [
      {
        question: `How does Dr. Jan Duffy help buyers in ${cfg.h1.replace(/ Real Estate.*/, "")}?`,
        answer: `Dr. Jan Duffy helps you find ${cfg.h1}. The photos on this page are homes currently for sale. She confirms the address is in the neighborhood before you tour. Call ${agentInfo.phone} or email ${agentInfo.email}.`,
      },
      {
        question: `Where is Dr. Jan Duffy's office for ${cfg.eyebrow.split("·").pop()?.trim() ?? "Las Vegas"} buyers?`,
        answer: `${officeInfo.address.full} · ${agentInfo.phone} · ${agentInfo.email}. ${PRIMARY_HOST}${pathname}`,
      },
    ];
  }

  if (pathname.startsWith("/sellers")) {
    return [
      {
        question: "Who lists Las Vegas homes with Dr. Jan Duffy?",
        answer: `${agentInfo.name} at ${officeInfo.address.full}. Listing consultation via Calendly, ${agentInfo.phone}, or ${agentInfo.email}.`,
      },
      {
        question: "Does this site only help buyers?",
        answer:
          "No—seller marketing, pricing, and negotiation are available; the brand emphasizes affordable homes and search for affordable homes for buyers relocating or moving up.",
      },
    ];
  }

  return DEFAULT_AEO;
}

export function resolveSeoRouteContext(pathname: string): SeoRouteContext {
  const normalized = pathname === "" ? "/" : pathname.replace(/\/$/, "") || "/";
  const slug = neighborhoodSlug(normalized);
  const onPillar = PILLAR_PATHS.has(normalized);
  const hasExistingFaq = pathHasExistingFaq(normalized);

  const placeName = slug
    ? NEIGHBORHOOD_HERO[slug].eyebrow.split("·").pop()?.trim()
    : undefined;

  const geoHeadline = slug
    ? `Affordable Homes in ${placeName ?? "Las Vegas"}`
    : "Office, phone, and areas we serve";

  const geoLead = slug
    ? `Dr. Jan Duffy helps buyers find Affordable Homes in ${placeName ?? "Las Vegas"} from ${officeInfo.address.full}. Call ${agentInfo.phone} or email ${agentInfo.email}.`
    : `Dr. Jan Duffy helps buyers find Affordable Homes in Las Vegas, Henderson, and Summerlin from ${officeInfo.address.full}. Call ${agentInfo.phone} or email ${agentInfo.email}.`;

  return {
    id: normalized.replace(/\//g, "_").replace(/^_/, "") || "home",
    pathname: normalized,
    geoHeadline,
    geoLead,
    serviceAreas: [
      "Las Vegas, NV",
      "Henderson, NV",
      "North Las Vegas, NV",
      "Summerlin (Las Vegas), NV",
      "Skye Canyon / Centennial Hills",
      "Mountain's Edge / Southwest Las Vegas",
    ],
    faqs: contextualFaqs(normalized),
    showAeoBlock: !hasExistingFaq,
    showLinkHub: !onPillar,
    showAuthority: !onPillar,
    linkHubTitle: slug
      ? `Explore ${NEIGHBORHOOD_HERO[slug].h1.replace(/ Real Estate.*/, "")} & affordable homes`
      : "More Affordable Homes guides",
    linkHubSubtitle:
      "Compare nearby areas, home types, and buyer guides.",
    links: contextualLinks(normalized),
  };
}
