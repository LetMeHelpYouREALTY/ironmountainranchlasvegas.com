import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import Link from "next/link";
import ImrHyperlocalBand from "@/components/sections/ImrHyperlocalBand";
import {
  Phone,
  TrendingUp,
  TrendingDown,
  Home as HomeIcon,
  Calendar,
  DollarSign,
  Clock,
  BarChart3,
  ArrowRight,
} from "lucide-react";
import type { Metadata } from "next";
import PageHeroImage from "@/components/sections/PageHeroImage";
import { marketStats } from "@/lib/site-config";
import { AREA_MARKET } from "@/lib/area-market";

const AREA_ROWS = ["iron-mountain-ranch", "centennial-hills", "skye-canyon", "north-las-vegas", "summerlin", "henderson"];

export const metadata: Metadata = {
  alternates: { canonical: "/market-update" },
  title: "Iron Mountain Ranch & Las Vegas Market Update | Homes by Dr. Jan Duffy",
  description:
    "November 2026 Iron Mountain Ranch and Las Vegas Valley market update: Las Vegas REALTORS® valley figures, Rechat sales for 89131 and nearby areas, and the latest mortgage rate. Call (702) 500-1955.",
  keywords: [
    "Iron Mountain Ranch market update",
    "89131 housing market",
    "Homes by Dr. Jan Duffy Las Vegas market update",
    "Las Vegas real estate market",
    "Las Vegas home prices",
  ],
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "NewsArticle",
  headline: "Iron Mountain Ranch & Las Vegas Market Update - November 2026",
  description:
    "Monthly market update from Homes by Dr. Jan Duffy covering Iron Mountain Ranch and Las Vegas Valley sales, with sources.",
  datePublished: "2026-01-20",
  dateModified: "2026-12-26",
  author: {
    "@type": "Person",
    name: "Dr. Jan Duffy",
    jobTitle: "REALTOR®",
    worksFor: {
      "@type": "RealEstateAgent",
      name: "Iron Mountain Ranch | Homes by Dr. Jan Duffy",
    },
  },
  publisher: {
    "@type": "Organization",
    name: "Iron Mountain Ranch | Homes by Dr. Jan Duffy",
    url: "https://www.ironmountainranchlasvegas.com",
  },
};

export default function MarketUpdatePage() {
  const lv = marketStats.lasVegas;
  const imr = marketStats.ironMountainRanch;
  const rate = marketStats.mortgage;
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Breadcrumb */}
          <div className="max-w-4xl mx-auto mb-6">
            <nav className="text-sm text-slate-500">
              <Link href="/" className="hover:text-blue-600">Home</Link>
              {" / "}
              <Link href="/market-report" className="hover:text-blue-600">Market Report</Link>
              {" / "}
              <span className="text-slate-900">Market Update</span>
            </nav>
          </div>

          {/* Header */}
          <div className="max-w-4xl mx-auto text-center mb-12">
            <div className="inline-flex items-center bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <Calendar className="h-4 w-4 mr-2" />
              November 2026 figures · updated December 26, 2026
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Iron Mountain Ranch Market Update
            </h1>
            <p className="text-xl text-slate-600">
              The latest Las Vegas Valley and Iron Mountain Ranch numbers, with sources, from{" "}
              <strong>Iron Mountain Ranch | Homes by Dr. Jan Duffy</strong>
            </p>
            <div className="flex items-center justify-center mt-6 text-slate-500 text-sm">
              <span>By Dr. Jan Duffy, REALTOR® | Homes by Dr. Jan Duffy</span>
            </div>
          </div>

          <PageHeroImage pathname="/market-update" />

          {/* Key Statistics */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold text-slate-900 mb-8 text-center">
              Las Vegas Valley, November 2026
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { icon: DollarSign, value: lv.singleFamilyMedianFormatted, label: "Single-family median", note: lv.singleFamilyYoY, down: true },
                { icon: HomeIcon, value: lv.condoMedianFormatted, label: "Condo/townhome median", note: lv.condoYoY, down: true },
                { icon: BarChart3, value: lv.singleFamilyWithoutOffers, label: "Single-family homes without offers", note: "up 10.2% from a year earlier", down: false },
                { icon: Clock, value: lv.soldWithin60Days, label: "Homes sold within 60 days", note: `${lv.condosSoldWithin60Days} of condos`, down: false },
              ].map(({ icon: Icon, value, label, note, down }) => (
                <div key={label} className="bg-white border border-slate-200 rounded-xl p-6 text-center">
                  <Icon className="h-6 w-6 text-blue-600 mx-auto mb-3" aria-hidden />
                  <div className="text-3xl font-bold text-slate-900 mb-1">{value}</div>
                  <div className="text-slate-600 text-sm mb-2">{label}</div>
                  <div className="flex items-center justify-center text-slate-500 text-xs">
                    {down ? <TrendingDown className="h-3 w-3 mr-1" /> : <TrendingUp className="h-3 w-3 mr-1" />}
                    {note}
                  </div>
                </div>
              ))}
            </div>
            <p className="text-slate-600 text-center mt-6">
              {lv.singleFamilySold} single-family homes sold. Supply reached {lv.monthsSupply}, up
              from 5 a year earlier, and {lv.cashShare} of sales were cash.
            </p>
            <p className="text-xs text-slate-500 text-center mt-2">{lv.sourceLine} (released December 8, 2026)</p>
          </section>

          {/* Iron Mountain Ranch */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Iron Mountain Ranch This Month</h2>
            <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white rounded-2xl p-8">
              <p className="text-slate-200 mb-4">
                {imr.homesSoldNov2026} Iron Mountain Ranch homes sold in November 2026, at a median of
                $474,900, and {imr.activeListingsNov2026} were listed for sale. Over the 12 months to
                November, {imr.homesSold12mo} homes sold at an average of {imr.avgSalePriceFormatted},
                about {imr.avgPricePerSqFtFormatted}, after about {imr.avgDaysOnMarket12mo} days on
                market.
              </p>
              <p className="text-slate-400 text-xs">{imr.sourceLine}. Three sales is a very small sample; use the 12-month figures for pricing context.</p>
            </div>
            <div className="mt-6 bg-slate-50 rounded-xl p-6">
              <h3 className="font-bold text-slate-900 mb-2">Mortgage rates</h3>
              <p className="text-slate-700">
                The 30-year fixed rate averaged {rate.rate30yr} the {rate.week}, up from{" "}
                {rate.priorWeek} the week before; a year ago it was {rate.yearAgo}. Source: {rate.source}.
              </p>
            </div>
          </section>

          {/* Expert Analysis */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Dr. Jan Duffy's Expert Analysis</h2>
            <div className="bg-blue-50 border-l-4 border-blue-600 rounded-r-xl p-8">
              <div className="prose prose-lg max-w-none text-slate-700">
                <p>
                  "This week's data tells an important story: <strong>the Las Vegas market is
                  finding its balance</strong>. We're seeing modest price appreciation (+1.2%),
                  healthy sales volume (+8.3%), and tightening inventory (-2.1%)—classic signs
                  of a market favoring sellers without pricing out buyers.
                </p>
                <p>
                  The drop in average days on market from 28 to 26 days signals increasing buyer
                  urgency. Combined with the list-to-sale ratio climbing to 98.2%, sellers are
                  achieving near-asking prices consistently. This is notably different from the
                  pandemic frenzy when homes routinely sold above asking—today's market rewards
                  realistic pricing while still delivering strong results.
                </p>
                <p>
                  What I'm watching closely: <strong>new listing activity</strong>. If inventory
                  continues declining while sales remain strong, we could see more competitive
                  conditions by spring. <strong>Homes by Dr. Jan Duffy</strong> buyers
                  should be prepared to move quickly on desirable properties, while sellers should
                  consider listing before the traditional spring rush creates more competition."
                </p>
              </div>
              <div className="mt-6 flex items-center">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-lg mr-4">
                  JD
                </div>
                <div>
                  <div className="font-bold text-slate-900">Dr. Jan Duffy</div>
                  <div className="text-slate-500 text-sm">
                    REALTOR® | Homes by Dr. Jan Duffy
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* What This Means */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold text-slate-900 mb-8 text-center">
              What This Means for You
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              {/* For Buyers */}
              <div className="bg-white border-2 border-green-200 rounded-xl p-8">
                <div className="flex items-center mb-4">
                  <div className="bg-green-100 p-3 rounded-full mr-4">
                    <HomeIcon className="h-6 w-6 text-green-600" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">For Buyers</h3>
                </div>
                <ul className="space-y-4 text-slate-700">
                  <li className="flex items-start">
                    <ArrowRight className="h-5 w-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>
                      <strong>More homes to choose from.</strong> Valley supply rose to nearly 7
                      months, which usually means more room to negotiate on price and repairs.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <ArrowRight className="h-5 w-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>
                      <strong>Rates moved up.</strong> At {rate.rate30yr}, get a fresh lender quote
                      before you set your budget.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <ArrowRight className="h-5 w-5 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>
                      <strong>Iron Mountain Ranch is still small.</strong> With{" "}
                      {imr.activeListingsNov2026} homes listed in November, set up instant alerts.
                    </span>
                  </li>
                </ul>
              </div>

              {/* For Sellers */}
              <div className="bg-white border-2 border-blue-200 rounded-xl p-8">
                <div className="flex items-center mb-4">
                  <div className="bg-blue-100 p-3 rounded-full mr-4">
                    <DollarSign className="h-6 w-6 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">For Sellers</h3>
                </div>
                <ul className="space-y-4 text-slate-700">
                  <li className="flex items-start">
                    <ArrowRight className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>
                      <strong>Price from recent sales.</strong> The valley median is{" "}
                      {lv.singleFamilyYoY}; pricing above recent nearby sales costs time.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <ArrowRight className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>
                      <strong>Presentation matters.</strong> With more homes for sale, buyers compare
                      more listings. Professional photos and simple repairs help.
                    </span>
                  </li>
                  <li className="flex items-start">
                    <ArrowRight className="h-5 w-5 text-blue-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>
                      <strong>Know your section.</strong> Iron Mountain Ranch sections differ in gates,
                      dues, and lots; Dr. Jan prices from sales of similar homes nearby.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Market by Area */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Nearby Areas, November 2026</h2>
            <div className="overflow-x-auto">
              <table className="w-full bg-white border border-slate-200 rounded-xl overflow-hidden">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-slate-900">Area</th>
                    <th className="px-6 py-4 text-right text-sm font-semibold text-slate-900">Price</th>
                    <th className="px-6 py-4 text-right text-sm font-semibold text-slate-900">Homes Sold (Nov)</th>
                    <th className="px-6 py-4 text-right text-sm font-semibold text-slate-900">Days on Market</th>
                    <th className="px-6 py-4 text-right text-sm font-semibold text-slate-900">Listed (Nov)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {AREA_ROWS.map((key) => {
                    const a = AREA_MARKET[key];
                    return (
                      <tr key={key}>
                        <td className="px-6 py-4 font-medium text-slate-900">{a.name}</td>
                        <td className="px-6 py-4 text-right">
                          {a.price}
                          <span className="block text-xs text-slate-500">
                            {a.basis === "twelveMonth" ? "12-month average" : "November median"}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">{a.homesSoldNov2026}</td>
                        <td className="px-6 py-4 text-right">
                          {a.daysOnMarket}
                          {a.basis === "twelveMonth" ? " (12-mo avg.)" : ""}
                        </td>
                        <td className="px-6 py-4 text-right">{a.activeListingsNov2026.toLocaleString("en-US")}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-slate-500 mt-2">
              Source: Rechat market data (all residential), each area as named in Rechat; November
              2026, with 12-month figures for Iron Mountain Ranch (December 2025 – November 2026).
            </p>
          </section>

          {/* CTA */}
          <section className="text-center bg-blue-600 text-white rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Get Personalized Market Insights
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Want to know what these trends mean for your specific situation?
              Contact Dr. Jan Duffy for a free consultation tailored to your goals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+17025001955"
                className="inline-flex items-center justify-center bg-white text-blue-600 px-8 py-4 rounded-md font-bold text-lg hover:bg-blue-50 transition-colors"
              >
                <Phone className="h-5 w-5 mr-2" />
                Call (702) 500-1955
              </a>
              <Link
                href="/home-valuation"
                className="inline-flex items-center justify-center bg-blue-500 text-white px-8 py-4 rounded-md font-bold text-lg hover:bg-blue-400 transition-colors"
              >
                Get Free Home Valuation
              </Link>
            </div>
            <p className="mt-6 text-blue-200 text-sm">
              Iron Mountain Ranch | Homes by Dr. Jan Duffy
            </p>
          </section>

          {/* Newsletter Signup */}
          <section className="mt-16 max-w-2xl mx-auto text-center">
            <h3 className="text-xl font-bold text-slate-900 mb-4">
              Get Market Updates in Your Inbox
            </h3>
            <p className="text-slate-600 mb-6">
              Get Dr. Jan's market updates for Iron Mountain Ranch and the Las Vegas Valley by email.
            </p>
            <div className="flex gap-2 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
              <button className="px-6 py-3 bg-slate-900 text-white font-semibold rounded-lg hover:bg-slate-800 transition-colors">
                Subscribe
              </button>
            </div>
            <p className="mt-3 text-xs text-slate-500">
              No spam. Unsubscribe anytime. Your data is protected.
            </p>
          </section>
        </div>
        <div className="text-center text-sm text-slate-500 mt-12">
          Last Updated: December 26, 2026 | Sources: Las Vegas REALTORS®, Rechat market data, Freddie Mac
        </div>
      </main>
      <ImrHyperlocalBand topic="general" />
      <Footer />
    </>
  );
}
