/**
 * Section photography for Search for Affordable Homes.
 * Generated Las Vegas scenes matched to page headings. No stock library photos.
 * Dr. Jan Duffy's portrait stays the real headshot.
 */

export const PAGE_IMAGES = {
  heroAffordable: {
    src: "/images/places/hero-affordable-las-vegas.jpg",
    alt: "Southwest Las Vegas stucco homes with desert yards and mountains, for affordable home search",
  },
  heroLuxuryService: {
    src: "/images/places/hero-luxury-las-vegas.jpg",
    alt: "Las Vegas desert-stone estate at dusk with a pool and distant city lights",
  },
  heroNeighborhood: {
    src: "/images/places/hero-neighborhood-las-vegas.jpg",
    alt: "Master-planned Las Vegas street of stucco homes, palms, and desert landscaping",
  },
  houseDetail: {
    src: "/images/places/house-entry-level.jpg",
    alt: "Beige stucco Las Vegas single-family home with a two-car garage and desert yard",
  },
  mission: {
    src: "/images/places/services-consultation.jpg",
    alt: "Las Vegas real estate meeting table with keys and a closed laptop, no people",
  },
  services: {
    src: "/images/places/showing-keys.jpg",
    alt: "House keys and a closed folder on a stone counter before a Las Vegas showing",
  },
  story: {
    src: "/images/places/office-sunset-boulevard.jpg",
    alt: "Two-story Las Vegas office building on a wide boulevard at golden hour",
  },
  portrait: {
    src: "/images/agent/dr-jan-duffy-portrait.png",
    alt: "Dr. Jan Duffy, REALTOR® — Search for Affordable Homes Las Vegas",
  },
  summerlin: {
    src: "/images/places/summerlin-red-rock.jpg",
    alt: "Summerlin homes with the Red Rock Canyon escarpment behind the rooftops",
  },
  henderson: {
    src: "/images/places/henderson-valley.jpg",
    alt: "Henderson valley homes with a mountain on the horizon",
  },
  greenValley: {
    src: "/images/places/green-valley-homes.jpg",
    alt: "Green Valley street of tile-roof homes beside a golf fairway",
  },
  theRidges: {
    src: "/images/places/the-ridges-estate.jpg",
    alt: "Hillside Las Vegas estate above the valley at blue hour, guard gate in front",
  },
  southernHighlands: {
    src: "/images/places/southern-highlands-golf.jpg",
    alt: "Southwest Las Vegas luxury homes along a desert golf fairway",
  },
  northLasVegas: {
    src: "/images/places/north-las-vegas-homes.jpg",
    alt: "Newer two-story homes on a wide North Las Vegas street",
  },
  skyeCanyon: {
    src: "/images/places/skye-canyon-homes.jpg",
    alt: "Skye Canyon homes with the Spring Mountains behind the rooftops",
  },
  centennialHills: {
    src: "/images/places/centennial-hills-homes.jpg",
    alt: "Centennial Hills homes beside a desert trail and rocky slope",
  },
  inspirada: {
    src: "/images/places/inspirada-pool.jpg",
    alt: "Inspirada resort-style pool with newer Henderson homes beyond the water",
  },
  mountainsEdge: {
    src: "/images/places/mountains-edge-homes.jpg",
    alt: "Mountain's Edge production homes with a rugged mountain backdrop",
  },
  townhome: {
    src: "/images/places/townhome-entry.jpg",
    alt: "Las Vegas townhome with a small patio, shared drive, and one palm",
  },
  under400k: {
    src: "/images/places/under-400k-home.jpg",
    alt: "Small single-story Las Vegas house with a compact desert yard",
  },
  sellerCurb: {
    src: "/images/places/seller-curb-appeal.jpg",
    alt: "Las Vegas home with fresh desert landscaping, prepared for a sale",
  },
  newConstruction: {
    src: "/images/places/new-construction-model.jpg",
    alt: "Just-completed Las Vegas model home in a new subdivision",
  },
  valleyMarket: {
    src: "/images/places/valley-market-roofs.jpg",
    alt: "Las Vegas valley rooftops stretching toward the mountains at golden hour",
  },
  clubhouse: {
    src: "/images/places/single-story-clubhouse.jpg",
    alt: "Single-story Las Vegas homes beside a clubhouse, golf green, and walking path",
  },
  relocationView: {
    src: "/images/places/relocation-valley-view.jpg",
    alt: "Las Vegas neighborhoods and distant skyline seen from a hillside",
  },
  rentalHouse: {
    src: "/images/places/rental-house.jpg",
    alt: "Las Vegas single-family house with a gravel yard and two-car garage",
  },
  lakeLasVegas: {
    src: "/images/places/lake-las-vegas.jpg",
    alt: "Homes along Lake Las Vegas with mountains beyond the water",
  },
  golfCommunity: {
    src: "/images/places/golf-community-homes.jpg",
    alt: "Single-story Las Vegas homes along a golf fairway and palm trees",
  },
  showingKeys: {
    src: "/images/places/showing-keys.jpg",
    alt: "House keys on a stone counter before a Las Vegas home tour",
  },
  patioHome: {
    src: "/images/places/patio-home.jpg",
    alt: "Smaller single-story Las Vegas patio home with a covered patio",
  },
  luxuryKitchen: {
    src: "/images/places/luxury-kitchen.jpg",
    alt: "Las Vegas kitchen with stone counters and a window onto a desert yard",
  },
  rhodesRanch: {
    src: "/images/places/rhodes-ranch.jpg",
    alt: "Southwest Las Vegas homes around a lake and golf edge at Rhodes Ranch",
  },
  condoBalcony: {
    src: "/images/places/condo-balcony.jpg",
    alt: "Las Vegas high-rise balcony looking across the valley at dusk",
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
