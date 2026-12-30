// Site Configuration — Iron Mountain Ranch
// Public brand: Iron Mountain Ranch | Homes by Dr. Jan Duffy
// Brokerage (footer legal only): Berkshire Hathaway HomeServices Nevada Properties

export const siteConfig = {
  /** Primary site brand (hero-level, nav, titles) */
  name: "Iron Mountain Ranch",
  /** Agent byline under the site name */
  byline: "Homes by Dr. Jan Duffy",
  fullName: "Iron Mountain Ranch | Homes by Dr. Jan Duffy",
  tagline: "Homes by Dr. Jan Duffy | Northwest Las Vegas",
  /** Full brand line for titles and OG */
  brandLine: "Iron Mountain Ranch | Homes by Dr. Jan Duffy",
  brandName: "Iron Mountain Ranch",
  shortName: "IMR",
  url: "https://www.ironmountainranchlasvegas.com",
  description:
    "Iron Mountain Ranch homes for sale in northwest Las Vegas (89131 & 89143). Buy, sell, or invest with Dr. Jan Duffy — Homes by Dr. Jan Duffy.",
  /** Primary hyperlocal service area */
  primaryArea: "Iron Mountain Ranch",
  primaryAreaFull: "Iron Mountain Ranch, Las Vegas, NV 89131",
};

export const agentInfo = {
  name: "Dr. Jan Duffy",
  title: "REALTOR®",
  license: "S.0197614.LLC",
  phone: "(702) 500-1955",
  phoneFormatted: "(702) 500-1955",
  phoneTel: "tel:+17025001955",
  /** Primary contact email */
  email: "DrDuffy@IronMountainRanchLasVegas.com",
  /** Seller / listing inquiries */
  emailSales: "DrDuffySells@IronMountainRanchLasVegas.com",
  /** Legal brokerage — display only in footer attribution */
  brokerage: "Berkshire Hathaway HomeServices Nevada Properties",
};

export const officeInfo = {
  name: "Iron Mountain Ranch | Homes by Dr. Jan Duffy",
  address: {
    street: "7960 N Decatur Blvd, Suite B",
    city: "North Las Vegas",
    state: "NV",
    zip: "89085",
    full: "7960 N Decatur Blvd, Suite B, North Las Vegas, NV 89085",
  },
  // Align with GBP / lib/gbp-schema.ts for GEO entity consistency
  // Approximate pin: N Decatur Blvd & W Grand Teton Dr retail corridor
  coordinates: {
    lat: 36.305,
    lng: -115.205,
  },
  phone: "(702) 500-1955",
  phoneTel: "tel:+17025001955",
};

// Market statistics — every figure is dated and sourced. Updated December 26, 2026.
// Iron Mountain Ranch: Rechat market data, area "Iron Mountain Ranch, Las Vegas Valley,
// Nevada" (all residential), 12 months December 2025 – November 2026. A small community,
// so these are 12-month totals and averages, not a monthly median.
// Las Vegas Valley: Las Vegas REALTORS® November 2026 report (released Dec 8, 2026).
export const marketStats = {
  lastUpdated: "December 26, 2026",
  ironMountainRanch: {
    source: "Rechat market data",
    area: "Iron Mountain Ranch, Las Vegas Valley, Nevada",
    period: "December 2025 – November 2026",
    sourceLine:
      "Source: Rechat market data, Iron Mountain Ranch (all residential), December 2025 – November 2026",
    homesSold12mo: 64,
    avgSalePrice12mo: 496700,
    avgSalePriceFormatted: "$496,700",
    avgDaysOnMarket12mo: 45,
    avgPricePerSqFt12mo: 214,
    avgPricePerSqFtFormatted: "$214/sq ft",
    totalVolume12moFormatted: "$31.8 million",
    activeListingsNov2026: 26,
    newListingsNov2026: 8,
    homesSoldNov2026: 3,
    /** Iron Mountain Ranch Landscape Maintenance Association, Inc. — association portal (FirstService Residential) */
    totalHomes: "1,703",
    lmaEstablished: 2002,
    zipCodes: ["89131", "89143"],
  },
  lasVegas: {
    source: "Las Vegas REALTORS®",
    period: "November 2026",
    sourceLine: "Las Vegas Valley, November 2026 · Source: Las Vegas REALTORS®",
    singleFamilyMedian: 476000,
    singleFamilyMedianFormatted: "$476,000",
    singleFamilyYoY: "down 2.7% from a year earlier",
    condoMedianFormatted: "$263,500",
    condoYoY: "down 13.3% from a year earlier",
    singleFamilyWithoutOffers: "7,753",
    condosWithoutOffers: "2,779",
    singleFamilySold: "1,602",
    monthsSupply: "nearly 7 months",
    soldWithin60Days: "69.2%",
    condosSoldWithin60Days: "59.8%",
    cashShare: "26.7%",
  },
  mortgage: {
    source: "Freddie Mac Primary Mortgage Market Survey",
    week: "week of December 24, 2026",
    rate30yr: "7.21%",
    priorWeek: "7.15%",
    yearAgo: "6.18%",
  },
  fhaLimitClarkCounty2026: "$541,287",
};

// Agent Stats
export const agentStats = {
  servingSince: 2008,
  transactionsClosed: 500,
  volumeClosed: "$127M+",
  averageRating: 5.0,
  reviewCount: 50,
};

// Value Propositions
export const valuePropositions = {
  main: "When you work with your Iron Mountain Ranch REALTOR®, you get Iron Mountain Ranch expertise, direct access to Dr. Jan Duffy, and a client-first approach built on integrity—not a corporate pitch.",
  trust:
    "Dr. Jan Duffy focuses on Iron Mountain Ranch and northwest Las Vegas — gated villages, large lots, and live MLS comps by village.",
  expertise:
    "Licensed since 2008 · 35 years in Las Vegas with $127M+ in Dr. Duffy Group career sales, Dr. Jan Duffy combines deep Iron Mountain Ranch knowledge with direct, personal service.",
};

// Neighborhoods served — Iron Mountain Ranch is the primary hyperlocal focus
export const neighborhoods = [
  {
    name: "Iron Mountain Ranch",
    slug: "iron-mountain-ranch",
    description:
      "Northwest Las Vegas community of 1,703 homes under one landscape maintenance association, with gated streets in some sections and Gass Peak views",
    medianPrice: "$496,700 avg. sale (Rechat, Dec 2025 – Nov 2026)",
    highlights: ["Gated streets in some sections", "Neighborhood parks", "Gass Peak views", "Near Floyd Lamb Park"],
  },
  {
    name: "Summerlin",
    slug: "summerlin",
    description: "Master-planned community with parks, trails, and nearby public schools",
    medianPrice: "$472,500 (Rechat, Nov 2026)",
    highlights: ["Red Rock views", "150+ parks", "Nearby public schools", "Golf courses"],
  },
  {
    name: "Henderson",
    slug: "henderson",
    description: "Nevada's second-largest city with master-planned neighborhoods",
    medianPrice: "$472,375 (Rechat, Nov 2026)",
    highlights: ["Public crime maps", "Nearby public schools", "Lake Las Vegas", "Green Valley"],
  },
  {
    name: "Green Valley",
    slug: "green-valley",
    description: "Henderson neighborhoods with mature landscaping, golf courses and walking trails",
    medianPrice: "$415,000 (Rechat, Nov 2026)",
    highlights: ["Golf courses", "Walking trails", "Shopping", "Parks"],
  },
  {
    name: "The Ridges",
    slug: "the-ridges",
    description: "Ultra-luxury guard-gated community in Summerlin",
    medianPrice: "$3.34M avg. sale (Rechat, Dec 2025 – Nov 2026)",
    highlights: ["Celebrity homes", "Custom estates", "Bear's Best Golf", "Strip views"],
  },
  {
    name: "Southern Highlands",
    slug: "southern-highlands",
    description: "Master-planned luxury community with championship golf",
    medianPrice: "$637,500 (Rechat, Nov 2026)",
    highlights: ["Golf community", "Guard-gated", "Mountain views", "Luxury amenities"],
  },
  {
    name: "North Las Vegas",
    slug: "north-las-vegas",
    description: "Rapidly growing area with affordable new construction",
    medianPrice: "$408,000 (Rechat, Nov 2026)",
    highlights: ["New construction", "Affordable", "Growing area"],
  },
  {
    name: "Skye Canyon",
    slug: "skye-canyon",
    description: "Newer master-planned community in northwest Las Vegas",
    medianPrice: "$549,000 (Rechat, Nov 2026)",
    highlights: ["New homes", "Mountain views", "Modern amenities", "Nearby public schools"],
  },
  {
    name: "Centennial Hills",
    slug: "centennial-hills",
    description: "Northwest Las Vegas community with mountain proximity",
    medianPrice: "$470,000 (Rechat, Nov 2026)",
    highlights: ["Mountain access", "Parks", "Shopping"],
  },
  {
    name: "Inspirada",
    slug: "inspirada",
    description: "Henderson master-planned community with resort-style living",
    medianPrice: "$500,000 (Rechat, Nov 2026)",
    highlights: ["Resort pools", "Walking trails", "New construction", "Nearby public schools"],
  },
  {
    name: "Mountains Edge",
    slug: "mountains-edge",
    description: "Southwest Las Vegas master-planned community",
    medianPrice: "$482,450 (Rechat, Nov 2026)",
    highlights: ["Mountain views", "Parks", "Growing area", "Affordable luxury"],
  },
];

// Services offered
export const services = [
  {
    name: "Home Buying",
    slug: "buyers",
    description: "Expert guidance through every step of the home buying process",
    icon: "Home",
  },
  {
    name: "Home Selling",
    slug: "sellers",
    description: "Maximize your home's value with professional marketing and negotiation",
    icon: "TrendingUp",
  },
  {
    name: "Luxury Homes",
    slug: "luxury-homes",
    description: "Specialized expertise in Las Vegas luxury real estate",
    icon: "Star",
  },
  {
    name: "New Construction",
    slug: "new-construction",
    description: "Free buyer representation for new home purchases",
    icon: "Building",
  },
  {
    name: "Investment Properties",
    slug: "investment-properties",
    description: "Strategic consulting for rental and investment opportunities",
    icon: "DollarSign",
  },
  {
    name: "Relocation",
    slug: "relocation",
    description: "Comprehensive relocation assistance for moves to Las Vegas",
    icon: "Truck",
  },
  {
    name: "Home Valuation",
    slug: "home-valuation",
    description: "Free property valuations using current market data",
    icon: "Calculator",
  },
  {
    name: "Market Analysis",
    slug: "market-report",
    description: "In-depth Las Vegas real estate market insights",
    icon: "BarChart",
  },
];

// Expert quotes from Dr. Jan Duffy
export const expertQuotes = {
  ironMountainRanch: `"Iron Mountain Ranch is the best-kept secret in northwest Las Vegas. Nine villages, gated streets, big lots, and LMA dues under $200 a month — you get more square footage per dollar here than almost anywhere in the valley. With only about 28 homes on the market at a time, you need an agent watching it daily."`,
  market: `"The Las Vegas market remains strong heading into 2026. We're seeing continued demand from California relocators and remote workers, but the days of 20 offers on every listing are behind us. Buyers finally have some negotiating power."`,
  buyers: `"My job isn't just to show you houses—it's to make sure you don't overpay, that you understand what you're buying, and that you're protected through every step of the transaction."`,
  sellers: `"Pricing your home correctly from day one is the single most important factor in getting top dollar. Overpriced homes sit, and every day on market costs you money."`,
  luxury: `"Luxury buyers expect discretion, market expertise, and flawless execution. In this price range, one wrong move can cost hundreds of thousands of dollars."`,
  investment: `"Las Vegas rental yields are among the best in the country right now. But you need to know which neighborhoods are appreciating and which have peaked."`,
  relocation: `"Moving to a new city is stressful enough. I handle everything from neighborhood tours to school research to contractor referrals so you can focus on your new beginning."`,
  newConstruction: `"Builders have sales agents who work for them, not you. Having your own representation costs you nothing but can save you tens of thousands in upgrades and negotiations."`,
  valueProposition: `"When clients ask why they should choose your Iron Mountain Ranch REALTOR®, I tell them: you're getting village-by-village Iron Mountain Ranch expertise and direct access — I answer my own phone."`,
};

// Common FAQs
export const commonFAQs = {
  general: [
    {
      question: "Why should I choose your Iron Mountain Ranch REALTOR®?",
      answer:
        "Iron Mountain Ranch had 26 homes listed for sale in November 2026 and 64 sales in the 12 months to November (Rechat market data). Section-by-section comps and association knowledge protect your offer — that is what Dr. Jan tracks.",
    },
    {
      question: "What areas does Dr. Jan Duffy cover?",
      answer:
        "Dr. Jan Duffy's primary focus is Iron Mountain Ranch and the surrounding northwest Las Vegas corridor (89131 and 89143), including Centennial Hills, Providence, and Skye Canyon. She also serves all of Las Vegas, Henderson, and North Las Vegas across Las Vegas, Henderson, and North Las Vegas.",
    },
    {
      question: "How does Dr. Jan Duffy get paid?",
      answer:
        "Commission structures are negotiable. Dr. Jan Duffy offers transparent pricing and will walk you through all costs before you sign anything. For buyers, our services are typically free as commissions are paid by the seller.",
    },
    {
      question: "What is Dr. Jan Duffy's experience in Las Vegas real estate?",
      answer:
        "Dr. Jan Duffy has been licensed since 2008 · 35 years in Las Vegas, backed by $127M+ in Dr. Duffy Group career sales and 500+ satisfied clients. Her home base is Iron Mountain Ranch in northwest Las Vegas, where she tracks every sale across the community's village sections.",
    },
    {
      question: "Why work with an Iron Mountain Ranch specialist instead of a general Las Vegas agent?",
      answer:
        "Iron Mountain Ranch had 26 homes listed for sale in November 2026 (Rechat market data), spread across many village sections, some with gated streets. Knowing which sections are gated, what each association charges, how lot sizes vary, and what identical floor plans closed for recently is the difference between a fair deal and an expensive mistake.",
    },
  ],
  buying: [
    {
      question: "How long does the home buying process take in Las Vegas?",
      answer:
        "Typically 30-45 days from offer acceptance to closing. Cash purchases can close in as little as 7-14 days. The timeline depends on financing, inspections, and other contingencies.",
    },
    {
      question: "Do I need a pre-approval before looking at homes?",
      answer:
        "Yes, a pre-approval letter is essential. It shows sellers you're serious and gives you a clear budget. Dr. Jan can connect you with trusted local lenders who offer competitive rates.",
    },
    {
      question: "How much do I need for a down payment?",
      answer:
        "Down payment requirements vary: FHA loans require 3.5%, conventional loans typically 3-20%, and VA/USDA loans may require 0% down. Dr. Jan can connect you with lenders who specialize in various loan programs.",
    },
  ],
  selling: [
    {
      question: "What is my Iron Mountain Ranch home worth in today's market?",
      answer:
        "Iron Mountain Ranch homes sold for an average of $496,700 (about $214 a square foot) over the 12 months to November 2026, according to Rechat market data. Value varies by section, lot size, and floor plan, so Dr. Jan provides free valuations using recent sales near your home.",
    },
    {
      question: "How long will it take to sell my home?",
      answer:
        "In November 2026, 69.2% of Las Vegas Valley homes that sold went under contract within 60 days (Las Vegas REALTORS®). Iron Mountain Ranch homes averaged about 45 days on market over the 12 months to November 2026 (Rechat market data). Pricing is the biggest factor; overpriced homes sit longer.",
    },
    {
      question: "What do I need to do to prepare my home for sale?",
      answer:
        "Dr. Jan provides a personalized preparation checklist for every listing. Generally, decluttering, minor repairs, fresh paint, and professional photography are the highest-ROI improvements.",
    },
  ],
};
