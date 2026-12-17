/**
 * Calendly event types for Search for Affordable Homes.
 * Sourced from Dr. Jan Duffy's live Calendly account (verified Dec 2026).
 *
 * Three primary events for this site's conversion funnel:
 * 1) Market strategy (15 min) — low-friction entry
 * 2) Buyer consultation (30 min) — affordable-homes search plan
 * 3) Home showing — tour live MLS inventory
 */

export const CALENDLY = {
  /** 15-min free market strategy call — badge / quick CTAs */
  marketStrategy: "https://calendly.com/drjanduffy/15min",
  /** 30-min buyer consultation — primary affordable-homes booking */
  buyerConsultation:
    "https://calendly.com/drjanduffy/buyer-consultation-30-min",
  /** In-person property showing */
  showing: "https://calendly.com/drjanduffy/showing",
  /** In-person BHHS office appointment */
  appointment: "https://calendly.com/drjanduffy/appointment",
  /** Seller / valuation listing consultation */
  listingConsultation: "https://calendly.com/drjanduffy/listing-consultation",
  /** Zoom virtual meeting */
  zoom: "https://calendly.com/drjanduffy/meet-on-zoom",
} as const;

export type CalendlyEventKey = keyof typeof CALENDLY;

export type PageCalendlyIntent =
  | "buyer"
  | "seller"
  | "showing"
  | "general"
  | "contact";

/** Map page intent → the three widget URLs (badge / popup button / inline embed). */
export function getCalendlyForIntent(intent: PageCalendlyIntent = "buyer") {
  switch (intent) {
    case "buyer":
      return {
        badge: CALENDLY.marketStrategy,
        button: CALENDLY.buyerConsultation,
        inline: CALENDLY.buyerConsultation,
        badgeText: "Free Market Strategy Call",
        buttonText: "Book Buyer Consultation",
        inlineTitle: "Book Your Affordable Homes Buyer Consultation",
        inlineSubtitle:
          "30 minutes with Dr. Jan Duffy — plan to find affordable homes, live MLS options, and clear next steps.",
      };
    case "seller":
      return {
        badge: CALENDLY.marketStrategy,
        button: CALENDLY.listingConsultation,
        inline: CALENDLY.listingConsultation,
        badgeText: "Free Market Strategy Call",
        buttonText: "Book Listing Consultation",
        inlineTitle: "Book a Listing Consultation",
        inlineSubtitle:
          "Subdivision comps, pricing strategy, and a plan to protect your equity.",
      };
    case "showing":
      return {
        badge: CALENDLY.marketStrategy,
        button: CALENDLY.showing,
        inline: CALENDLY.showing,
        badgeText: "Free Market Strategy Call",
        buttonText: "Schedule a Showing",
        inlineTitle: "Schedule Your Home Showing",
        inlineSubtitle:
          "Tour affordable homes with Dr. Jan — comps pulled before you walk in.",
      };
    case "contact":
      return {
        badge: CALENDLY.marketStrategy,
        button: CALENDLY.appointment,
        inline: CALENDLY.appointment,
        badgeText: "Free Market Strategy Call",
        buttonText: "Book In-Person Meeting",
        inlineTitle: "Meet Dr. Jan In Person",
        inlineSubtitle:
          "Sit down at a BHHS Nevada Properties office near you — Summerlin, Henderson, or Las Vegas.",
      };
    case "general":
      return {
        badge: CALENDLY.marketStrategy,
        button: CALENDLY.buyerConsultation,
        inline: CALENDLY.appointment,
        badgeText: "Free Market Strategy Call",
        buttonText: "Book Buyer Consultation",
        inlineTitle: "Schedule Time with Dr. Jan Duffy",
        inlineSubtitle:
          "Luxury-level representation for buyers searching affordable homes across Las Vegas, Henderson, and Summerlin.",
      };
    default: {
      const _exhaustive: never = intent;
      return _exhaustive;
    }
  }
}
