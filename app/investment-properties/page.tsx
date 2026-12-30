import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import Link from "next/link";
import { Phone, TrendingUp, DollarSign, Building, BarChart, CheckCircle, Calculator } from "lucide-react";
import type { Metadata } from "next";
import ImrHyperlocalBand from "@/components/sections/ImrHyperlocalBand";
import PageHeroImage from "@/components/sections/PageHeroImage";

export const metadata: Metadata = {
  alternates: { canonical: "/investment-properties" },
  title: "Investment Properties Iron Mountain Ranch & Las Vegas | Homes by Dr. Jan Duffy",
  description:
    "Invest in Iron Mountain Ranch and Las Vegas real estate with Dr. Jan Duffy. Rental analysis for 89131, return calculations, 1031 exchanges. No state income tax. Call (702) 500-1955.",
  keywords: [
    "Iron Mountain Ranch investment property",
    "89131 rental property",
    "Las Vegas investment property",
    "Las Vegas rental property",
    "Nevada investment homes",
    "1031 exchange Las Vegas",
    "cash flow properties Las Vegas",
  ],
};

// Sale prices: Rechat market data (all residential), November 2026, except Iron Mountain
// Ranch (12-month average, December 2025 – November 2026). No rent, cap rate or
// appreciation figures are shown because no current source was available for them.
const investmentAreas = [
  { area: "Iron Mountain Ranch", price: "$496,700", basis: "12-mo average", sqft: "$214" },
  { area: "North Las Vegas", price: "$408,000", basis: "Nov 2026 median", sqft: "$217" },
  { area: "Centennial Hills", price: "$470,000", basis: "Nov 2026 median", sqft: "$241" },
  { area: "Henderson", price: "$472,375", basis: "Nov 2026 median", sqft: "$257" },
  { area: "Summerlin", price: "$472,500", basis: "Nov 2026 median", sqft: "$297" },
  { area: "Skye Canyon", price: "$549,000", basis: "Nov 2026 median", sqft: "$287" },
];

export default function InvestmentPropertiesPage() {
  return (
    <>
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Hero */}
          <div className="max-w-4xl mx-auto text-center mb-16">
            <div className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              Iron Mountain Ranch | Homes by Dr. Jan Duffy
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
              Iron Mountain Ranch & Las Vegas Investment Properties
            </h1>
            <p className="text-xl text-slate-600">
              No state income tax, a large rental market, and dated local sales data. Run the numbers
              on Las Vegas property with guidance from{" "}
              <strong>Homes by Dr. Jan Duffy</strong>.
            </p>
          </div>

          <PageHeroImage pathname="/investment-properties" />

          {/* Why Las Vegas */}
          <section className="mb-16 bg-slate-900 text-white rounded-2xl p-8 md:p-12 max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold mb-8 text-center">Why Invest in Las Vegas?</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center">
                <DollarSign className="h-12 w-12 text-green-400 mx-auto mb-3" />
                <h3 className="font-bold mb-1">No State Income Tax</h3>
                <p className="text-slate-400 text-sm">Keep more of your rental income</p>
              </div>
              <div className="text-center">
                <TrendingUp className="h-12 w-12 text-blue-400 mx-auto mb-3" />
                <h3 className="font-bold mb-1">Current Prices</h3>
                <p className="text-slate-400 text-sm">Valley single-family median $476,000, Nov 2026 (Las Vegas REALTORS®)</p>
              </div>
              <div className="text-center">
                <Building className="h-12 w-12 text-purple-400 mx-auto mb-3" />
                <h3 className="font-bold mb-1">Growing Population</h3>
                <p className="text-slate-400 text-sm">Constant rental demand</p>
              </div>
              <div className="text-center">
                <BarChart className="h-12 w-12 text-yellow-400 mx-auto mb-3" />
                <h3 className="font-bold mb-1">More Homes for Sale</h3>
                <p className="text-slate-400 text-sm">Nearly 7 months of supply, Nov 2026</p>
              </div>
            </div>
          </section>

          {/* Market Stats */}
          <section className="mb-16 max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Sale Prices in Investor Areas | November 2026
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full bg-white border border-slate-200 rounded-lg">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">
                      Area
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">
                      Sale Price
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">
                      Basis
                    </th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">
                      $/Sq Ft
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {investmentAreas.map((area, index) => (
                    <tr
                      key={area.area}
                      className={index % 2 === 0 ? "bg-white" : "bg-slate-50"}
                    >
                      <td className="px-6 py-4 font-medium text-slate-900">{area.area}</td>
                      <td className="px-6 py-4 text-slate-700">{area.price}</td>
                      <td className="px-6 py-4 text-slate-700">{area.basis}</td>
                      <td className="px-6 py-4 text-slate-700">{area.sqft}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-center text-slate-500 text-sm mt-4">
              Source: Rechat market data (all residential), each area as named in Rechat. Rents,
              cap rates and returns vary by property, so Dr. Jan runs them for each home you consider.
            </p>
          </section>

          {/* Expert Quote */}
          <section className="mb-16 max-w-4xl mx-auto">
            <div className="bg-slate-50 rounded-lg p-8">
              <blockquote className="text-lg text-slate-700 italic mb-4">
                "Las Vegas rental yields are among the best in the country right now. But you need
                to know which neighborhoods are appreciating and which have peaked. Not all zip
                codes perform equally—I help investors identify the properties with the best
                combination of cash flow and appreciation potential."
              </blockquote>
              <cite className="text-slate-900 font-semibold">
                — Dr. Jan Duffy, Homes by Dr. Jan Duffy
              </cite>
            </div>
          </section>

          {/* Investment Services */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Investment Property Services
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                "Property identification based on your criteria",
                "Cash flow and ROI analysis",
                "Neighborhood appreciation research",
                "Rental market comparisons",
                "1031 exchange coordination",
                "Property management referrals",
                "Multi-family opportunity sourcing",
                "Fix-and-flip opportunity identification",
                "Portfolio building strategy",
                "Out-of-state investor support",
              ].map((service) => (
                <div key={service} className="flex items-center bg-white p-4 rounded-lg border border-slate-200">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-slate-700">{service}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Investment Types */}
          <section className="mb-16 bg-blue-600 text-white rounded-2xl p-8 md:p-12 max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold mb-8 text-center">
              Investment Strategies We Support
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-blue-700 rounded-lg p-6">
                <h3 className="font-bold text-lg mb-2">Buy & Hold Rentals</h3>
                <p className="text-blue-200 text-sm">
                  Long-term wealth building through rental income and appreciation. Ideal for
                  passive investors seeking steady cash flow.
                </p>
              </div>
              <div className="bg-blue-700 rounded-lg p-6">
                <h3 className="font-bold text-lg mb-2">Fix & Flip</h3>
                <p className="text-blue-200 text-sm">
                  Value-add opportunities for active investors. We identify underpriced properties
                  with renovation potential.
                </p>
              </div>
              <div className="bg-blue-700 rounded-lg p-6">
                <h3 className="font-bold text-lg mb-2">Short-Term Rentals</h3>
                <p className="text-blue-200 text-sm">
                  Vacation rental opportunities in tourist-friendly areas. Higher yields with
                  active management.
                </p>
              </div>
            </div>
          </section>

          {/* Detailed Investment Analysis */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Understanding Las Vegas Investment Metrics
            </h2>
            <div className="prose prose-lg max-w-none text-slate-700 mb-8">
              <p>
                Successful real estate investing requires understanding key metrics and how they apply
                to the Las Vegas market specifically. Dr. Jan Duffy provides detailed analysis on every
                property, helping you make data-driven decisions rather than emotional ones.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white border border-slate-200 rounded-xl p-6">
                <Calculator className="h-8 w-8 text-blue-600 mb-4" />
                <h3 className="font-bold text-lg text-slate-900 mb-2">Cap Rate (Capitalization Rate)</h3>
                <p className="text-slate-600 text-sm mb-4">
                  Net Operating Income ÷ Property Value. Compare cap rates on the same basis (same
                  expenses counted) before comparing two properties.
                </p>
                <div className="bg-slate-50 rounded p-3 text-sm">
                  <strong>Hypothetical example:</strong> $20,000 net operating income ÷ $500,000 price = 4% cap rate
                </div>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-6">
                <TrendingUp className="h-8 w-8 text-green-600 mb-4" />
                <h3 className="font-bold text-lg text-slate-900 mb-2">Cash-on-Cash Return</h3>
                <p className="text-slate-600 text-sm mb-4">
                  Annual cash flow ÷ Cash invested. Financing changes this number a lot: at a 7.21%
                  30-year rate (Freddie Mac, week of Dec 24, 2026), leverage can lower cash flow.
                </p>
                <div className="bg-slate-50 rounded p-3 text-sm">
                  <strong>Hypothetical example:</strong> $4,800 a year of cash flow ÷ $120,000 invested = 4% cash-on-cash
                </div>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-6">
                <BarChart className="h-8 w-8 text-purple-600 mb-4" />
                <h3 className="font-bold text-lg text-slate-900 mb-2">Total Return</h3>
                <p className="text-slate-600 text-sm mb-4">
                  Cash flow + appreciation + loan paydown + tax benefits. Appreciation is never
                  guaranteed: the valley single-family median was down 2.7% from a year earlier in
                  November 2026 (Las Vegas REALTORS®).
                </p>
                <div className="bg-slate-50 rounded p-3 text-sm">
                  <strong>Note:</strong> Tax benefits include depreciation, mortgage interest, and expense deductions
                </div>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-6">
                <DollarSign className="h-8 w-8 text-amber-600 mb-4" />
                <h3 className="font-bold text-lg text-slate-900 mb-2">Price-to-Rent Ratio</h3>
                <p className="text-slate-600 text-sm mb-4">
                  Property price ÷ Annual rent. A lower ratio means rent covers more of the price.
                </p>
                <div className="bg-slate-50 rounded p-3 text-sm">
                  <strong>Hypothetical example:</strong> $400,000 ÷ $24,000 a year = ratio of 16.7
                </div>
              </div>
            </div>
          </section>

          {/* Neighborhood Deep Dives */}
          <section className="mb-16 bg-slate-50 rounded-2xl p-8 md:p-12 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Las Vegas Investment Neighborhoods: Deep Dive
            </h2>
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6">
                <h3 className="font-bold text-xl text-slate-900 mb-2">North Las Vegas</h3>
                <p className="text-slate-600 mb-4">
                  <strong>Lower entry prices.</strong> November 2026 median sale price $408,000 (Rechat
                  market data). Employers such as Amazon and Fanatics have distribution sites here.
                  Check CCSD zoning for any address.
                </p>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div><span className="font-medium">Homes sold:</span> 133 in Nov 2026</div>
                  <div><span className="font-medium">Days on market:</span> 35</div>
                  <div><span className="font-medium">Listed:</span> 974</div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-6">
                <h3 className="font-bold text-xl text-slate-900 mb-2">Henderson</h3>
                <p className="text-slate-600 mb-4">
                  <strong>Wide range of homes.</strong> November 2026 median sale price $472,375, down
                  6.5% from a year earlier (Rechat market data). Check HOA rules on leasing before you buy.
                </p>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div><span className="font-medium">Homes sold:</span> 238 in Nov 2026</div>
                  <div><span className="font-medium">Days on market:</span> 37</div>
                  <div><span className="font-medium">Listed:</span> 2,089</div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-6">
                <h3 className="font-bold text-xl text-slate-900 mb-2">Summerlin</h3>
                <p className="text-slate-600 mb-4">
                  <strong>Higher price per square foot.</strong> November 2026 median sale price $472,500
                  at about $297 a square foot (Rechat market data, area labeled Summerlin). Many villages
                  have their own HOA leasing rules.
                </p>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div><span className="font-medium">Homes sold:</span> 61 in Nov 2026</div>
                  <div><span className="font-medium">Days on market:</span> 40</div>
                  <div><span className="font-medium">Listed:</span> 417</div>
                </div>
              </div>
            </div>
          </section>

          {/* 1031 Exchange Section */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              1031 Exchanges in Las Vegas
            </h2>
            <div className="bg-white border border-slate-200 rounded-xl p-8">
              <p className="text-slate-700 mb-6">
                A 1031 exchange lets you defer capital gains taxes by reinvesting proceeds from
                a sold investment property into a "like-kind" replacement property. Las Vegas is a
                popular destination for 1031 exchanges due to no state income tax, strong cash flow,
                and appreciation potential.
              </p>
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <h3 className="font-bold text-slate-900 mb-3">Key Deadlines</h3>
                  <ul className="space-y-2 text-slate-700">
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      <div><strong>45 days:</strong> Identify replacement properties</div>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      <div><strong>180 days:</strong> Close on replacement property</div>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      <div><strong>Day 1:</strong> Begin with qualified intermediary</div>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-3">Why Las Vegas for 1031s?</h3>
                  <ul className="space-y-2 text-slate-700">
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                      <div>No state income tax on rental income</div>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                      <div>Large resale market with dated public sales data</div>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                      <div>Excellent cash flow in most neighborhoods</div>
                    </li>
                  </ul>
                </div>
              </div>
              <p className="text-slate-600 text-sm">
                Dr. Jan works with qualified intermediaries and can help identify replacement properties
                within the 45-day window—especially useful for clients exchanging into or out of Las Vegas.
              </p>
            </div>
          </section>

          {/* FAQ */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Investment Property FAQs
            </h2>
            <div className="space-y-4">
              {[
                {
                  q: "What returns can I expect from Las Vegas rental property?",
                  a: "Returns depend on the price, rent, HOA dues, taxes and financing of each property, so no typical figure is a reliable guide. Dr. Jan provides a detailed return analysis on any property you're considering.",
                },
                {
                  q: "Do you help out-of-state investors?",
                  a: "Yes! Many of Dr. Jan's investment clients are out-of-state buyers. She provides video tours, detailed market analysis, and coordinates with property managers so you can invest remotely with confidence.",
                },
                {
                  q: "Can you help with 1031 exchanges?",
                  a: "Absolutely. Dr. Jan works with qualified intermediaries and can help identify replacement properties within the 45-day identification window for exchanges into or out of Las Vegas.",
                },
                {
                  q: "What's the best area for investment properties?",
                  a: "It depends on your strategy, budget, and each HOA's leasing rules. North Las Vegas had a lower median sale price than Summerlin or Henderson in November 2026 (Rechat market data). Dr. Jan analyzes your goals to recommend the right areas.",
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
          <section className="text-center bg-slate-900 text-white rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Invest in Las Vegas?
            </h2>
            <p className="text-xl text-slate-300 mb-8">
              Get expert guidance on Las Vegas investment properties from Dr. Jan Duffy and
              Homes by Dr. Jan Duffy.
            </p>
            <a
              href="tel:+17025001955"
              className="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-md font-bold text-lg transition-colors"
            >
              <Phone className="h-5 w-5 mr-2" />
              Call (702) 500-1955
            </a>
            <p className="mt-4 text-slate-400 text-sm">
              Iron Mountain Ranch | Homes by Dr. Jan Duffy
            </p>
          </section>
        </div>

        {/* Last Updated */}
        <div className="text-center text-sm text-slate-500 mt-8">Last Updated: December 26, 2026</div>
      </main>
      <ImrHyperlocalBand topic="invest" />
      <Footer />
    </>
  );
}
