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
    answer: `${agentInfo.name}, REALTOR® (${agentInfo.license}), ${agentInfo.brokerage}. Office: ${officeInfo.address.full}. Call ${agentInfo.phone} or book a buyer consult on Calendly.`,
  },
  {
    question: "What does affordable homes mean on Search for Affordable Homes?",
    answer:
      "Homes that fit your payment comfort—often Las Vegas Valley MLS listings roughly $200K–$550K—with luxury-level negotiation and inspection strategy from Dr. Jan Duffy.",
  },
  {
    question: "Where is the Search for Affordable Homes office?",
    answer: `Affordable Homes Las Vegas, ${officeInfo.address.full}. Phone ${agentInfo.phone}. Open 8:00 AM–8:00 PM daily. This matches the Google Business Profile.`,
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
        description: "Compare corridors by price band and commute",
      },
      {
        href: `/neighborhoods/${slug}`,
        label: name,
        description: "This corridor guide",
      },
      {
        href: "/affordable-homes",
        label: "Affordable Homes Guide",
        description: "Payment-first MLS search pillar",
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
        answer: `Luxury-level buyer representation: payment modeling, MLS shortlists, and showings. Office listings on this page filter by ${cfg.h1.replace(/ Real Estate.*/, "")} price band—not every card is inside the corridor until Dr. Jan confirms addresses. Call ${agentInfo.phone}.`,
      },
      {
        question: `Where is Dr. Jan Duffy's office for ${cfg.eyebrow.split("·").pop()?.trim() ?? "Las Vegas"} buyers?`,
        answer: `${officeInfo.address.full} · ${agentInfo.brokerage} · ${agentInfo.phone}. ${PRIMARY_HOST}${pathname}`,
      },
    ];
  }

  if (pathname.startsWith("/sellers")) {
    return [
      {
        question: "Who lists Las Vegas homes with Dr. Jan Duffy?",
        answer: `${agentInfo.name} at ${officeInfo.address.full}. Listing consultation via Calendly listing consult or ${agentInfo.phone}.`,
      },
      {
        question: "Does this site only help buyers?",
        answer:
          "No—seller marketing, pricing, and negotiation are available; the brand emphasizes affordable homes and payment-fit search for buyers relocating or moving up.",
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

  const geoHeadline = slug
    ? `${NEIGHBORHOOD_HERO[slug]?.h1 ?? "Las Vegas"} — local GEO & NAP`
    : "Las Vegas affordable homes — local service (GEO)";

  const geoLead = slug
    ? `Hyperlocal guide for ${NEIGHBORHOOD_HERO[slug].eyebrow.split("·").pop()?.trim()} with NAP matching Google Business Profile. Dr. Jan Duffy serves Southern Nevada buyers and sellers from ${officeInfo.address.street}.`
    : `Dr. Jan Duffy, REALTOR® (${agentInfo.license}), serves Las Vegas, Henderson, and Summerlin affordable-home searches from ${officeInfo.address.full}. NAP below matches GBP.`;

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
      : "Related guides (SEO)",
    linkHubSubtitle:
      "Internal links for crawlers, AI answers, and buyers comparing Las Vegas corridors.",
    links: contextualLinks(normalized),
  };
}
