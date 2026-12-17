// Google Business Profile for Affordable Homes Las Vegas.
// Public facts match the profile shared at https://share.google/lyxgS8Xi85ucSFBuQ
// (knowledge panel kgmid /g/11kbcq98xk). Updated 2026-12-17.

export const gbpProfileUrl = "https://share.google/lyxgS8Xi85ucSFBuQ";

export const gbpDirectionsUrl =
  "https://www.google.com/maps/dir/?api=1&destination=8850%20W.%20Sunset%2C%20Suite%20200%2C%20Las%20Vegas%2C%20NV%2089148";

export const gbpMapEmbedUrl =
  "https://maps.google.com/maps?q=8850%20W%20Sunset%20Suite%20200%20Las%20Vegas%20NV%2089148&z=15&output=embed";

const WEEKDAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
] as const;

export const businessInfo = {
  name: "Affordable Homes Las Vegas",
  description:
    "Affordable Homes Las Vegas helps buyers find homes at entry-level prices across southwest Las Vegas, including Mountain's Edge, Southern Highlands, and Rhodes Ranch. Buyers compare condos, townhomes, and single-family homes by price, square footage, and HOA dues, and get guidance on Nevada down payment assistance programs through participating lenders. New-construction buyers get representation paid by the builder. Sellers get pricing built on recent nearby sales. Book a consultation or a private tour.",
  openingDate: "2013-09",
  openingDateLabel: "September 2013",
  address: {
    streetAddress: "8850 W. Sunset, Suite 200",
    addressLocality: "Las Vegas",
    addressRegion: "NV",
    postalCode: "89148",
    addressCountry: "US",
  },
  phone: {
    display: "(702) 500-1942",
    tel: "+17025001942",
    sms: "sms:+17025001942",
  },
  email: "homes@searchforaffordablehomes.com",
  url: "https://www.searchforaffordablehomes.com",
  profileUrl: gbpProfileUrl,
  kgmid: "/g/11kbcq98xk",
  license: "S.0197614.LLC",
  priceRange: "$$",
  hoursLabel: "8:00 AM–8:00 PM",
  hours: {
    opens: "08:00",
    closes: "20:00",
  },
  geo: {
    latitude: 36.0710488,
    longitude: -115.2862812,
  },
  categories: {
    primary: "Real estate agent",
    secondary: [
      "Real estate agency",
      "Real estate consultant",
      "Property management company",
    ],
  },
  serviceAreas: [
    "Nevada, USA",
    "Las Vegas, NV, USA",
    "Enterprise, NV, USA",
    "Winchester, NV, USA",
    "Clark County, NV, USA",
    "Desert Hills, NV, USA",
    "Las Vegas, NV 89134, USA",
    "Las Vegas, NV 89135, USA",
    "Las Vegas, NV 89144, USA",
    "Las Vegas, NV 89148, USA",
    "Summerlin South, NV, USA",
    "Sovana, Spring Valley, NV, USA",
    "Arden, Enterprise, NV 89139, USA",
    "Summerlin West, Las Vegas, NV, USA",
    "Rhodes Ranch, Spring Valley, NV, USA",
    "Queensridge, Las Vegas, NV 89145, USA",
    "Boulder Junction, Paradise, NV 89118, USA",
    "Mountain's Edge, Enterprise, NV 89139, USA",
    "Canyon Gate Master, Las Vegas, NV 89117, USA",
    "Southern Highlands, Enterprise, NV 89141, USA",
  ],
  specialHours: [
    { date: "2026-11-11", label: "Veterans Day" },
    { date: "2026-11-26", label: "Thanksgiving" },
    { date: "2026-11-27", label: "Black Friday" },
    { date: "2026-12-24", label: "Christmas Eve" },
    { date: "2026-12-25", label: "Christmas" },
    { date: "2026-12-31", label: "New Year's Eve" },
    { date: "2027-01-01", label: "New Year's Day" },
  ],
  services: [
    {
      name: "Entry-level home search",
      description:
        "Condos, townhomes, and single-family homes at entry-level prices across southwest Las Vegas, including Mountain's Edge, Southern Highlands, and Rhodes Ranch.",
    },
    {
      name: "Price, size, and HOA comparison",
      description:
        "Buyers compare homes by price, square footage, and HOA dues.",
    },
    {
      name: "Nevada down payment assistance guidance",
      description:
        "Guidance on Nevada down payment assistance programs through participating lenders.",
    },
    {
      name: "New-construction buyer representation",
      description:
        "New-construction buyers get representation paid by the builder.",
    },
    {
      name: "Seller pricing",
      description: "Sellers get pricing built on recent nearby sales.",
    },
    {
      name: "Consultation and private tour",
      description:
        "Book a consultation or a private tour. Online appointments are available, and an appointment is not required to visit.",
    },
  ],
  attributes: {
    fromTheBusiness: [
      "Identifies as veteran-owned",
      "Identifies as women-owned",
    ],
    accessibility: [
      "Has wheelchair accessible seating",
      "Has wheelchair accessible restroom",
      "Has wheelchair accessible parking lot",
      "Has wheelchair accessible entrance",
    ],
    amenities: ["Has gender-neutral restroom"],
    crowd: ["LGBTQ+ friendly", "Transgender safespace"],
    planning: ["Appointment not required"],
    serviceOptions: [
      "Onsite services available",
      "Offers online appointments",
    ],
  },
  languages: [
    "Arabic",
    "Mandarin",
    "Romanian",
    "Vietnamese",
    "American Sign Language",
    "Filipino",
    "English",
    "Spanish",
    "Ukrainian",
    "Russian",
  ],
  socialProfiles: [
    "https://www.linkedin.com/company/drjanduffy/",
    "https://www.facebook.com/DrJanDuffyLasVegasStrip/",
    "https://twitter.com/DrJanDuffy",
    "https://www.youtube.com/@DrDuffy",
    "https://www.pinterest.com/DrJanDuffy/",
    "https://www.instagram.com/drjanduffy/",
  ],
};

export const gbpDescription = {
  whoWeAre: businessInfo.description,
  whatWeDo:
    "Buyers compare condos, townhomes, and single-family homes by price, square footage, and HOA dues. Guidance on Nevada down payment assistance goes through participating lenders. New-construction buyers get representation paid by the builder. Sellers get pricing built on recent nearby sales.",
  whereWeServe: `The office is at 8850 W. Sunset, Suite 200, Las Vegas, NV 89148. The service area covers Nevada and these places: ${businessInfo.serviceAreas.join("; ")}. Open ${businessInfo.hoursLabel} every day. Call or text ${businessInfo.phone.display}.`,
};

export const gbpFAQs = [
  {
    question: "What is the business name on Google?",
    answer:
      "Affordable Homes Las Vegas. The primary category is Real estate agent. Additional categories are Real estate agency, Real estate consultant, and Property management company.",
  },
  {
    question: "Where is the Affordable Homes Las Vegas office?",
    answer:
      "8850 W. Sunset, Suite 200, Las Vegas, NV 89148. Call or text (702) 500-1942. The website is https://www.searchforaffordablehomes.com/.",
  },
  {
    question: "What are the business hours?",
    answer:
      "Open 8:00 AM–8:00 PM Sunday through Saturday. An appointment is not required. Closed Veterans Day (Nov 11, 2026), Thanksgiving (Nov 26, 2026), Black Friday (Nov 27, 2026), Christmas Eve (Dec 24, 2026), Christmas (Dec 25, 2026), New Year's Eve (Dec 31, 2026), and New Year's Day (Jan 1, 2027).",
  },
  {
    question: "When did Affordable Homes Las Vegas open?",
    answer: "September 2013.",
  },
  {
    question: "Which areas does this profile serve?",
    answer: `The Google Business Profile service area is ${businessInfo.serviceAreas.join(", ")}.`,
  },
  {
    question: "How do I book a consultation or a private tour?",
    answer:
      "Call or text (702) 500-1942, or book online. Online appointments are offered. An appointment is not required to visit the office at 8850 W. Sunset, Suite 200, Las Vegas, NV 89148.",
  },
  {
    question: "Where can I read reviews or leave one?",
    answer: `Reviews for Affordable Homes Las Vegas are on the Google Business Profile: ${gbpProfileUrl}`,
  },
];

export function generateOpeningHoursSpecification() {
  return WEEKDAYS.map((dayOfWeek) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek,
    opens: businessInfo.hours.opens,
    closes: businessInfo.hours.closes,
  }));
}

export function generateSpecialOpeningHoursSpecification() {
  return businessInfo.specialHours.map((closure) => ({
    "@type": "OpeningHoursSpecification",
    validFrom: closure.date,
    validThrough: closure.date,
    opens: "00:00",
    closes: "00:00",
    description: `${closure.label} — Closed`,
  }));
}

export function generateLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["RealEstateAgent", "LocalBusiness"],
    "@id": "https://www.searchforaffordablehomes.com#business",
    name: businessInfo.name,
    description: businessInfo.description,
    url: businessInfo.url,
    telephone: businessInfo.phone.tel,
    email: businessInfo.email,
    image:
      "https://www.searchforaffordablehomes.com/images/agent/dr-jan-duffy-portrait.png",
    priceRange: businessInfo.priceRange,
    foundingDate: businessInfo.openingDate,
    address: {
      "@type": "PostalAddress",
      ...businessInfo.address,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: businessInfo.geo.latitude,
      longitude: businessInfo.geo.longitude,
    },
    hasMap: gbpDirectionsUrl,
    openingHoursSpecification: generateOpeningHoursSpecification(),
    specialOpeningHoursSpecification: generateSpecialOpeningHoursSpecification(),
    areaServed: businessInfo.serviceAreas.map((area) => ({
      "@type": "Place",
      name: area,
    })),
    additionalType: businessInfo.categories.secondary,
    knowsLanguage: businessInfo.languages.map((name) => ({
      "@type": "Language",
      name,
    })),
    amenityFeature: [
      ...businessInfo.attributes.accessibility,
      ...businessInfo.attributes.amenities,
    ].map((name) => ({
      "@type": "LocationFeatureSpecification",
      name,
      value: true,
    })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Real Estate Services",
      itemListElement: businessInfo.services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.name,
          description: service.description,
        },
      })),
    },
    sameAs: [gbpProfileUrl, ...businessInfo.socialProfiles],
  };
}

export function generateFAQSchema(faqs = gbpFAQs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
