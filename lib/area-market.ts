// Area market figures from Rechat market data (third-party provider, all residential
// property types). Pulled December 26, 2026. "Area" is the name exactly as Rechat
// matched it. Monthly figures are November 2026; 12-month figures cover
// December 2025 – November 2026. The Ridges and Iron Mountain Ranch sell too few homes
// a month for a stable median, so they show 12-month averages instead.

export type AreaMarket = {
  /** Name shown on the page */
  name: string;
  /** Area name exactly as matched in Rechat */
  rechatArea: string;
  /** "monthly" = November 2026 median; "twelveMonth" = 12-month average */
  basis: "monthly" | "twelveMonth";
  price: string;
  priceLabel: string;
  /** Year-over-year change in the November median (monthly basis only) */
  priceYoY?: string;
  homesSoldNov2026: number;
  homesSold12mo: number;
  daysOnMarket: number;
  daysLabel: string;
  pricePerSqFt: string;
  activeListingsNov2026: number;
};

export const AREA_MARKET_PERIOD = "November 2026";
export const AREA_MARKET_PULLED = "December 26, 2026";

export const AREA_MARKET: Record<string, AreaMarket> = {
  "iron-mountain-ranch": {
    name: "Iron Mountain Ranch",
    rechatArea: "Iron Mountain Ranch, Las Vegas Valley, Nevada",
    basis: "twelveMonth",
    price: "$496,700",
    priceLabel: "Average sale price, 12 months",
    homesSoldNov2026: 3,
    homesSold12mo: 64,
    daysOnMarket: 45,
    daysLabel: "Average days on market, 12 months",
    pricePerSqFt: "$214",
    activeListingsNov2026: 26,
  },
  summerlin: {
    name: "Summerlin",
    rechatArea: "Summerlin, Las Vegas Valley, Nevada",
    basis: "monthly",
    price: "$472,500",
    priceLabel: "Median sale price, November 2026",
    priceYoY: "down 10.1% from November 2025",
    homesSoldNov2026: 61,
    homesSold12mo: 1108,
    daysOnMarket: 40,
    daysLabel: "Days on market, November 2026",
    pricePerSqFt: "$297",
    activeListingsNov2026: 417,
  },
  henderson: {
    name: "Henderson",
    rechatArea: "Henderson, Las Vegas Valley, Nevada",
    basis: "monthly",
    price: "$472,375",
    priceLabel: "Median sale price, November 2026",
    priceYoY: "down 6.5% from November 2025",
    homesSoldNov2026: 238,
    homesSold12mo: 4605,
    daysOnMarket: 37,
    daysLabel: "Days on market, November 2026",
    pricePerSqFt: "$257",
    activeListingsNov2026: 2089,
  },
  "green-valley": {
    name: "Green Valley",
    rechatArea: "Green Valley, Las Vegas Valley, Nevada",
    basis: "monthly",
    price: "$415,000",
    priceLabel: "Median sale price, November 2026",
    priceYoY: "down 2.9% from November 2025",
    homesSoldNov2026: 18,
    homesSold12mo: 415,
    daysOnMarket: 45,
    daysLabel: "Days on market, November 2026",
    pricePerSqFt: "$240",
    activeListingsNov2026: 171,
  },
  "the-ridges": {
    name: "The Ridges",
    rechatArea: "The Ridges, Las Vegas Valley, Nevada",
    basis: "twelveMonth",
    price: "$3.34 million",
    priceLabel: "Average sale price, 12 months",
    homesSoldNov2026: 5,
    homesSold12mo: 56,
    daysOnMarket: 49,
    daysLabel: "Average days on market, 12 months",
    pricePerSqFt: "$662",
    activeListingsNov2026: 50,
  },
  "southern-highlands": {
    name: "Southern Highlands",
    rechatArea: "Southern Highlands, Las Vegas Valley, Nevada",
    basis: "monthly",
    price: "$637,500",
    priceLabel: "Median sale price, November 2026 (10 sales)",
    priceYoY: "up 16.4% from November 2025",
    homesSoldNov2026: 10,
    homesSold12mo: 264,
    daysOnMarket: 33,
    daysLabel: "Days on market, November 2026",
    pricePerSqFt: "$249",
    activeListingsNov2026: 119,
  },
  "north-las-vegas": {
    name: "North Las Vegas",
    rechatArea: "North Las Vegas, Las Vegas Valley, Nevada",
    basis: "monthly",
    price: "$408,000",
    priceLabel: "Median sale price, November 2026",
    priceYoY: "down 4.0% from November 2025",
    homesSoldNov2026: 133,
    homesSold12mo: 2593,
    daysOnMarket: 35,
    daysLabel: "Days on market, November 2026",
    pricePerSqFt: "$217",
    activeListingsNov2026: 974,
  },
  "skye-canyon": {
    name: "Skye Canyon",
    rechatArea: "Skye Canyon",
    basis: "monthly",
    price: "$549,000",
    priceLabel: "Median sale price, November 2026",
    priceYoY: "up 4.9% from November 2025",
    homesSoldNov2026: 15,
    homesSold12mo: 317,
    daysOnMarket: 41,
    daysLabel: "Days on market, November 2026",
    pricePerSqFt: "$287",
    activeListingsNov2026: 136,
  },
  "centennial-hills": {
    name: "Centennial Hills",
    rechatArea: "Centennial Hills",
    basis: "monthly",
    price: "$470,000",
    priceLabel: "Median sale price, November 2026",
    priceYoY: "up 5.0% from November 2025",
    homesSoldNov2026: 156,
    homesSold12mo: 2684,
    daysOnMarket: 37,
    daysLabel: "Days on market, November 2026",
    pricePerSqFt: "$241",
    activeListingsNov2026: 1066,
  },
  inspirada: {
    name: "Inspirada",
    rechatArea: "Inspirada, Las Vegas Valley, Nevada",
    basis: "monthly",
    price: "$500,000",
    priceLabel: "Median sale price, November 2026",
    priceYoY: "down 14.8% from November 2025",
    homesSoldNov2026: 17,
    homesSold12mo: 335,
    daysOnMarket: 40,
    daysLabel: "Days on market, November 2026",
    pricePerSqFt: "$227",
    activeListingsNov2026: 133,
  },
  "mountains-edge": {
    name: "Mountains Edge",
    rechatArea: "Mountain's Edge, Las Vegas Valley, Nevada",
    basis: "monthly",
    price: "$482,450",
    priceLabel: "Median sale price, November 2026",
    priceYoY: "up 7.4% from November 2025",
    homesSoldNov2026: 14,
    homesSold12mo: 375,
    daysOnMarket: 38,
    daysLabel: "Days on market, November 2026",
    pricePerSqFt: "$220",
    activeListingsNov2026: 139,
  },
};

export function areaSourceLine(a: AreaMarket): string {
  return a.basis === "twelveMonth"
    ? `Source: Rechat market data, ${a.rechatArea} (all residential), December 2025 – November 2026`
    : `Source: Rechat market data, ${a.rechatArea} (all residential), November 2026; 12-month sales December 2025 – November 2026`;
}

/** One plain-language sentence for FAQ answers */
export function areaPriceSentence(a: AreaMarket): string {
  if (a.basis === "twelveMonth") {
    return `Rechat market data shows ${a.homesSold12mo} ${a.name} home sales from December 2025 through November 2026, at an average of ${a.price} (${a.pricePerSqFt} a square foot) and about ${a.daysOnMarket} days on market. ${a.activeListingsNov2026} homes were listed for sale in November 2026.`;
  }
  return `In November 2026 the median ${a.name} sale price was ${a.price}${a.priceYoY ? `, ${a.priceYoY}` : ""}, with ${a.homesSoldNov2026} homes sold, ${a.daysOnMarket} days on market and ${a.activeListingsNov2026} homes listed for sale (Rechat market data). ${a.homesSold12mo.toLocaleString("en-US")} homes sold there from December 2025 through November 2026.`;
}
