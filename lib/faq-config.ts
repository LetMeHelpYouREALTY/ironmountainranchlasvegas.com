/**
 * Domain-aware FAQ sets for Dr. Jan Duffy's real estate network.
 * Keyed by DomainConfig.pageType — each pageType gets targeted Q&A
 * that matches what real visitors on that domain are actually asking.
 */

export interface FAQ {
  question: string;
  answer: string;
}

// ─── PAGE-TYPE FAQ SETS ────────────────────────────────────────────────────

export const FAQ_BY_PAGE_TYPE: Record<string, FAQ[]> = {

  community: [
    { question: "What is the current median home price in this community?",
      answer: "Median prices shift monthly. Call/text Dr. Jan at 702-500-1955 for a live comp pull — she tracks every sale in this community and can give you a precise number within minutes." },
    { question: "How long do homes stay on the market here?",
      answer: "In November 2026, 69.2% of Las Vegas Valley homes that sold went under contract within 60 days (Las Vegas REALTORS®). Overpriced listings sit longer. Dr. Jan checks days-on-market for the specific community to help buyers spot value and sellers price right the first time." },
    { question: "Are there HOA fees in this community?",
      answer: "HOA dues vary widely by community and amenities. Dr. Jan will give you the exact HOA amount, what it covers, and any special assessments before you make an offer." },
    { question: "What new construction options are available?",
      answer: "Builder availability changes weekly. Dr. Jan works directly with on-site sales teams at all major builders — Toll Brothers, Lennar, Century, KB Home — and can alert you to new lots, spec homes, and builder incentives before they're publicly listed." },
    { question: "Can I use a buyer's agent for new construction?",
      answer: "Yes — and you should. Builder representation is free to buyers (the builder pays the commission), but an independent agent like Dr. Jan negotiates upgrades, closing costs, and contract terms that on-site sales reps won't offer on their own." },
    { question: "What schools serve this community?",
      answer: "School assignments are based on your specific address. Dr. Jan can provide the exact school district information for any home you're considering in this community." },
  ],

  luxury: [
    { question: "What defines 'luxury' in the Las Vegas real estate market?",
      answer: "In Las Vegas, luxury typically starts at $1M+ with guard-gated access, premium finishes, and resort-style amenities. The top tier — $3M+ — includes custom builds, golf-front lots, and Strip view penthouses. Dr. Jan specializes in all tiers and knows which listings offer true value vs. inflated pricing." },
    { question: "Are luxury homes in Las Vegas a good investment?",
      answer: "Past gains are no promise of future ones. In The Ridges, Rechat market data shows 56 sales at an average of $3.34 million from December 2025 through November 2026. Las Vegas luxury benefits from no state income tax, which attracts high-net-worth buyers from California, New York, and internationally — supporting long-term demand." },
    { question: "How discreet is the buying process for high-value properties?",
      answer: "Very. Dr. Jan regularly handles off-market transactions and can structure showings privately. Many luxury listings in Las Vegas never appear on the public MLS — call 702-500-1955 for confidential access." },
    { question: "What financing options exist for luxury properties?",
      answer: "Jumbo loans, portfolio lending, and cash purchases are all common in the luxury segment. Dr. Jan works with specialized luxury mortgage advisors who understand high-value transactions and can close quickly without disrupting your privacy." },
    { question: "How long do luxury homes typically take to sell?",
      answer: "Time on market varies widely at the top of the market: The Ridges averaged about 49 days on market over the 12 months to November 2026 (Rechat market data). Correct pricing from day one matters most." },
    { question: "Can I tour luxury homes without committing?",
      answer: "Absolutely. Dr. Jan arranges private, no-pressure showings at your convenience. Many luxury sellers require pre-qualification before showings — she handles that process discreetly so you can tour freely." },
  ],

  "55plus": [
    { question: "What are the age requirements for 55+ communities in Las Vegas?",
      answer: "Federal law (HUD's Housing for Older Persons Act) requires that 80% of occupied units have at least one resident who is 55+. Most Las Vegas communities enforce this strictly. Dr. Jan knows the exact rules for Sun City Summerlin, Del Webb, Trilogy, and Heritage at Stonebridge." },
    { question: "What amenities do Las Vegas 55+ communities offer?",
      answer: "Top communities offer golf courses, resort pools, fitness centers, tennis and pickleball courts, social clubs, arts studios, and on-site restaurants. Sun City Summerlin has 3 golf courses and 5 recreation centers. Heritage at Stonebridge has a 27,000 sq ft clubhouse. Dr. Jan can match your lifestyle priorities to the right community." },
    { question: "Are 55+ homes more affordable than standard neighborhoods?",
      answer: "It depends on the community, home size, and dues. Older 55+ communities such as Sun City Summerlin tend to cost less than newer ones such as Heritage at Stonebridge and Trilogy. Dr. Jan can pull recent sales for any 55+ community you are considering." },
    { question: "Can family members under 55 visit or live with me?",
      answer: "Visiting family is always welcome. Permanent residents under 55 are permitted under the 20% rule, but this varies by community. Spouses under 55 are typically allowed if the primary resident qualifies. Dr. Jan will clarify the exact rules for your target community before you purchase." },
    { question: "How is the resale market for 55+ homes?",
      answer: "Strong and growing. Baby Boomers are retiring in record numbers and Nevada's tax advantages make Las Vegas a top relocation destination. Dr. Jan has sold more Sun City Summerlin homes than any other agent and sees consistent demand — often with multiple offers on well-priced listings." },
    { question: "What's the difference between Sun City, Del Webb, and Trilogy?",
      answer: "Sun City Summerlin (built 1988–2003) is the most established — larger lots, mature landscaping, proven community culture. Del Webb communities are newer with modern floor plans. Trilogy at Sunstone is the newest, with luxury-level amenities. Dr. Jan offers a free community comparison consultation — call 702-500-1955." },
  ],

  search: [
    { question: "How current is your MLS data?",
      answer: "Dr. Jan pulls directly from the Las Vegas MLS, which updates every 15 minutes. Unlike public portals that can lag 24–72 hours, you'll see new listings, price drops, and status changes in real time when working with her directly." },
    { question: "What's the fastest way to find a home before it sells?",
      answer: "Sign up for a personalized RealScout search. Dr. Jan sets up automated alerts matched to your exact criteria — you get notified the moment a qualifying home hits the market, often before buyers using public portals even see it." },
    { question: "What is the current Las Vegas market like for buyers?",
      answer: "In November 2026 the Las Vegas Valley had nearly 7 months of single-family supply, up from 5 a year earlier, and the single-family median was $476,000, down 2.7% from a year before (Las Vegas REALTORS®). That gives buyers more room to negotiate. Dr. Jan adjusts strategy by price point and neighborhood." },
    { question: "Do I need a pre-approval before I start looking?",
      answer: "Not to start looking — but you'll need one before making an offer. Dr. Jan recommends getting pre-approved early so you're ready to move fast on good properties. She works with trusted local lenders who can turn pre-approvals around in 24 hours." },
    { question: "Are there homes available under $400K in Las Vegas?",
      answer: "Yes — the North Las Vegas and East Las Vegas submarkets have solid inventory under $400K. Condos and townhomes in Henderson and Summerlin also hit this price point. Dr. Jan will show you exactly what's available in your budget right now — call 702-500-1955." },
    { question: "How do I make a competitive offer in Las Vegas?",
      answer: "Strong pre-approval, clean contract terms, flexible close date, and realistic pricing. Dr. Jan's offer strategy — refined over 500+ transactions — consistently wins in competitive situations. She'll advise on escalation clauses, appraisal gaps, and seller concessions specific to each listing." },
  ],

  lifestyle: [
    { question: "Why are people moving from California to Las Vegas?",
      answer: "Common reasons are that Nevada has no state income tax and that Las Vegas home prices are lower than in much of California: the valley's single-family median was $476,000 in November 2026 (Las Vegas REALTORS®). Dr. Jan can compare costs for your specific move." },
    { question: "What Las Vegas neighborhoods are most popular with California relocators?",
      answer: "Many California buyers look at Summerlin, Henderson's Green Valley and MacDonald Ranch, and northwest communities such as Iron Mountain Ranch and Skye Canyon. Each differs in parks, trails, home age, and drive time to the airport. Dr. Jan compares them side by side." },
    { question: "How does the buying process work if I'm relocating from out of state?",
      answer: "Dr. Jan specializes in relocation buyers. She conducts live video tours, sends detailed neighborhood comparisons, and can represent you through the entire process remotely if needed. Most relocation clients close without ever physically visiting until moving day." },
    { question: "What do Las Vegas master-planned communities offer?",
      answer: "Most include neighborhood parks, trails, and community centers, and some add pools or clubhouses. School assignments come from the Clark County School District by address, so check zoning for any home with CCSD. Dr. Jan can list the parks and named schools near a specific home." },
    { question: "What hidden costs should I know about moving to Nevada?",
      answer: "Property taxes, HOA dues, and vehicle registration all vary by home and community. Dr. Jan gives every relocation client a cost comparison for the specific homes they are considering, using the county tax record and the HOA's own figures." },
    { question: "How fast can I close if I find the right home?",
      answer: "Cash buyers can close in 7–10 days. Financed buyers typically close in 21–30 days. Dr. Jan's network of local title companies and lenders can expedite the process significantly — important if you have a lease ending or a job start date to hit." },
  ],

  investment: [
    { question: "What are typical cap rates for Las Vegas rental properties?",
      answer: "Returns depend on the price, rent, dues, and taxes of each property, so there is no single number. Dr. Jan runs the numbers on each property you consider, using current rents and the HOA's own dues — call 702-500-1955." },
    { question: "Is Las Vegas a landlord-friendly state?",
      answer: "Very. Nevada has no rent control, relatively short eviction timelines (30–45 days for non-payment), and no state income tax on rental income. This makes it significantly more favorable than California, Oregon, or New York for rental property owners." },
    { question: "What neighborhoods have the best rental demand?",
      answer: "Henderson and Summerlin command premium rents from long-term tenants. North Las Vegas offers lower entry prices with solid cash flow. Areas near UNLV, the Medical District, and the Strip benefit from short-term rental demand. Dr. Jan maps rental comps by zip code to find the best yield-to-price ratio." },
    { question: "Should I buy a short-term or long-term rental property?",
      answer: "It depends on your time and on local rules: short-term rentals face city and county licensing rules and many HOAs ban them. Long-term rentals take less management. Dr. Jan compares both for a specific property using current rental data." },
    { question: "How do I identify undervalued investment properties?",
      answer: "Dr. Jan watches for estate sales, divorce sales, and out-of-state owners who've let properties sit. She also tracks price-per-square-foot anomalies by neighborhood. Her investor clients get off-market alerts before properties hit the public MLS." },
    { question: "What are the tax benefits of Las Vegas investment properties?",
      answer: "Depreciation, mortgage interest deduction, repair deductions, and no Nevada state income tax on rental income. Combined with 1031 exchange options for California investors moving capital to Nevada, the tax advantages are substantial. Dr. Jan works alongside your CPA to structure purchases optimally." },
  ],
};

// ─── IRON MOUNTAIN RANCH (HYPERLOCAL FOCUS) ───────────────────────────────
// Served for heyberkshire.com, ironmountainranchhomes.com, and the default
// (unmatched-domain) config. Updated December 26, 2026.
// Sales: Rechat market data, "Iron Mountain Ranch, Las Vegas Valley, Nevada", all
// residential, December 2025 – November 2026. Home count and founding year: the Iron
// Mountain Ranch Landscape Maintenance Association portal (FirstService Residential).
// Schools: CCSD school directory (November 2026) and map listings.

export const IRON_MOUNTAIN_RANCH_FAQS: FAQ[] = [
  { question: "What do homes sell for in Iron Mountain Ranch?",
    answer: "Rechat market data shows 64 Iron Mountain Ranch sales from December 2025 through November 2026, at an average of $496,700, or about $214 a square foot. Only three to eight homes sell in a typical month, so one month's median can jump around. Call/text Dr. Jan at 702-500-1955 for recent sales near a specific home." },
  { question: "Where is Iron Mountain Ranch located?",
    answer: "Iron Mountain Ranch is in northwest Las Vegas, ZIP codes 89131 and 89143, near Iron Mountain Road and N. Decatur Blvd. In a straight line it is about 2.7 miles from Floyd Lamb Park at Tule Springs, about 3.6 miles from Tule Springs Fossil Beds National Monument and about 3.9 miles from Centennial Hills Hospital (map coordinates, checked December 26, 2026)." },
  { question: "How many homes are in Iron Mountain Ranch?",
    answer: "The Iron Mountain Ranch Landscape Maintenance Association, established in 2002, covers 1,703 homes, according to the association's resident portal run by FirstService Residential." },
  { question: "Are Iron Mountain Ranch neighborhoods gated?",
    answer: "Some sections have gated streets and others do not. Dr. Jan confirms gate access for any address before you write an offer." },
  { question: "What are HOA dues in Iron Mountain Ranch?",
    answer: "Every home pays the landscape maintenance association, and many sections have their own association with separate dues, so the total differs from street to street. Get the exact amounts from the resale package: under Nevada law (NRS 116.4109) the seller must provide it, and you can cancel in writing within five days of receiving it." },
  { question: "Which schools are near Iron Mountain Ranch?",
    answer: "Clark County School District campuses within about a mile include Kitty McDonough Ward Elementary (5555 Horse Dr.), Howard Heckethorn Elementary (5150 Whispering Sands Dr.), Anthony Saville Middle (8101 N. Torrey Pines Dr.) and Shadow Ridge High (5050 Brent Ln.). Schools are assigned by address, so check zoning for a specific home with CCSD." },
  { question: "How fast do Iron Mountain Ranch homes sell?",
    answer: "Homes averaged about 45 days on market over the 12 months to November 2026, and 26 homes were listed for sale in November 2026 (Rechat market data). Across the Las Vegas Valley, 69.2% of homes sold in November 2026 went under contract within 60 days (Las Vegas REALTORS®). Call 702-500-1955." },
];

// ─── DOMAIN-SPECIFIC OVERRIDES ────────────────────────────────────────────
// For key domains where generic pageType FAQs aren't quite right

export const FAQ_DOMAIN_OVERRIDES: Record<string, FAQ[]> = {

  // Hyperlocal Iron Mountain Ranch domains + default config
  "default": IRON_MOUNTAIN_RANCH_FAQS,
  "ironmountainranchlasvegas.com": IRON_MOUNTAIN_RANCH_FAQS,
  "heyberkshire.com": IRON_MOUNTAIN_RANCH_FAQS,
  "ironmountainranchhomes.com": IRON_MOUNTAIN_RANCH_FAQS,

  "heritagestoneridgevalue.com": [
    { question: "How do I get an accurate Heritage Stonebridge home valuation?",
      answer: "Dr. Jan pulls live Heritage Stonebridge comps — every sale in the past 6 months, adjusted for upgrades, floor plan, and lot position. She does this free with no obligation. Call 702-500-1955 for your personalized valuation." },
    { question: "What's my Heritage Stonebridge home worth right now?",
      answer: "Heritage Stonebridge values shift with season and interest rates. The most accurate number comes from recent closed sales in your specific floor plan. Dr. Jan has sold more homes in this community than any other agent — she knows what buyers are paying right now." },
    { question: "How is Heritage Stonebridge priced compared to other 55+ Summerlin communities?",
      answer: "Heritage Stonebridge homes are newer than Sun City Summerlin homes and often sell for more. Dr. Jan compares recent sales in both communities for the floor plan you are considering." },
    { question: "What upgrades add the most value in Heritage Stonebridge?",
      answer: "Buyers often notice covered patios, updated kitchens, and owned (not leased) solar panels. Dr. Jan advises sellers on which upgrades to highlight and which to price-adjust around." },
    { question: "How long does it take to sell a Heritage Stonebridge home?",
      answer: "Well-priced homes sell faster; overpriced listings sit. Dr. Jan pulls recent Heritage Stonebridge days-on-market figures before setting a list price." },
    { question: "Can I sell my Heritage Stonebridge home if it has an HOA lien?",
      answer: "Yes — liens are typically resolved at closing from sale proceeds. Dr. Jan has handled HOA lien situations before and works with a title team that resolves these efficiently. Call 702-500-1955 for a confidential consultation." },
  ],

  "yourdivorcerealtor.com": [
    { question: "Can I sell my home during a divorce?",
      answer: "Yes. A divorce doesn't stop a sale — it just requires both spouses to agree or a court order. Dr. Jan handles court-ordered sales with complete discretion. She's worked with family law attorneys across Las Vegas and understands the documentation required." },
    { question: "What happens if my spouse and I disagree on the sale price?",
      answer: "Dr. Jan provides an independent, third-party CMA that both attorneys can rely on. If necessary, the court can appoint a real estate professional — Dr. Jan is experienced in this process and presents data clearly for legal proceedings." },
    { question: "How confidential is the selling process?",
      answer: "Completely. Dr. Jan does not discuss client situations with anyone outside the transaction. She can schedule showings around your schedule, handle all communication through attorneys if preferred, and structure the process to minimize stress." },
    { question: "How quickly can we close a divorce property sale?",
      answer: "Timeline depends on court requirements and financing. Cash sales can close in 10–14 days. Financed transactions close in 21–30 days. Dr. Jan coordinates with both parties' legal teams to meet court deadlines." },
    { question: "Who pays the real estate commission in a divorce sale?",
      answer: "Commission is paid from sale proceeds and split between both parties as part of the net distribution — it comes out before either party receives their share. Your attorney handles the final distribution accounting." },
    { question: "What if the home is underwater or has equity issues?",
      answer: "Dr. Jan has handled short sales, equity disputes, and contested valuations. She works with both attorneys to present accurate market data and help navigate options including short sale negotiation if needed." },
  ],

  "speedycashhomeoffers.com": [
    { question: "How fast can I get a cash offer?",
      answer: "Dr. Jan's cash buyer network can provide a preliminary offer within 24 hours of receiving basic property information. Formal written offers typically arrive within 48–72 hours. No showings, no repairs, no open houses required." },
    { question: "Is a cash offer always lower than the market price?",
      answer: "Cash offers are usually below full market value in exchange for speed and certainty. Dr. Jan also presents a traditional listing option so you can compare the net difference and make the decision that's right for your situation." },
    { question: "What types of homes qualify for a cash offer?",
      answer: "Any residential property in Las Vegas — regardless of condition, tenant situation, or title issues. Distressed properties, probate homes, inherited properties, and homes needing major repairs all qualify. Call 702-500-1955 for a no-obligation assessment." },
    { question: "Are there fees or commissions with a cash sale?",
      answer: "Dr. Jan's cash buyer program charges no seller commission. Closing costs are typically covered by the buyer. Your net proceeds are clearly stated in the offer with no surprises." },
    { question: "Can I sell if I'm behind on payments or facing foreclosure?",
      answer: "Yes — and time matters. A cash sale can close before a foreclosure completes, protecting your credit and potentially leaving you with equity proceeds. Dr. Jan has helped numerous Las Vegas homeowners avoid foreclosure through a fast, confidential sale." },
    { question: "What if I change my mind after accepting an offer?",
      answer: "You have a 3-day right of rescission under Nevada law. Dr. Jan ensures you fully understand the terms before signing and never pressures a decision." },
  ],
};

// ─── LOOKUP FUNCTION ──────────────────────────────────────────────────────

export function getFaqsForDomain(pageType: string, domain: string): FAQ[] {
  // Domain-specific override takes priority
  if (FAQ_DOMAIN_OVERRIDES[domain]) {
    return FAQ_DOMAIN_OVERRIDES[domain];
  }
  // Fall back to pageType set
  return FAQ_BY_PAGE_TYPE[pageType] ?? FAQ_BY_PAGE_TYPE["search"];
}
