import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import SchemaScript from "@/components/SchemaScript";
import Link from "next/link";
import { Phone, Mountain, Shield, Home as HomeIcon, TrendingUp, Calculator, Search } from "lucide-react";
import type { Metadata } from "next";
import { agentInfo, officeInfo, marketStats, siteConfig } from "@/lib/site-config";
import {
  generateFAQSchema,
  generateNeighborhoodSchema,
  generateWebPageSchema,
  generateHowToSchema,
  combineSchemas,
} from "@/lib/schema";
import PageHeroImage from "@/components/sections/PageHeroImage";
import ImrNearbyAmenities from "@/components/sections/ImrNearbyAmenities";

export const metadata: Metadata = {
  title: "Iron Mountain Ranch Homes for Sale | REALTOR® Services | Las Vegas 89131",
  description:
    "Iron Mountain Ranch homes for sale in northwest Las Vegas (89131 & 89143). 1,703 homes; 64 sales averaging $496,700 in the 12 months to Nov 2026 (Rechat). Dr. Jan Duffy, (702) 500-1955.",
  keywords: [
    "Iron Mountain Ranch homes for sale",
    "Iron Mountain Ranch Las Vegas",
    "Iron Mountain Ranch realtor",
    "Iron Mountain Ranch real estate agent",
    "89131 homes for sale",
    "89143 homes for sale",
    "northwest Las Vegas gated community",
    "Centennial Hills master planned community",
  ],
  openGraph: {
    title: "Iron Mountain Ranch Homes for Sale | Dr. Jan Duffy",
    description:
      "1,703 homes in northwest Las Vegas; 64 sales at a $496,700 average, Dec 2025 – Nov 2026 (Rechat market data).",
    url: `${siteConfig.url}/neighborhoods/iron-mountain-ranch`,
    type: "website",
  },
  alternates: {
    canonical: `${siteConfig.url}/neighborhoods/iron-mountain-ranch`,
  },
};

const imr = marketStats.ironMountainRanch;

const imrFaqs = [
  {
    question: "What do homes sell for in Iron Mountain Ranch?",
    answer:
      "Rechat market data shows 64 Iron Mountain Ranch sales from December 2025 through November 2026, at an average of $496,700, or about $214 a square foot. Only three to eight homes sell in a typical month, so a single month's median can swing by $100,000 or more.",
  },
  {
    question: "Where is Iron Mountain Ranch located?",
    answer:
      "Iron Mountain Ranch is in northwest Las Vegas, ZIP codes 89131 and 89143, near Iron Mountain Road and N. Decatur Blvd. In a straight line it is about 2.7 miles from Floyd Lamb Park at Tule Springs and about 3.6 miles from Tule Springs Fossil Beds National Monument (map coordinates, checked December 26, 2026).",
  },
  {
    question: "How many homes are in Iron Mountain Ranch?",
    answer:
      "The Iron Mountain Ranch Landscape Maintenance Association, established in 2002, covers 1,703 homes, according to the association's resident portal managed by FirstService Residential.",
  },
  {
    question: "Are Iron Mountain Ranch neighborhoods gated?",
    answer:
      "Some sections have gated streets and others do not. Dr. Jan confirms gate access for a specific address before you write an offer.",
  },
  {
    question: "Does Iron Mountain Ranch have an HOA?",
    answer:
      "Yes. Every home is in the Iron Mountain Ranch Landscape Maintenance Association, which looks after shared landscaping and parks, and many sections also have their own association with separate dues. Get the exact amounts from the resale package: under Nevada law (NRS 116.4109) the seller must provide it, and you can cancel in writing within five days of receiving it.",
  },
  {
    question: "Which schools are near Iron Mountain Ranch?",
    answer:
      "Clark County School District campuses within about a mile include Kitty McDonough Ward Elementary, Howard Heckethorn Elementary, Anthony Saville Middle and Shadow Ridge High. Schools are assigned by address, so check zoning for any home with CCSD.",
  },
  {
    question: "How quickly do Iron Mountain Ranch homes sell?",
    answer:
      "About 45 days on market on average over the 12 months to November 2026, with 26 homes listed for sale in November 2026 (Rechat market data). Monthly figures ranged from 2 to 175 days because so few homes sell each month.",
  },
];

const pageUrl = `${siteConfig.url}/neighborhoods/iron-mountain-ranch`;

const imrGeoSchema = combineSchemas(
  generateWebPageSchema({
    name: "Iron Mountain Ranch Homes for Sale | REALTOR® Services",
    description:
      "Iron Mountain Ranch homes for sale in northwest Las Vegas (89131 & 89143). Dated Rechat sales figures, nearby parks and schools, and REALTOR® services from Dr. Jan Duffy.",
    url: pageUrl,
    datePublished: "2026-02-01",
    dateModified: "2026-12-26",
    speakableCssSelectors: ["#tldr", "#faq"],
  }),
  generateNeighborhoodSchema({
    name: "Iron Mountain Ranch",
    slug: "iron-mountain-ranch",
    description:
      "Iron Mountain Ranch is a northwest Las Vegas community (ZIP 89131 & 89143) of 1,703 homes under one landscape maintenance association. Rechat market data: 64 sales at an average of $496,700, December 2025 – November 2026.",
    medianPrice: imr.avgSalePriceFormatted,
    latitude: 36.3109762,
    longitude: -115.2220559,
    containedIn: "Las Vegas",
  }),
  generateFAQSchema(imrFaqs),
  generateHowToSchema({
    name: "How to buy a home in Iron Mountain Ranch",
    description:
      "Steps to buy in Iron Mountain Ranch, Las Vegas, with a REALTOR® who tracks every sale in the community.",
    totalTime: "P30D",
    steps: [
      {
        name: "Choose sections and budget",
        text: "Decide which Iron Mountain Ranch sections fit your lot, gate, and budget needs. Over the 12 months to November 2026 the average sale was $496,700 (Rechat market data).",
      },
      {
        name: "Get comps near the home",
        text: "Ask Dr. Jan Duffy for recent sales of similar homes in the same section — not a ZIP-code average. Call (702) 500-1955.",
      },
      {
        name: "Set listing alerts",
        text: "26 homes were listed for sale in November 2026 (Rechat market data), so set up instant alerts to tour new listings quickly.",
      },
      {
        name: "Tour and verify dues and schools",
        text: "Get the landscape association and section association dues from the resale package, and check school zoning for the exact address with CCSD, before offering.",
      },
      {
        name: "Write a competitive offer",
        text: "Use recent closed sales and days on market for similar homes to price and negotiate.",
      },
    ],
  }),
  {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    "@id": `${pageUrl}#agent`,
    name: "Dr. Jan Duffy - Iron Mountain Ranch Real Estate",
    url: pageUrl,
    telephone: "+17025001955",
    email: agentInfo.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: officeInfo.address.street,
      addressLocality: officeInfo.address.city,
      addressRegion: officeInfo.address.state,
      postalCode: officeInfo.address.zip,
      addressCountry: "US",
    },
    areaServed: [
      { "@type": "Place", name: "Iron Mountain Ranch, Las Vegas, NV 89131" },
      { "@type": "Place", name: "Iron Mountain Ranch, Las Vegas, NV 89143" },
      { "@type": "Place", name: "Centennial Hills, Las Vegas, NV" },
    ],
    knowsAbout: [
      "Iron Mountain Ranch homes for sale",
      "Iron Mountain Ranch home valuations",
      "Northwest Las Vegas gated communities",
    ],
  }
);

const realtorServices = [
  {
    icon: Search,
    title: "Buyer Representation in Iron Mountain Ranch",
    description:
      "Instant alerts when a home is listed anywhere in Iron Mountain Ranch. Section-by-section guidance on gates, lot sizes, association dues, and floor plans. Offer strategy built from actual closed sales, not ZIP-code averages.",
  },
  {
    icon: TrendingUp,
    title: "Listing & Selling Services",
    description:
      "Pricing from comparable Iron Mountain Ranch sales, professional photography that shows the home and its Gass Peak views, and marketing to buyers across the valley and out of state.",
  },
  {
    icon: Calculator,
    title: "Free Iron Mountain Ranch Home Valuation",
    description:
      "A comparative market analysis (CMA) — a price estimate built from recent nearby sales and adjusted for lot size, upgrades, and floor plan — not an automated estimate. No obligation.",
  },
  {
    icon: Shield,
    title: "Off-Market & Pre-Listing Access",
    description:
      "With 26 homes listed for sale in November 2026 (Rechat market data), some opportunities trade before they reach the open market. Dr. Jan's owner contacts can surface pre-listing homes for serious buyers.",
  },
];

export default function IronMountainRanchPage() {
  return (
    <>
      <SchemaScript schema={imrGeoSchema} id="imr-geo-schema" />
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Breadcrumb */}
          <div className="max-w-6xl mx-auto mb-6">
            <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
              <Link href="/" className="hover:text-blue-600">Home</Link>
              {" / "}
              <Link href="/neighborhoods" className="hover:text-blue-600">Neighborhoods</Link>
              {" / "}
              <span className="text-slate-900">Iron Mountain Ranch</span>
            </nav>
          </div>

          {/* Hero */}
          <div className="max-w-4xl mx-auto text-center mb-16">
            <div className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              Homes by Dr. Jan Duffy
            </div>
            <h1 id="tldr" className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
              Iron Mountain Ranch Homes for Sale
            </h1>
            <p className="text-xl text-slate-600">
              {imr.totalHomes} homes near Iron Mountain Road in northwest Las Vegas (89131 &amp;
              89143), with Gass Peak to the north and Floyd Lamb Park a few miles west. Dr. Jan
              Duffy tracks every listing and every sale in <strong>Iron Mountain Ranch</strong> —
              buyer representation, listing services, and free home valuations.
            </p>
          </div>

          <PageHeroImage pathname="/neighborhoods/iron-mountain-ranch" />

          {/* Market Stats — Rechat market data, 12 months */}
          <section className="mb-16 bg-slate-900 text-white rounded-2xl p-8 md:p-12 max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold mb-8 text-center">
              Iron Mountain Ranch Home Sales | 12 Months to November 2026
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400 mb-1">{imr.homesSold12mo}</div>
                <div className="text-slate-300 text-sm">Homes Sold</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400 mb-1">{imr.avgSalePriceFormatted}</div>
                <div className="text-slate-300 text-sm">Average Sale Price</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400 mb-1">{imr.avgDaysOnMarket12mo} Days</div>
                <div className="text-slate-300 text-sm">Average Days on Market</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400 mb-1">${imr.avgPricePerSqFt12mo}</div>
                <div className="text-slate-300 text-sm">Average Price per Sq Ft</div>
              </div>
            </div>
            <p className="text-center text-slate-300 text-sm mt-6">
              {imr.activeListingsNov2026} homes were listed for sale and {imr.homesSoldNov2026} sold in
              November 2026. Total sales over the 12 months: {imr.totalVolume12moFormatted}.
            </p>
            <p className="text-center text-slate-400 text-xs mt-3">
              {imr.sourceLine}. Averages are total sales volume divided by homes sold; days and price
              per square foot are weighted by monthly sales. Rechat data comes from a third-party
              provider and can differ from MLS counts.
            </p>
          </section>

          {/* REALTOR Services — the hyperfocus */}
          <section className="mb-16 max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 text-center">
              REALTOR® Services in Iron Mountain Ranch
            </h2>
            <p className="text-slate-600 text-center max-w-3xl mx-auto mb-10">
              Iron Mountain Ranch is a low-inventory community — 26 homes were listed for sale in
              November 2026 (Rechat market data). Knowing the differences between sections matters
              for both buyers and sellers. Here is exactly what Dr. Jan Duffy delivers.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              {realtorServices.map((service) => {
                const Icon = service.icon;
                return (
                  <div
                    key={service.title}
                    className="bg-white border border-slate-200 rounded-xl p-8 hover:shadow-lg hover:border-blue-300 transition-all"
                  >
                    <div className="flex items-start gap-4">
                      <div className="bg-blue-100 rounded-lg p-3 flex-shrink-0">
                        <Icon className="h-6 w-6 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-slate-900 mb-2">{service.title}</h3>
                        <p className="text-slate-600 text-sm">{service.description}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="text-center mt-8">
              <a
                href="tel:+17025001955"
                className="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-md font-bold text-lg transition-colors"
              >
                <Phone className="h-5 w-5 mr-2" />
                Call (702) 500-1955 for Iron Mountain Ranch Service
              </a>
            </div>
          </section>

          {/* Main Content */}
          <section className="mb-16 max-w-5xl mx-auto">
            <div className="prose prose-lg max-w-none text-slate-700">
              <h2 className="text-3xl font-bold text-slate-900 mb-6">
                Iron Mountain Ranch: Northwest Las Vegas Living at the Base of Gass Peak
              </h2>
              <p>
                <strong>Iron Mountain Ranch</strong> is a northwest Las Vegas resale community of{" "}
                {imr.totalHomes} homes in ZIP codes 89131 and 89143. Every home belongs to the{" "}
                <strong>Iron Mountain Ranch Landscape Maintenance Association</strong>, established in{" "}
                {imr.lmaEstablished} and managed by FirstService Residential, which looks after shared
                landscaping and parks. Many sections also have their own association, and some have
                gated streets.
              </p>
              <p>
                To the north is <strong>Gass Peak</strong> in the Las Vegas Range. A few miles west is{" "}
                <strong>Floyd Lamb Park at Tule Springs</strong>, a 680-acre City of Las Vegas park
                with fishing ponds, walking paths, horse trails, mountain bike trails and the historic
                Tule Springs Ranch, and beyond it Tule Springs Fossil Beds National Monument. Our
                northwest office is at <strong>7960 N Decatur Blvd, Suite B</strong> in the Decatur
                &amp; Grand Teton retail corridor.
              </p>
              <p>
                Dues are not one number here: the landscape association charges every home, and a
                section association may add its own amount. Under Nevada law (NRS 116.4109) the seller
                must give you the resale package with the budget and current fees, and you can cancel
                in writing within five days of receiving it.
              </p>

              {/* Community Highlights */}
              <h3 className="text-2xl font-bold text-slate-900 mt-12 mb-6">Community Highlights</h3>
              <div className="grid md:grid-cols-2 gap-8 not-prose">
                <div className="bg-slate-50 p-6 rounded-xl">
                  <div className="flex items-center mb-4">
                    <Shield className="h-8 w-8 text-blue-600 mr-3" />
                    <h4 className="font-bold text-slate-900 text-lg">Gated Sections &amp; Varied Lots</h4>
                  </div>
                  <p className="text-slate-600">
                    Some sections have gated streets; others are open. Lot sizes vary by section,
                    so check the Clark County Assessor record for the exact lot size, and the
                    association rules before planning a pool or RV parking.
                  </p>
                </div>
                <div className="bg-slate-50 p-6 rounded-xl">
                  <div className="flex items-center mb-4">
                    <Mountain className="h-8 w-8 text-blue-600 mr-3" />
                    <h4 className="font-bold text-slate-900 text-lg">Gass Peak Views &amp; Open Desert</h4>
                  </div>
                  <p className="text-slate-600">
                    Many homes look north toward Gass Peak and the Sheep Range; views depend on the
                    lot. Neighborhood parks and landscaped common areas are kept up by the landscape
                    association, and Floyd Lamb Park is about 2.7 miles away in a straight line.
                  </p>
                </div>
              </div>

              {/* Schools */}
              <h3 className="text-2xl font-bold text-slate-900 mt-12 mb-6">Schools Serving Iron Mountain Ranch</h3>
              <div className="not-prose bg-white border border-slate-200 rounded-xl p-6">
                <p className="text-slate-700 mb-4">
                  Clark County School District campuses within about a mile of the community:
                </p>
                <ul className="text-slate-700 space-y-1 mb-4">
                  <li>• Kitty McDonough Ward Elementary, 5555 Horse Dr., 89131</li>
                  <li>• Howard Heckethorn Elementary, 5150 Whispering Sands Dr., 89131</li>
                  <li>• Anthony Saville Middle School, 8101 N. Torrey Pines Dr., 89131</li>
                  <li>• Shadow Ridge High School, 5050 Brent Ln., 89131</li>
                </ul>
                <p className="text-slate-600 text-sm">
                  Schools are assigned by address and can differ between sections. Check zoning for
                  any home with CCSD before you write an offer.
                </p>
              </div>

              {/* Distances */}
              <h3 className="text-2xl font-bold text-slate-900 mt-12 mb-6">Distances from Iron Mountain Ranch</h3>
              <div className="not-prose overflow-x-auto">
                <table className="w-full bg-white border border-slate-200 rounded-lg">
                  <thead className="bg-slate-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-slate-900">Destination</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-slate-900">Straight-line distance</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    <tr><td className="px-4 py-3">Floyd Lamb Park at Tule Springs</td><td className="px-4 py-3">about 2.7 miles</td></tr>
                    <tr className="bg-slate-50"><td className="px-4 py-3">Centennial Hills Park</td><td className="px-4 py-3">about 2.7 miles</td></tr>
                    <tr><td className="px-4 py-3">Tule Springs Fossil Beds National Monument</td><td className="px-4 py-3">about 3.6 miles</td></tr>
                    <tr className="bg-slate-50"><td className="px-4 py-3">Centennial Hills Hospital</td><td className="px-4 py-3">about 3.9 miles</td></tr>
                    <tr><td className="px-4 py-3">Fremont Street, downtown Las Vegas</td><td className="px-4 py-3">about 10.8 miles</td></tr>
                    <tr className="bg-slate-50"><td className="px-4 py-3">Harry Reid International Airport</td><td className="px-4 py-3">about 16.3 miles</td></tr>
                  </tbody>
                </table>
              </div>
              <p className="text-sm text-slate-500 mt-2">
                Measured from map coordinates on December 26, 2026. Driving distances and times are
                longer and depend on route and traffic.
              </p>

              <p className="mt-8">
                Iron Mountain Ranch sold {imr.homesSold12mo} homes from December 2025 through
                November 2026 at an average of {imr.avgSalePriceFormatted}, according to Rechat market
                data, with {imr.activeListingsNov2026} homes listed for sale in November 2026. Because
                so few homes sell each month and sections price differently, both buyers and sellers
                gain from looking at recent sales of similar homes nearby — exactly what Dr. Jan Duffy
                provides on every Iron Mountain Ranch transaction.
              </p>
            </div>
          </section>

          {/* Nearby amenity map pin — retail corridor (not office NAP) */}
          <ImrNearbyAmenities />

          {/* Expert Quote */}
          <section className="mb-16 max-w-4xl mx-auto">
            <div className="bg-blue-50 border-l-4 border-blue-600 rounded-lg p-8">
              <blockquote className="text-lg text-slate-700 italic mb-4">
                &quot;Iron Mountain Ranch is the best-kept secret in northwest Las Vegas. Nine
                villages, gated streets, big lots, and LMA dues under $200 a month — you get more
                square footage per dollar here than almost anywhere in the valley. With only about
                28 homes on the market at a time, you need an agent watching it daily.&quot;
              </blockquote>
              <cite className="text-slate-900 font-semibold">
                — Dr. Jan Duffy | Homes by Dr. Jan Duffy
              </cite>
            </div>
          </section>

          {/* FAQ Section — Speakable target #faq */}
          <section id="faq" className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Iron Mountain Ranch FAQ
            </h2>
            <div className="space-y-6">
              {imrFaqs.map((faq) => (
                <div key={faq.question} className="bg-white border border-slate-200 rounded-lg p-6">
                  <h3 className="font-bold text-slate-900 mb-2">{faq.question}</h3>
                  <p className="text-slate-600">{faq.answer}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Nearby areas */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-slate-900 mb-6 text-center">
              Comparing Nearby Northwest Las Vegas Communities
            </h2>
            <div className="grid md:grid-cols-3 gap-4">
              <Link href="/neighborhoods/centennial-hills" className="bg-white border border-slate-200 rounded-lg p-5 hover:shadow-lg hover:border-blue-300 transition-all">
                <h3 className="font-bold text-slate-900 mb-1">Centennial Hills</h3>
                <p className="text-slate-600 text-sm">The surrounding northwest district — retail, hospital, and older neighborhoods.</p>
              </Link>
              <Link href="/neighborhoods/skye-canyon" className="bg-white border border-slate-200 rounded-lg p-5 hover:shadow-lg hover:border-blue-300 transition-all">
                <h3 className="font-bold text-slate-900 mb-1">Skye Canyon</h3>
                <p className="text-slate-600 text-sm">Newer construction and a community center, west of Iron Mountain Ranch.</p>
              </Link>
              <Link href="/neighborhoods/north-las-vegas" className="bg-white border border-slate-200 rounded-lg p-5 hover:shadow-lg hover:border-blue-300 transition-all">
                <h3 className="font-bold text-slate-900 mb-1">North Las Vegas</h3>
                <p className="text-slate-600 text-sm">Aliante and Craig Ranch — lower entry prices east of Iron Mountain Ranch.</p>
              </Link>
            </div>
          </section>

          {/* CTA */}
          <section className="text-center bg-blue-600 text-white rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Buy or Sell in Iron Mountain Ranch
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Recent sales, new-listing alerts, and section-by-section knowledge from Dr. Jan Duffy —
              your Iron Mountain Ranch REALTOR® — Homes by Dr. Jan Duffy, Homes by Dr. Jan Duffy Nevada
              Properties.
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
                className="inline-flex items-center justify-center bg-blue-700 hover:bg-blue-800 text-white px-8 py-4 rounded-md font-bold text-lg transition-colors"
              >
                <HomeIcon className="h-5 w-5 mr-2" />
                Free Home Valuation
              </Link>
            </div>
            <p className="mt-4 text-blue-200 text-sm">
              Iron Mountain Ranch | Homes by Dr. Jan Duffy
            </p>
          </section>
        </div>
        <div className="text-center text-sm text-slate-500 mt-8">Last Updated: December 26, 2026</div>
      </main>
      <Footer />
    </>
  );
}
