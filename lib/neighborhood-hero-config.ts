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
    eyebrow: "Affordable Homes · Summerlin",
    h1: "Summerlin Homes for Sale",
    subhead:
      "Affordable homes in Summerlin. Compare the price, the size, and the HOA fees with Dr. Jan Duffy before you tour.",
    imageKey: "summerlin",
    listingsTitle: "Summerlin Homes for Sale",
    listingsSubtitle:
      "Photos of homes currently for sale. Dr. Jan Duffy confirms the address before you tour.",
    priceMin: "350000",
    priceMax: "950000",
  },
  henderson: {
    eyebrow: "Affordable Homes · Henderson",
    h1: "Henderson Homes for Sale",
    subhead:
      "Affordable homes in Henderson. Compare the price, the size, and the HOA fees with Dr. Jan Duffy before you tour.",
    imageKey: "henderson",
    listingsTitle: "Henderson Homes for Sale",
    listingsSubtitle:
      "Photos of homes currently for sale. Dr. Jan Duffy confirms the address before you tour.",
    priceMin: "300000",
    priceMax: "750000",
  },
  "green-valley": {
    eyebrow: "Affordable Homes · Green Valley",
    h1: "Green Valley Homes for Sale",
    subhead:
      "Affordable homes in Green Valley. Compare the price, the size, and the HOA fees with Dr. Jan Duffy before you tour.",
    imageKey: "greenValley",
    listingsTitle: "Green Valley Homes for Sale",
    listingsSubtitle:
      "Photos of homes currently for sale. Dr. Jan Duffy confirms the address before you tour.",
    priceMin: "380000",
    priceMax: "750000",
  },
  "the-ridges": {
    eyebrow: "Affordable Homes · The Ridges",
    h1: "The Ridges Homes for Sale",
    subhead:
      "Affordable homes in The Ridges. Compare the price, the size, and the HOA fees with Dr. Jan Duffy before you tour.",
    imageKey: "theRidges",
    listingsTitle: "The Ridges Homes for Sale",
    listingsSubtitle:
      "Photos of homes currently for sale. Dr. Jan Duffy confirms the address before you tour.",
    priceMin: "1200000",
    priceMax: "15000000",
  },
  "southern-highlands": {
    eyebrow: "Affordable Homes · Southern Highlands",
    h1: "Southern Highlands Homes for Sale",
    subhead:
      "Affordable homes in Southern Highlands. Compare the price, the size, and the HOA fees with Dr. Jan Duffy before you tour.",
    imageKey: "southernHighlands",
    listingsTitle: "Southern Highlands Homes for Sale",
    listingsSubtitle:
      "Photos of homes currently for sale. Dr. Jan Duffy confirms the address before you tour.",
    priceMin: "500000",
    priceMax: "3000000",
  },
  "north-las-vegas": {
    eyebrow: "Affordable Homes · North Las Vegas",
    h1: "North Las Vegas Homes for Sale",
    subhead:
      "Affordable homes in North Las Vegas. Compare the price, the size, and the HOA fees with Dr. Jan Duffy before you tour.",
    imageKey: "northLasVegas",
    listingsTitle: "North Las Vegas Homes for Sale",
    listingsSubtitle:
      "Photos of homes currently for sale. Dr. Jan Duffy confirms the address before you tour.",
    priceMin: "250000",
    priceMax: "550000",
  },
  "skye-canyon": {
    eyebrow: "Affordable Homes · Skye Canyon",
    h1: "Skye Canyon Homes for Sale",
    subhead:
      "Affordable homes in Skye Canyon. Compare the price, the size, and the HOA fees with Dr. Jan Duffy before you tour.",
    imageKey: "skyeCanyon",
    listingsTitle: "Skye Canyon Homes for Sale",
    listingsSubtitle:
      "Photos of homes currently for sale. Dr. Jan Duffy confirms the address before you tour.",
    priceMin: "400000",
    priceMax: "800000",
  },
  "centennial-hills": {
    eyebrow: "Affordable Homes · Centennial Hills",
    h1: "Centennial Hills Homes for Sale",
    subhead:
      "Affordable homes in Centennial Hills. Compare the price, the size, and the HOA fees with Dr. Jan Duffy before you tour.",
    imageKey: "centennialHills",
    listingsTitle: "Centennial Hills Homes for Sale",
    listingsSubtitle:
      "Photos of homes currently for sale. Dr. Jan Duffy confirms the address before you tour.",
    priceMin: "350000",
    priceMax: "650000",
  },
  inspirada: {
    eyebrow: "Affordable Homes · Inspirada",
    h1: "Inspirada Homes for Sale",
    subhead:
      "Affordable homes in Inspirada. Compare the price, the size, and the HOA fees with Dr. Jan Duffy before you tour.",
    imageKey: "inspirada",
    listingsTitle: "Inspirada Homes for Sale",
    listingsSubtitle:
      "Photos of homes currently for sale. Dr. Jan Duffy confirms the address before you tour.",
    priceMin: "400000",
    priceMax: "750000",
  },
  "rhodes-ranch": {
    eyebrow: "Affordable Homes · Rhodes Ranch",
    h1: "Rhodes Ranch Homes for Sale",
    subhead:
      "Affordable homes in Rhodes Ranch. Compare the price, the size, and the HOA fees with Dr. Jan Duffy before you tour.",
    imageKey: "rhodesRanch",
    listingsTitle: "Rhodes Ranch Homes for Sale",
    listingsSubtitle:
      "Photos of homes currently for sale. Dr. Jan Duffy confirms the address before you tour.",
    priceMin: "",
    priceMax: "",
  },
  "spring-valley": {
    eyebrow: "Affordable Homes · Spring Valley",
    h1: "Spring Valley Homes for Sale",
    subhead:
      "Affordable homes in Spring Valley. Compare the price, the size, and the HOA fees with Dr. Jan Duffy before you tour.",
    imageKey: "heroNeighborhood",
    listingsTitle: "Spring Valley Homes for Sale",
    listingsSubtitle:
      "Photos of homes currently for sale. Dr. Jan Duffy confirms the address before you tour.",
    priceMin: "",
    priceMax: "",
  },
  enterprise: {
    eyebrow: "Affordable Homes · Enterprise",
    h1: "Enterprise Homes for Sale",
    subhead:
      "Affordable homes in Enterprise. Compare the price, the size, and the HOA fees with Dr. Jan Duffy before you tour.",
    imageKey: "mountainsEdge",
    listingsTitle: "Enterprise Homes for Sale",
    listingsSubtitle:
      "Photos of homes currently for sale. Dr. Jan Duffy confirms the address before you tour.",
    priceMin: "",
    priceMax: "",
  },
  "mountains-edge": {
    eyebrow: "Affordable Homes · Mountain's Edge",
    h1: "Mountain's Edge Homes for Sale",
    subhead:
      "Affordable homes in Mountain's Edge. Compare the price, the size, and the HOA fees with Dr. Jan Duffy before you tour.",
    imageKey: "mountainsEdge",
    listingsTitle: "Mountain's Edge Homes for Sale",
    listingsSubtitle:
      "Photos of homes currently for sale. Dr. Jan Duffy confirms the address before you tour.",
    priceMin: "350000",
    priceMax: "600000",
  },
};
