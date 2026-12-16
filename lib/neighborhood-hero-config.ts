import type { PageImageKey } from "@/lib/page-images";

export type NeighborhoodHeroConfig = {
  eyebrow: string;
  h1: string;
  subhead: string;
  imageKey: PageImageKey;
  listingsTitle: string;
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
    listingsTitle: "Summerlin Homes on the Market Now",
    listingsSubtitle:
      "Live office listings across Summerlin—compare square footage, HOA, and commute after your payment target is set.",
    priceMin: "350000",
    priceMax: "950000",
  },
  henderson: {
    eyebrow: "Search for Affordable Homes · Henderson",
    h1: "Henderson Real Estate",
    subhead:
      "Nevada's second-largest city, with master-planned villages and payment bands from value corridors to lake and golf communities—guided by Dr. Jan Duffy.",
    imageKey: "heroNeighborhood",
    listingsTitle: "Henderson Homes on the Market Now",
    listingsSubtitle:
      "Live MLS across Henderson villages—Dr. Jan Duffy filters for payment comfort before you tour.",
    priceMin: "300000",
    priceMax: "750000",
  },
  "green-valley": {
    eyebrow: "Search for Affordable Homes · Green Valley",
    h1: "Green Valley Real Estate",
    subhead:
      "Henderson's established corridor with golf, trails, and The District retail—luxury realtor service for payment-fit Green Valley homes.",
    imageKey: "heroNeighborhood",
    listingsTitle: "Green Valley Homes on the Market Now",
    listingsSubtitle:
      "Live listings in Green Valley and Green Valley Ranch—tour with Dr. Jan Duffy.",
    priceMin: "380000",
    priceMax: "750000",
  },
  "the-ridges": {
    eyebrow: "Search for Affordable Homes · The Ridges",
    h1: "The Ridges Luxury Real Estate",
    subhead:
      "Guard-gated Summerlin estates with Strip and Red Rock views—white-glove representation for luxury buyers and sellers with Dr. Jan Duffy.",
    imageKey: "heroLuxuryService",
    listingsTitle: "The Ridges Estates on the Market Now",
    listingsSubtitle:
      "Live luxury MLS in The Ridges—private showings and offer strategy with Dr. Jan Duffy.",
    priceMin: "1200000",
    priceMax: "6000000",
  },
  "southern-highlands": {
    eyebrow: "Search for Affordable Homes · Southern Highlands",
    h1: "Southern Highlands Real Estate",
    subhead:
      "Championship golf and guard-gated villages in southwest Las Vegas—luxury-level search across Southern Highlands price bands.",
    imageKey: "heroLuxuryService",
    listingsTitle: "Southern Highlands Homes on the Market Now",
    listingsSubtitle:
      "Live MLS in Southern Highlands—compare villages and HOA with Dr. Jan Duffy.",
    priceMin: "550000",
    priceMax: "1500000",
  },
  "north-las-vegas": {
    eyebrow: "Search for Affordable Homes · North Las Vegas",
    h1: "North Las Vegas Real Estate",
    subhead:
      "Strong entry-price inventory and new construction—affordable homes search with luxury realtor negotiation from Dr. Jan Duffy.",
    imageKey: "heroAffordable",
    listingsTitle: "Affordable North Las Vegas Homes",
    listingsSubtitle:
      "Live MLS focused on payment-fit inventory across North Las Vegas and Aliante corridors.",
    priceMin: "250000",
    priceMax: "500000",
  },
  "skye-canyon": {
    eyebrow: "Search for Affordable Homes · Skye Canyon",
    h1: "Skye Canyon Real Estate",
    subhead:
      "Northwest master-planned living with mountain views and newer floor plans—Dr. Jan Duffy maps Skye Canyon listings to your payment target.",
    imageKey: "heroNeighborhood",
    listingsTitle: "Skye Canyon Homes on the Market Now",
    listingsSubtitle:
      "Live office listings in Skye Canyon—buyer consult before you tour.",
    priceMin: "400000",
    priceMax: "800000",
  },
  "centennial-hills": {
    eyebrow: "Search for Affordable Homes · Centennial Hills",
    h1: "Centennial Hills Real Estate",
    subhead:
      "Northwest Las Vegas near parks, trails, and shopping—mid-range pricing with luxury-level buyer advocacy from Dr. Jan Duffy.",
    imageKey: "heroNeighborhood",
    listingsTitle: "Centennial Hills Homes on the Market Now",
    listingsSubtitle:
      "Live MLS in Centennial Hills—payment modeling before showings.",
    priceMin: "350000",
    priceMax: "650000",
  },
  inspirada: {
    eyebrow: "Search for Affordable Homes · Inspirada",
    h1: "Inspirada Real Estate",
    subhead:
      "Resort-style pools and newer Henderson construction—find Inspirada homes that fit your monthly comfort with Dr. Jan Duffy.",
    imageKey: "heroNeighborhood",
    listingsTitle: "Inspirada Homes on the Market Now",
    listingsSubtitle:
      "Live listings in Inspirada—tour schedules through Dr. Jan Duffy.",
    priceMin: "400000",
    priceMax: "750000",
  },
  "mountains-edge": {
    eyebrow: "Search for Affordable Homes · Mountain's Edge",
    h1: "Mountain's Edge Real Estate",
    subhead:
      "Southwest Las Vegas value corridor with parks and mountain views—affordable homes search with full-service representation.",
    imageKey: "heroAffordable",
    listingsTitle: "Mountain's Edge Homes on the Market Now",
    listingsSubtitle:
      "Live MLS in Mountain's Edge—strong payment-fit inventory for valley buyers.",
    priceMin: "350000",
    priceMax: "600000",
  },
};
