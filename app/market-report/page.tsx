import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import Link from "next/link";
import { TrendingUp, TrendingDown, Home, DollarSign, Phone } from "lucide-react";
import type { Metadata } from "next";
import ImrHyperlocalBand from "@/components/sections/ImrHyperlocalBand";
import PageHeroImage from "@/components/sections/PageHeroImage";

import { marketStats } from "@/lib/site-config";
import { AREA_MARKET, AREA_MARKET_PULLED } from "@/lib/area-market";

export const metadata: Metadata = {
  alternates: { canonical: "/market-report" },
  title: "Iron Mountain Ranch & Las Vegas Market Report, November 2026 | Homes by Dr. Jan Duffy",
  description:
    "Iron Mountain Ranch home sales month by month (Rechat market data, Dec 2025 – Nov 2026) and the Las Vegas Valley November 2026 figures from Las Vegas REALTORS®.",
  keywords: [
    "Iron Mountain Ranch market report",
    "Iron Mountain Ranch home prices",
    "89131 real estate market",
    "Las Vegas real estate market November 2026",
    "Nevada housing market",
  ],
};

// Iron Mountain Ranch, Rechat market data ("Iron Mountain Ranch, Las Vegas Valley, Nevada",
// all residential). Pulled December 26, 2026. Newest month first.
const IMR_MONTHS = [
  { month: "Nov 2026", sold: 3, median: "$474,900", dom: 74, active: 26 },
  { month: "Oct 2026", sold: 4, median: "$503,500", dom: 23, active: 25 },
  { month: "Sep 2026", sold: 5, median: "$565,000", dom: 6, active: 28 },
  { month: "Aug 2026", sold: 8, median: "$454,500", dom: 36, active: 25 },
  { month: "Jul 2026", sold: 5, median: "$515,000", dom: 36, active: 21 },
  { month: "Jun 2026", sold: 5, median: "$410,000", dom: 10, active: 26 },
  { month: "May 2026", sold: 5, median: "$466,000", dom: 14, active: 27 },
  { month: "Apr 2026", sold: 4, median: "$415,000", dom: 2, active: 23 },
  { month: "Mar 2026", sold: 6, median: "$432,500", dom: 9, active: 22 },
  { month: "Feb 2026", sold: 4, median: "$410,000", dom: 9, active: 17 },
  { month: "Jan 2026", sold: 7, median: "$417,500", dom: 175, active: 19 },
  { month: "Dec 2025", sold: 8, median: "$451,000", dom: 76, active: 20 },
];

const AREA_ROWS = ["centennial-hills", "skye-canyon", "north-las-vegas", "summerlin", "henderson", "southern-highlands"];

// Report Schema
const reportSchema = {
  "@context": "https://schema.org",
  "@type": "Report",
  name: "Iron Mountain Ranch & Las Vegas Real Estate Market Report - November 2026",
  author: {
    "@type": "RealEstateAgent",
    name: "Dr. Jan Duffy",
    worksFor: "Homes by Dr. Jan Duffy",
  },
  datePublished: "2026-01-23",
  dateModified: "2026-12-26",
  about: {
    "@type": "Place",
    name: "Iron Mountain Ranch, Las Vegas, Nevada",
  },
};

export default function MarketReportPage() {
  const imr = marketStats.ironMountainRanch;
  const lv = marketStats.lasVegas;
  const rate = marketStats.mortgage;
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(reportSchema) }}
      />
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Hero Section */}
          <div className="max-w-4xl mx-auto text-center mb-16">
            <div className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              Updated {marketStats.lastUpdated}
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
              Iron Mountain Ranch &amp; Las Vegas Market Report
            </h1>
            <p className="text-xl text-slate-600">
              Month-by-month Iron Mountain Ranch sales and the latest Las Vegas Valley figures, from{" "}
              <strong>Iron Mountain Ranch | Homes by Dr. Jan Duffy</strong>.
            </p>
          </div>

          <PageHeroImage pathname="/market-report" />

          {/* Iron Mountain Ranch 12-month summary */}
          <section className="mb-10 bg-blue-600 text-white rounded-2xl p-8 md:p-12 max-w-6xl mx-auto">
            <h2 className="text-2xl font-bold mb-8 text-center">
              Iron Mountain Ranch | December 2025 – November 2026
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold mb-2">{imr.homesSold12mo}</div>
                <div className="text-blue-100 text-sm">Homes Sold</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold mb-2">{imr.avgSalePriceFormatted}</div>
                <div className="text-blue-100 text-sm">Average Sale Price</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold mb-2">{imr.avgDaysOnMarket12mo}</div>
                <div className="text-blue-100 text-sm">Average Days on Market</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold mb-2">${imr.avgPricePerSqFt12mo}</div>
                <div className="text-blue-100 text-sm">Average Price per Sq Ft</div>
              </div>
            </div>
            <p className="text-center text-blue-100 text-xs mt-6">
              {imr.sourceLine}. Averages: total sales volume ({imr.totalVolume12moFormatted}) divided
              by homes sold; days and price per square foot weighted by monthly sales.
            </p>
          </section>

          {/* Monthly table */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-slate-900 mb-4 text-center">
              Iron Mountain Ranch Month by Month
            </h2>
            <p className="text-slate-600 text-center mb-6">
              With three to eight sales a month, one unusual sale moves the median a lot. Read the
              12-month figures above for the overall picture.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full bg-white border border-slate-200 rounded-lg text-sm">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-4 py-3 text-left font-semibold text-slate-900">Month</th>
                    <th className="px-4 py-3 text-right font-semibold text-slate-900">Homes sold</th>
                    <th className="px-4 py-3 text-right font-semibold text-slate-900">Median sale price</th>
                    <th className="px-4 py-3 text-right font-semibold text-slate-900">Days on market</th>
                    <th className="px-4 py-3 text-right font-semibold text-slate-900">Listed for sale</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {IMR_MONTHS.map((m) => (
                    <tr key={m.month}>
                      <td className="px-4 py-2">{m.month}</td>
                      <td className="px-4 py-2 text-right">{m.sold}</td>
                      <td className="px-4 py-2 text-right">{m.median}</td>
                      <td className="px-4 py-2 text-right">{m.dom}</td>
                      <td className="px-4 py-2 text-right">{m.active}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-slate-500 mt-2">
              Source: Rechat market data, Iron Mountain Ranch, Las Vegas Valley, Nevada (all
              residential), pulled {AREA_MARKET_PULLED}. Rechat data comes from a third-party
              provider and can differ from MLS counts.
            </p>
            <div className="text-center mt-6">
              <Link
                href="/neighborhoods/iron-mountain-ranch"
                className="inline-block bg-blue-600 text-white px-6 py-3 rounded-md font-semibold hover:bg-blue-700 transition-colors"
              >
                Full Iron Mountain Ranch Guide
              </Link>
            </div>
          </section>

          {/* Valley overview */}
          <section className="mb-16 bg-slate-900 text-white rounded-2xl p-8 md:p-12 max-w-6xl mx-auto">
            <h2 className="text-2xl font-bold mb-8 text-center">
              Las Vegas Valley | November 2026
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-blue-400 mb-2">{lv.singleFamilyMedianFormatted}</div>
                <div className="text-slate-300 text-sm">Single-family median</div>
                <div className="flex items-center justify-center mt-1 text-slate-400 text-sm">
                  <TrendingDown className="h-4 w-4 mr-1" />
                  {lv.singleFamilyYoY}
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-blue-400 mb-2">{lv.condoMedianFormatted}</div>
                <div className="text-slate-300 text-sm">Condo/townhome median</div>
                <div className="flex items-center justify-center mt-1 text-slate-400 text-sm">
                  <TrendingDown className="h-4 w-4 mr-1" />
                  {lv.condoYoY}
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-blue-400 mb-2">{lv.singleFamilyWithoutOffers}</div>
                <div className="text-slate-300 text-sm">Single-family homes without offers</div>
                <div className="flex items-center justify-center mt-1 text-slate-400 text-sm">
                  <TrendingUp className="h-4 w-4 mr-1" />
                  up 10.2%
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-blue-400 mb-2">~7</div>
                <div className="text-slate-300 text-sm">Months of supply</div>
                <div className="flex items-center justify-center mt-1 text-slate-400 text-sm">
                  5 months a year ago
                </div>
              </div>
            </div>
            <ul className="mt-8 grid md:grid-cols-2 gap-2 text-sm text-slate-300 max-w-3xl mx-auto">
              <li>• {lv.singleFamilySold} single-family homes sold</li>
              <li>• {lv.condosWithoutOffers} condos/townhomes without offers (up 6.4%)</li>
              <li>• {lv.soldWithin60Days} of homes and {lv.condosSoldWithin60Days} of condos sold within 60 days</li>
              <li>• {lv.cashShare} of sales were cash</li>
            </ul>
            <p className="text-center text-slate-400 text-xs mt-6">{lv.sourceLine} (released December 8, 2026)</p>
          </section>

          {/* Area Breakdown */}
          <section className="mb-16 max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Nearby Areas, November 2026
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {AREA_ROWS.map((key) => {
                const item = AREA_MARKET[key];
                return (
                  <div
                    key={key}
                    className="bg-white border border-slate-200 rounded-lg p-6 hover:shadow-lg transition-shadow"
                  >
                    <h3 className="font-bold text-lg text-slate-900 mb-4">{item.name}</h3>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-slate-600">Median sale price</span>
                        <span className="font-semibold text-slate-900">{item.price}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Change from Nov 2025</span>
                        <span className="font-semibold text-slate-900">{item.priceYoY?.replace(" from November 2025", "")}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Homes sold</span>
                        <span className="font-semibold text-slate-900">{item.homesSoldNov2026}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Days on market</span>
                        <span className="font-semibold text-slate-900">{item.daysOnMarket}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            <p className="text-xs text-slate-500 mt-4 text-center">
              Source: Rechat market data, November 2026, each area as named in Rechat (all residential).
            </p>
          </section>

          {/* Expert Analysis */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Expert Market Analysis
            </h2>
            <div className="bg-slate-50 rounded-lg p-8">
              <blockquote className="text-lg text-slate-700 italic mb-6">
                "The Las Vegas market remains strong heading into 2026. We're seeing continued
                demand from California relocators and remote workers, but the days of 20 offers on
                every listing are behind us. Buyers finally have some negotiating power, while
                sellers are still achieving solid appreciation. It's a balanced market that rewards
                proper pricing and preparation."
              </blockquote>
              <cite className="text-slate-900 font-semibold">
                — Dr. Jan Duffy | Homes by Dr. Jan Duffy
              </cite>
            </div>

            <div className="mt-8 grid md:grid-cols-2 gap-6">
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-4 flex items-center">
                  <Home className="h-5 w-5 text-blue-600 mr-2" />
                  For Buyers
                </h3>
                <ul className="space-y-2 text-slate-600">
                  <li>• Valley single-family supply was nearly 7 months in November 2026, up from 5</li>
                  <li>• {lv.singleFamilyWithoutOffers} single-family homes were listed without offers</li>
                  <li>
                    • 30-year fixed rate averaged {rate.rate30yr} the {rate.week} ({rate.yearAgo} a year
                    ago; Freddie Mac)
                  </li>
                  <li>• FHA loan limit for Clark County in 2026: {marketStats.fhaLimitClarkCounty2026}</li>
                </ul>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-4 flex items-center">
                  <DollarSign className="h-5 w-5 text-green-600 mr-2" />
                  For Sellers
                </h3>
                <ul className="space-y-2 text-slate-600">
                  <li>• Valley single-family median {lv.singleFamilyMedianFormatted}, {lv.singleFamilyYoY}</li>
                  <li>• {lv.soldWithin60Days} of valley homes sold within 60 days</li>
                  <li>• Iron Mountain Ranch averaged {imr.avgDaysOnMarket12mo} days on market over 12 months</li>
                  <li>• Pricing from recent nearby sales matters more with more homes for sale</li>
                </ul>
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Market Questions We're Hearing
            </h2>
            <div className="space-y-4">
              {[
                {
                  q: "Is this a buyer's or seller's market?",
                  a: `In November 2026 the Las Vegas Valley had nearly 7 months of single-family supply, up from 5 a year earlier, and the single-family median was ${lv.singleFamilyMedianFormatted}, ${lv.singleFamilyYoY} (Las Vegas REALTORS®). More supply generally gives buyers more room to negotiate.`,
                },
                {
                  q: "How is Iron Mountain Ranch doing compared with the valley?",
                  a: `Iron Mountain Ranch had ${imr.homesSold12mo} sales at an average of ${imr.avgSalePriceFormatted} from December 2025 through November 2026, with ${imr.activeListingsNov2026} homes listed for sale in November 2026 (Rechat market data). Because so few homes sell each month, compare similar homes nearby rather than a single month's median.`,
                },
                {
                  q: "What are mortgage rates right now?",
                  a: `Freddie Mac's survey put the 30-year fixed rate at an average of ${rate.rate30yr} the ${rate.week}, up from ${rate.priorWeek} the week before and ${rate.yearAgo} a year ago. Your own rate depends on credit, down payment, and loan type, so get a quote from a lender.`,
                },
                {
                  q: "How much can I borrow with an FHA loan in Clark County?",
                  a: `The 2026 FHA loan limit for a single-family home in Clark County is ${marketStats.fhaLimitClarkCounty2026}.`,
                },
              ].map((faq, index) => (
                <div key={index} className="bg-slate-50 rounded-lg p-6">
                  <h3 className="font-bold text-slate-900 mb-2">{faq.q}</h3>
                  <p className="text-slate-600">{faq.a}</p>
                </div>
              ))}
            </div>
          </section>

          {/* CTA */}
          <section className="text-center bg-blue-600 text-white rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Get Personalized Market Insights
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Want to know what these numbers mean for your specific neighborhood or situation? Dr.
              Jan Duffy provides free market consultations.
            </p>
            <a
              href="tel:+17025001955"
              className="inline-flex items-center bg-white text-blue-600 px-8 py-4 rounded-md font-bold text-lg hover:bg-blue-50 transition-colors"
            >
              <Phone className="h-5 w-5 mr-2" />
              Call (702) 500-1955
            </a>
            <p className="mt-4 text-blue-200 text-sm">
              Iron Mountain Ranch | Homes by Dr. Jan Duffy
            </p>
          </section>
        </div>

        {/* Last Updated */}
        <div className="text-center text-sm text-slate-500 mt-8">Last Updated: December 26, 2026</div>
      </main>
      <ImrHyperlocalBand topic="general" />
      <Footer />
    </>
  );
}
