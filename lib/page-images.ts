/**
 * Section imagery for luxury affordable-homes pages.
 * Paths are local assets under /public — mapped to content themes.
 */

export const PAGE_IMAGES = {
  heroAffordable: {
    src: "/Image/hero_bg_1.jpg",
    alt: "Las Vegas Valley home exterior — affordable homes search with Dr. Jan Duffy",
  },
  heroLuxuryService: {
    src: "/Image/hero_bg_2.jpg",
    alt: "Premium Las Vegas residence — luxury representation for value-focused buyers",
  },
  heroNeighborhood: {
    src: "/Image/hero_bg_3.jpg",
    alt: "Southern Nevada neighborhood streetscape for affordable home shoppers",
  },
  houseDetail: {
    src: "/Image/house.jpeg",
    alt: "Single-family home exterior ready for a buyer tour in Las Vegas",
  },
  mission: {
    src: "/Image/mission.webp",
    alt: "Dr. Jan Duffy client consultation focused on affordable home search",
  },
  services: {
    src: "/Image/services.webp",
    alt: "Real estate services for finding affordable homes in Las Vegas",
  },
  story: {
    src: "/Image/story.png",
    alt: "Dr. Jan Duffy Berkshire Hathaway HomeServices Nevada Properties story",
  },
  portrait: {
    src: "/images/agent/dr-jan-duffy-portrait.png",
    alt: "Dr. Jan Duffy, REALTOR® — Search for Affordable Homes Las Vegas",
  },
} as const;

export type PageImageKey = keyof typeof PAGE_IMAGES;

/** Pick a hero image by page theme */
export function heroImageForTheme(
  theme: "affordable" | "luxury" | "neighborhood" | "service" | "about",
) {
  switch (theme) {
    case "affordable":
      return PAGE_IMAGES.heroAffordable;
    case "luxury":
      return PAGE_IMAGES.heroLuxuryService;
    case "neighborhood":
      return PAGE_IMAGES.heroNeighborhood;
    case "service":
      return PAGE_IMAGES.services;
    case "about":
      return PAGE_IMAGES.story;
    default: {
      const _exhaustive: never = theme;
      return _exhaustive;
    }
  }
}
