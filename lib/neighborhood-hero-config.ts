import type { PageImageKey } from "@/lib/page-images";

export type NeighborhoodHeroConfig = {
  eyebrow: string;
  h1: string;
  subhead: string;
  imageKey: PageImageKey;
  listingsTitle: string;
  /** Honest copy: office widget filters by price, not GIS neighborhood boundaries */
  listingsSubtitle: string;
  priceMin: string;
  priceMax: string;
};

/** RealScout price bands + hero copy for neighborhood detail pages */
export const NEIGHBORHOOD_HERO: Record<string, NeighborhoodHeroConfig> = {
  summerlin: {
    eyebrow: "Search for Affordable Homes · Summerlin",
    h1: "Summerlin Real Estate",
    subhead:
      "Discover Las Vegas's premier master-planned community with Dr. Jan Duffy—luxury-level advocacy and payment-fit MLS search across Summerlin villages.",
    imageKey: "heroNeighborhood",
    listingsTitle: "MLS Listings — Summerlin Price Band",
    listingsSubtitle:
      "Office MLS feed filtered to typical Summerlin pricing. Dr. Jan Duffy shortlists exact villages and addresses after your buyer consult.",
    priceMin: "350000",
    priceMax: "950000",
  },
  henderson: {
    eyebrow: "Search for Affordable Homes · Henderson",
    h1: "Henderson Real Estate",
    subhead:
      "Nevada's second-largest city, with master-planned villages and payment bands from value corridors to lake and golf communities—guided by Dr. Jan Duffy.",
    imageKey: "heroNeighborhood",
    listingsTitle: "MLS Listings — Henderson Price Band",
    listingsSubtitle:
      "Office MLS filtered to typical Henderson pricing—not every card is inside Henderson city limits until Dr. Jan narrows your shortlist.",
    priceMin: "300000",
    priceMax: "750000",
  },
  "green-valley": {
    eyebrow: "Search for Affordable Homes · Green Valley",
    h1: "Green Valley Real Estate",
    subhead:
      "Henderson's established corridor with golf, trails, and The District retail—luxury realtor service for payment-fit Green Valley homes.",
    imageKey: "heroNeighborhood",
    listingsTitle: "MLS Listings — Green Valley Price Band",
    listingsSubtitle:
      "Typical Green Valley price range on live office MLS. Village-specific tours after payment-fit consult with Dr. Jan Duffy.",
    priceMin: "380000",
    priceMax: "750000",
  },
  "the-ridges": {
    eyebrow: "Search for Affordable Homes · The Ridges",
    h1: "The Ridges Luxury Real Estate",
    subhead:
      "Guard-gated Summerlin estates with Strip and Red Rock views—white-glove representation for luxury buyers and sellers with Dr. Jan Duffy.",
    imageKey: "heroLuxuryService",
    listingsTitle: "MLS Listings — The Ridges Price Band",
    listingsSubtitle:
      "Luxury office MLS filtered to typical Ridges pricing. Dr. Jan Duffy confirms guard-gated inventory and books private showings.",
    priceMin: "1200000",
    priceMax: "15000000",
  },
  "southern-highlands": {
    eyebrow: "Search for Affordable Homes · Southern Highlands",
    h1: "Southern Highlands Real Estate",
    subhead:
      "Championship golf and guard-gated villages in southwest Las Vegas—luxury-level search across Southern Highlands price bands.",
    imageKey: "heroLuxuryService",
    listingsTitle: "MLS Listings — Southern Highlands Price Band",
    listingsSubtitle:
      "Office MLS filtered to typical Southern Highlands pricing ($500K–$3M band). Dr. Jan matches villages and HOA on consult.",
    priceMin: "500000",
    priceMax: "3000000",
  },
  "north-las-vegas": {
    eyebrow: "Search for Affordable Homes · North Las Vegas",
    h1: "North Las Vegas Real Estate",
    subhead:
      "Strong entry-price inventory and new construction—affordable homes search with luxury realtor negotiation from Dr. Jan Duffy.",
    imageKey: "heroAffordable",
    listingsTitle: "MLS Listings — North Las Vegas Price Band",
    listingsSubtitle:
      "Entry-price office MLS including new construction up to $550K. Dr. Jan Duffy maps Aliante and North Las Vegas corridors on consult.",
    priceMin: "250000",
    priceMax: "550000",
  },
  "skye-canyon": {
    eyebrow: "Search for Affordable Homes · Skye Canyon",
    h1: "Skye Canyon Real Estate",
    subhead:
      "Northwest master-planned living with mountain views and newer floor plans—Dr. Jan Duffy maps Skye Canyon listings to your payment target.",
    imageKey: "heroNeighborhood",
    listingsTitle: "MLS Listings — Skye Canyon Price Band",
    listingsSubtitle:
      "Typical Skye Canyon pricing on live office MLS. Buyer consult before touring for address-level shortlists.",
    priceMin: "400000",
    priceMax: "800000",
  },
  "centennial-hills": {
    eyebrow: "Search for Affordable Homes · Centennial Hills",
    h1: "Centennial Hills Real Estate",
    subhead:
      "Northwest Las Vegas near parks, trails, and shopping—mid-range pricing with luxury-level buyer advocacy from Dr. Jan Duffy.",
    imageKey: "heroNeighborhood",
    listingsTitle: "MLS Listings — Centennial Hills Price Band",
    listingsSubtitle:
      "Northwest valley pricing band on office MLS. Dr. Jan Duffy confirms Centennial Hills addresses before showings.",
    priceMin: "350000",
    priceMax: "650000",
  },
  inspirada: {
    eyebrow: "Search for Affordable Homes · Inspirada",
    h1: "Inspirada Real Estate",
    subhead:
      "Resort-style pools and newer Henderson construction—find Inspirada homes that fit your monthly comfort with Dr. Jan Duffy.",
    imageKey: "heroNeighborhood",
    listingsTitle: "MLS Listings — Inspirada Price Band",
    listingsSubtitle:
      "Typical Inspirada pricing on live office MLS. Resort-village shortlists after your buyer consult.",
    priceMin: "400000",
    priceMax: "750000",
  },
  "mountains-edge": {
    eyebrow: "Search for Affordable Homes · Mountain's Edge",
    h1: "Mountain's Edge Real Estate",
    subhead:
      "Southwest Las Vegas value corridor with parks and mountain views—affordable homes search with full-service representation.",
    imageKey: "heroAffordable",
    listingsTitle: "MLS Listings — Mountain's Edge Price Band",
    listingsSubtitle:
      "Southwest value pricing on office MLS. Dr. Jan Duffy filters Mountain's Edge inventory after payment modeling.",
    priceMin: "350000",
    priceMax: "600000",
  },
};
