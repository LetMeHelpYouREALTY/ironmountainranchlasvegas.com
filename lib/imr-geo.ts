/**
 * Iron Mountain Ranch — shared SEO / GEO / AEO signals
 * Single source for NAP, hub URLs, dated facts, and page FAQs.
 */

import { agentInfo, marketStats, officeInfo, siteConfig } from "@/lib/site-config";
import { generateFAQSchema, type FAQItem } from "@/lib/schema";

export const IMR_HUB_PATH = "/neighborhoods/iron-mountain-ranch";
export const IMR_HUB_URL = `${siteConfig.url}${IMR_HUB_PATH}`;

export const IMR_NAP = {
  name: "Iron Mountain Ranch | Homes by Dr. Jan Duffy",
  phoneDisplay: agentInfo.phone,
  phoneTel: agentInfo.phoneTel,
  email: agentInfo.email,
  addressFull: officeInfo.address.full,
  street: officeInfo.address.street,
  city: officeInfo.address.city,
  state: officeInfo.address.state,
  zip: officeInfo.address.zip,
  license: agentInfo.license,
  siteUrl: siteConfig.url,
} as const;

const imr = marketStats.ironMountainRanch;

export const IMR_FACTS = {
  lastUpdated: marketStats.lastUpdated,
  marketPeriod: imr.period,
  marketSource: imr.sourceLine,
  totalHomes: imr.totalHomes,
  lmaEstablished: imr.lmaEstablished,
  zipCodes: imr.zipCodes.join(" & "),
  avgSalePrice: imr.avgSalePriceFormatted,
  pricePerSqFt: imr.avgPricePerSqFtFormatted,
  daysOnMarket: imr.avgDaysOnMarket12mo,
  homesSold12mo: imr.homesSold12mo,
  activeListings: imr.activeListingsNov2026,
} as const;

/** One-sentence atomic answer for AI citation / Speakable */
export const IMR_TLDR = `Iron Mountain Ranch is a northwest Las Vegas community (ZIP ${IMR_FACTS.zipCodes}) whose landscape maintenance association, established in ${IMR_FACTS.lmaEstablished}, covers ${IMR_FACTS.totalHomes} homes. Rechat market data shows ${IMR_FACTS.homesSold12mo} sales from December 2025 through November 2026 at an average of ${IMR_FACTS.avgSalePrice} (about ${IMR_FACTS.pricePerSqFt}) and about ${IMR_FACTS.daysOnMarket} days on market, with ${IMR_FACTS.activeListings} homes listed for sale in November 2026. Dr. Jan Duffy helps buyers and sellers here — call ${IMR_NAP.phoneDisplay}.`;

export type ImrGeoTopic =
  | "general"
  | "buy"
  | "sell"
  | "value"
  | "relocate"
  | "invest"
  | "luxury"
  | "new-construction"
  | "55plus"
  | "neighborhood";

const SALES_LINE = `${IMR_FACTS.homesSold12mo} sales from December 2025 through November 2026 at an average of ${IMR_FACTS.avgSalePrice} (Rechat market data)`;
const DUES_ANSWER =
  "Every home pays the Iron Mountain Ranch Landscape Maintenance Association, and many sections also have their own association with separate dues. Amounts differ by section, so get the exact figures from the resale package. Under Nevada law (NRS 116.4109) the seller must give you that package, and you can cancel in writing within five days of receiving it.";

const TOPIC_FAQS: Record<ImrGeoTopic, FAQItem[]> = {
  general: [
    {
      question: "Who is the REALTOR® for Iron Mountain Ranch Las Vegas?",
      answer: `Dr. Jan Duffy specializes in Iron Mountain Ranch (89131 & 89143). Call ${IMR_NAP.phoneDisplay} for section-by-section guidance.`,
    },
    {
      question: "What do homes sell for in Iron Mountain Ranch?",
      answer: `Rechat market data shows ${SALES_LINE}, about ${IMR_FACTS.pricePerSqFt}. Only a few homes sell each month, so a single month's median can swing widely.`,
    },
    {
      question: "Where is Iron Mountain Ranch located?",
      answer: `Iron Mountain Ranch is in northwest Las Vegas, ZIP codes ${IMR_FACTS.zipCodes}, near Iron Mountain Road and N. Decatur Blvd. Floyd Lamb Park at Tule Springs is about 2.7 miles west in a straight line.`,
    },
    {
      question: "Which schools are near Iron Mountain Ranch?",
      answer:
        "Clark County School District campuses within about a mile include Kitty McDonough Ward Elementary (5555 Horse Dr.), Howard Heckethorn Elementary (5150 Whispering Sands Dr.), Anthony Saville Middle (8101 N. Torrey Pines Dr.) and Shadow Ridge High (5050 Brent Ln.). Schools are assigned by address, so check zoning for a specific home with CCSD.",
    },
  ],
  buy: [
    {
      question: "How do I buy a home in Iron Mountain Ranch?",
      answer: `Get pre-approved, choose the sections you like (gated or open streets, lot size), and set up instant listing alerts — ${IMR_FACTS.activeListings} homes were listed for sale in November 2026. Call ${IMR_NAP.phoneDisplay}.`,
    },
    {
      question: "Are Iron Mountain Ranch neighborhoods gated?",
      answer:
        "Some sections have gated streets and others do not. Dr. Jan confirms gate access, association dues, and school zoning for any address before you offer.",
    },
    {
      question: "What are HOA dues in Iron Mountain Ranch?",
      answer: DUES_ANSWER,
    },
  ],
  sell: [
    {
      question: "How do I sell my Iron Mountain Ranch home?",
      answer: `Price from recent sales in your section, not ZIP-code averages, and market the home well. Iron Mountain Ranch homes averaged about ${IMR_FACTS.daysOnMarket} days on market over the 12 months to November 2026 (Rechat market data). Call Dr. Jan at ${IMR_NAP.phoneDisplay} for a free comparative market analysis (a CMA: a price estimate built from recent nearby sales).`,
    },
    {
      question: "What is my Iron Mountain Ranch home worth?",
      answer: `Value depends on section, lot, upgrades, and floor plan. Dr. Jan prepares a free CMA from recent Iron Mountain Ranch closed sales — call ${IMR_NAP.phoneDisplay}.`,
    },
    {
      question: "How fast do Iron Mountain Ranch homes sell?",
      answer: `About ${IMR_FACTS.daysOnMarket} days on market on average over the 12 months to November 2026, with ${IMR_FACTS.activeListings} homes listed for sale in November 2026 (Rechat market data). Individual months ranged widely because so few homes sell each month.`,
    },
  ],
  value: [
    {
      question: "How do I get an Iron Mountain Ranch home valuation?",
      answer: `Request a free CMA from Dr. Jan Duffy — adjusted for lot, upgrades, and floor plan, not an automated estimate. Call ${IMR_NAP.phoneDisplay} or use the home valuation form.`,
    },
    {
      question: "What is price per square foot in Iron Mountain Ranch?",
      answer: `About ${IMR_FACTS.pricePerSqFt} on average over the 12 months to November 2026 (Rechat market data). Lot size, views, and upgrades move a specific home above or below that.`,
    },
    {
      question: "Do automated home value estimates work for Iron Mountain Ranch?",
      answer:
        "Automated estimates often miss differences between sections and lots. A pull of recent nearby sales is more accurate for pricing or offers.",
    },
  ],
  relocate: [
    {
      question: "What is Iron Mountain Ranch like for someone moving to Las Vegas?",
      answer: `It is a northwest Las Vegas resale community of ${IMR_FACTS.totalHomes} homes with neighborhood parks, some gated sections, and Floyd Lamb Park and Tule Springs Fossil Beds National Monument a few miles away. Dr. Jan handles out-of-state moves — call ${IMR_NAP.phoneDisplay}.`,
    },
    {
      question: "What ZIP codes cover Iron Mountain Ranch?",
      answer: `${IMR_FACTS.zipCodes} in northwest Las Vegas.`,
    },
    {
      question: "How far is Iron Mountain Ranch from downtown and the airport?",
      answer:
        "In a straight line, about 10.8 miles to Fremont Street downtown and about 16.3 miles to Harry Reid International Airport (map coordinates, checked December 26, 2026). Drive times depend on route and traffic.",
    },
  ],
  invest: [
    {
      question: "Is Iron Mountain Ranch an option for a rental property?",
      answer: `It can be. Check each section's association rules on leasing first. Inventory is small (${IMR_FACTS.activeListings} homes listed in November 2026). Dr. Jan reviews rents, dues, and rules with you before you buy — call ${IMR_NAP.phoneDisplay}.`,
    },
    {
      question: "What do homes cost in Iron Mountain Ranch for investors?",
      answer: `Rechat market data shows ${SALES_LINE}.`,
    },
    {
      question: "What are the carrying costs (HOA dues) for Iron Mountain Ranch rentals?",
      answer: DUES_ANSWER,
    },
  ],
  luxury: [
    {
      question: "Are there higher-end homes in Iron Mountain Ranch?",
      answer: `Prices vary by section and lot; over the 12 months to November 2026 the average sale was ${IMR_FACTS.avgSalePrice} (Rechat market data). For guard-gated luxury, compare The Ridges in Summerlin — Dr. Jan covers both. Call ${IMR_NAP.phoneDisplay}.`,
    },
    {
      question: "What lot sizes are available in Iron Mountain Ranch?",
      answer:
        "Lot sizes vary by section, from standard tract lots to larger lots on the edges of the community. Check the county assessor record for the exact lot size of any home.",
    },
    {
      question: "Does Iron Mountain Ranch have mountain views?",
      answer:
        "Many homes look toward Gass Peak and the Sheep Range to the north. Views depend on the lot and which way the home faces.",
    },
  ],
  "new-construction": [
    {
      question: "Is there new construction in Iron Mountain Ranch?",
      answer: `Iron Mountain Ranch is a resale community; its landscape maintenance association dates to ${IMR_FACTS.lmaEstablished}. Nearby northwest options for new homes include Skye Canyon. Call ${IMR_NAP.phoneDisplay} to compare.`,
    },
    {
      question: "Should I buy resale in Iron Mountain Ranch or new nearby?",
      answer:
        "Resale often gives mature landscaping and settled streets; new builds nearby offer current floor plans and builder warranties. Dr. Jan compares both with recent sales.",
    },
    {
      question: "What is the Iron Mountain Ranch market like right now?",
      answer: `${IMR_FACTS.activeListings} homes were listed for sale in November 2026, and Rechat market data shows ${SALES_LINE}.`,
    },
  ],
  "55plus": [
    {
      question: "Is Iron Mountain Ranch a 55+ community?",
      answer: `No — Iron Mountain Ranch has no age restriction. For age-restricted 55+ communities in the northwest, ask about Sun City Aliante and Sun City Summerlin. Call ${IMR_NAP.phoneDisplay}.`,
    },
    {
      question: "Are there single-story homes in Iron Mountain Ranch?",
      answer:
        "Yes, the community has both one- and two-story homes. Dr. Jan can set up a search for single-story homes only.",
    },
    {
      question: "How does Iron Mountain Ranch compare to Sun City communities?",
      answer:
        "Iron Mountain Ranch has no age restriction and no central clubhouse; Sun City communities are age-restricted and include clubhouses and recreation centers paid for through their dues.",
    },
  ],
  neighborhood: [
    {
      question: "How does this area compare to Iron Mountain Ranch?",
      answer: `Iron Mountain Ranch (ZIP ${IMR_FACTS.zipCodes}) had ${SALES_LINE}. Compare section by section with Dr. Jan — ${IMR_NAP.phoneDisplay}.`,
    },
    {
      question: "What does a square foot cost in Iron Mountain Ranch?",
      answer: `About ${IMR_FACTS.pricePerSqFt} on average over the 12 months to November 2026 (Rechat market data). Skye Canyon and Centennial Hills are nearby alternatives.`,
    },
    {
      question: "Who should I call for Iron Mountain Ranch comps?",
      answer: `Dr. Jan Duffy, Iron Mountain Ranch REALTOR® — ${IMR_NAP.phoneDisplay} or ${IMR_HUB_URL}.`,
    },
  ],
};


export function getImrTopicFaqs(topic: ImrGeoTopic = "general"): FAQItem[] {
  return TOPIC_FAQS[topic] ?? TOPIC_FAQS.general;
}

export function getImrFaqSchema(topic: ImrGeoTopic = "general") {
  return generateFAQSchema(getImrTopicFaqs(topic));
}

export function getImrServiceSchema(serviceName: string, serviceType: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: serviceName,
    serviceType,
    provider: {
      "@type": "RealEstateAgent",
      name: IMR_NAP.name,
      telephone: "+17025001955",
      email: IMR_NAP.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: IMR_NAP.street,
        addressLocality: IMR_NAP.city,
        addressRegion: IMR_NAP.state,
        postalCode: IMR_NAP.zip,
        addressCountry: "US",
      },
      url: IMR_NAP.siteUrl,
    },
    areaServed: [
      { "@type": "Place", name: "Iron Mountain Ranch, Las Vegas, NV 89131" },
      { "@type": "Place", name: "Iron Mountain Ranch, Las Vegas, NV 89143" },
      { "@type": "Place", name: "Centennial Hills, Las Vegas, NV" },
    ],
    description: IMR_TLDR,
  };
}
