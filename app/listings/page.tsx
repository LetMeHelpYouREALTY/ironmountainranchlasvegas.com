import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import Link from "next/link";
import ImrHyperlocalBand from "@/components/sections/ImrHyperlocalBand";
import {
  Phone,
  Home,
  MapPin,
  DollarSign,
  TrendingUp,
  Search,
  Filter,
  Heart,
  Building2,
  Users,
  Clock,
  CheckCircle,
  Star,
  ArrowRight,
} from "lucide-react";
import type { Metadata } from "next";
import PageHeroImage from "@/components/sections/PageHeroImage";

export const metadata: Metadata = {
  alternates: { canonical: "/listings" },
  title: "Iron Mountain Ranch Homes for Sale | MLS Property Search | Las Vegas 89131",
  description:
    "Browse Iron Mountain Ranch and northwest Las Vegas homes for sale with live MLS listings. Search Iron Mountain Ranch by price and features. Dr. Jan Duffy. Call (702) 500-1955.",
  keywords: [
    "Iron Mountain Ranch homes for sale",
    "Iron Mountain Ranch MLS listings",
    "89131 homes for sale",
    "Las Vegas homes for sale",
    "northwest Las Vegas real estate",
    "MLS listings",
  ],
};

const listingsSchema = {
  "@context": "https://schema.org",
  "@type": "RealEstateListing",
  name: "Iron Mountain Ranch & Las Vegas MLS Property Listings",
  description:
    "Live MLS property listings for Iron Mountain Ranch, Centennial Hills, and northwest Las Vegas homes for sale",
  provider: {
    "@type": "RealEstateAgent",
    name: "Iron Mountain Ranch | Homes by Dr. Jan Duffy",
    telephone: "+17025001955",
  },
  areaServed: [
    { "@type": "Place", name: "Iron Mountain Ranch, Las Vegas, NV 89131" },
    { "@type": "City", name: "Las Vegas, NV" },
    { "@type": "City", name: "Henderson, NV" },
  ],
};

const popularSearches = [
  { name: "Iron Mountain Ranch Homes", href: "/neighborhoods/iron-mountain-ranch", count: "26" },
  { name: "Centennial Hills", href: "/neighborhoods/centennial-hills", count: "1,066" },
  { name: "Skye Canyon", href: "/neighborhoods/skye-canyon", count: "136" },
  { name: "Summerlin Homes", href: "/neighborhoods/summerlin", count: "417" },
  { name: "55+ Communities", href: "/55-plus-communities", count: "" },
  { name: "New Construction", href: "/new-construction", count: "" },
];

const priceRanges = [
  { range: "Under $400K", description: "Condos, townhomes and smaller homes", count: "" },
  { range: "$400K - $600K", description: "Single-family homes, many in older neighborhoods", count: "" },
  { range: "$600K - $1M", description: "Larger homes and newer master plans", count: "" },
  { range: "$1M - $2M", description: "Luxury homes, guard-gated communities", count: "" },
  { range: "$2M+", description: "Custom estates and high-rise residences", count: "" },
];

const neighborhoods = [
  {
    name: "Iron Mountain Ranch",
    description: "1,703 homes in northwest Las Vegas (89131), with gated sections and Gass Peak views",
    medianPrice: "$496,700 avg (12 mo)",
    daysOnMarket: 45,
  },
  {
    name: "Centennial Hills",
    description: "Northwest district surrounding Iron Mountain Ranch — retail, hospital, parks",
    medianPrice: "$470,000",
    daysOnMarket: 37,
  },
  {
    name: "Skye Canyon",
    description: "Newer master-planned community with modern amenities and mountain access",
    medianPrice: "$549,000",
    daysOnMarket: 41,
  },
  {
    name: "Summerlin",
    description: "Master-planned community with Red Rock views and 300+ parks (Summerlin.com)",
    medianPrice: "$472,500",
    daysOnMarket: 40,
  },
  {
    name: "North Las Vegas",
    description: "City north of downtown with resale homes and new construction",
    medianPrice: "$408,000",
    daysOnMarket: 35,
  },
  {
    name: "Henderson",
    description: "City southeast of Las Vegas with master-planned neighborhoods",
    medianPrice: "$472,375",
    daysOnMarket: 37,
  },
];

export default function ListingsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(listingsSchema) }}
      />
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Hero Section */}
          <div className="max-w-4xl mx-auto text-center mb-12">
            <div className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              Iron Mountain Ranch | Homes by Dr. Jan Duffy
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
              Iron Mountain Ranch &amp; Las Vegas Homes for Sale
            </h1>
            <p className="text-xl text-slate-600 mb-8">
              Search every Iron Mountain Ranch listing — plus Centennial Hills, Skye Canyon, and the
              full Las Vegas Valley — with live MLS data updated every 15 minutes. Local
              guidance from Dr. Jan Duffy with <strong>Homes by Dr. Jan Duffy</strong>.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-slate-500">
              <span className="flex items-center"><CheckCircle className="h-4 w-4 text-green-500 mr-1" /> Live MLS Data</span>
              <span className="flex items-center"><CheckCircle className="h-4 w-4 text-green-500 mr-1" /> Updated Every 15 Min</span>
              <span className="flex items-center"><CheckCircle className="h-4 w-4 text-green-500 mr-1" /> 5,000+ Active Listings</span>
            </div>
          </div>

          {/* PageHeroImage includes RealScout MLS carousel below the hero */}
          <PageHeroImage pathname="/listings" />

          {/* Popular Searches Section */}
          <section className="mb-16 max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Popular Property Searches in Las Vegas
            </h2>
            <p className="text-slate-600 text-center max-w-3xl mx-auto mb-8">
              Las Vegas offers diverse neighborhoods for every lifestyle and budget. Whether you're 
              seeking luxury estates in guard-gated communities, family homes near nearby public schools, 
              or affordable new construction, our comprehensive search tools help you find exactly 
              what you're looking for. Browse the most popular searches below or use the advanced 
              filters to customize your home search experience.
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              {popularSearches.map((search) => (
                <Link
                  key={search.name}
                  href={search.href}
                  className="bg-white border border-slate-200 rounded-lg p-4 hover:shadow-lg hover:border-blue-300 transition-all group flex justify-between items-center"
                >
                  <div>
                    <h3 className="font-bold text-slate-900 group-hover:text-blue-600">
                      {search.name}
                    </h3>
                    {search.count ? (
                      <span className="text-sm text-slate-500">{search.count} listed Nov 2026</span>
                    ) : null}
                  </div>
                  <ArrowRight className="h-5 w-5 text-slate-400 group-hover:text-blue-600" />
                </Link>
              ))}
            </div>
          </section>

          {/* Price Range Guide */}
          <section className="mb-16 bg-slate-50 rounded-2xl p-8 md:p-12 max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 text-center">
              Las Vegas Home Price Guide
            </h2>
            <p className="text-slate-600 text-center max-w-3xl mx-auto mb-8">
              Nevada has no state personal income tax, and the Las Vegas Valley single-family median
              was $476,000 in November 2026 (Las Vegas REALTORS&reg;). Here is what you can expect
              at different price points.
            </p>
            <div className="space-y-4">
              {priceRanges.map((price, index) => (
                <div
                  key={price.range}
                  className="bg-white rounded-lg p-4 border border-slate-200 flex flex-col md:flex-row md:items-center justify-between"
                >
                  <div className="flex items-center mb-2 md:mb-0">
                    <DollarSign className="h-5 w-5 text-green-600 mr-3" />
                    <div>
                      <h3 className="font-bold text-slate-900">{price.range}</h3>
                      <p className="text-sm text-slate-600">{price.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Neighborhood Overview */}
          <section className="mb-16 max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 text-center">
              Las Vegas Neighborhoods & Communities
            </h2>
            <p className="text-slate-600 text-center max-w-3xl mx-auto mb-8">
              Each Las Vegas neighborhood offers a unique lifestyle, from the resort-style living 
              of Summerlin to the communities of Henderson. Understanding these 
              differences is crucial to finding a home that fits your needs. As a Homes by Dr. Jan Duffy agent licensed since 2008 · 35 years in Las Vegas, Dr. Jan Duffy provides 
              expert guidance on which neighborhoods match your priorities—whether that's schools, 
              commute times, amenities, or investment potential.
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {neighborhoods.map((neighborhood) => (
                <div
                  key={neighborhood.name}
                  className="bg-white border border-slate-200 rounded-lg p-6 hover:shadow-lg transition-shadow"
                >
                  <h3 className="font-bold text-lg text-slate-900 mb-2">{neighborhood.name}</h3>
                  <p className="text-slate-600 text-sm mb-4">{neighborhood.description}</p>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Price: <strong className="text-slate-900">{neighborhood.medianPrice}</strong></span>
                    <span className="text-slate-500">DOM: <strong className="text-slate-900">{neighborhood.daysOnMarket} days</strong></span>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-center text-xs text-slate-500 mt-4">
              November 2026 median sale price and days on market, all residential; Iron Mountain Ranch shows the
              12-month average (December 2025&ndash;November 2026). Source: Rechat market data, each area as Rechat names it.
            </p>
            <div className="text-center mt-8">
              <Link
                href="/neighborhoods"
                className="inline-flex items-center text-blue-600 hover:text-blue-700 font-semibold"
              >
                Explore All Neighborhoods <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </div>
          </section>

          {/* Why Use an Agent Section */}
          <section className="mb-16 bg-slate-900 text-white rounded-2xl p-8 md:p-12 max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-center">
              Why Work With Dr. Jan Duffy
            </h2>
            <p className="text-slate-300 text-center max-w-3xl mx-auto mb-8">
              In today&apos;s competitive Las Vegas market, expert representation can mean the
              difference between winning your dream home and losing out. Dr. Jan Duffy brings
              Iron Mountain Ranch village-level knowledge from a career licensed since 2008 · 35 years in Las Vegas.
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="bg-blue-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Search className="h-6 w-6" />
                </div>
                <h3 className="font-bold mb-2">Off-Market Access</h3>
                <p className="text-slate-400 text-sm">
                  See opportunities before they hit the MLS through owner and agent relationships
                </p>
              </div>
              <div className="text-center">
                <div className="bg-blue-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                  <TrendingUp className="h-6 w-6" />
                </div>
                <h3 className="font-bold mb-2">Expert Negotiation</h3>
                <p className="text-slate-400 text-sm">
                  $127M+ in closed transactions means proven negotiation skills on your behalf
                </p>
              </div>
              <div className="text-center">
                <div className="bg-blue-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                  <MapPin className="h-6 w-6" />
                </div>
                <h3 className="font-bold mb-2">Local Expertise</h3>
                <p className="text-slate-400 text-sm">
                  Insider knowledge of neighborhoods, schools, and upcoming developments
                </p>
              </div>
              <div className="text-center">
                <div className="bg-blue-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                  <CheckCircle className="h-6 w-6" />
                </div>
                <h3 className="font-bold mb-2">Free for Buyers</h3>
                <p className="text-slate-400 text-sm">
                  The seller pays the commission—you get full representation at no cost
                </p>
              </div>
            </div>
          </section>

          {/* Market Stats */}
          <section className="mb-16 max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 text-center">
              Las Vegas Valley Market, November 2026
            </h2>
            <p className="text-slate-600 text-center max-w-3xl mx-auto mb-8">
              Buyers have more choice than a year ago. Here is a snapshot of the Las Vegas Valley market
              for November 2026. Las Vegas Valley, November 2026 · Source: Las Vegas REALTORS&reg;.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-blue-50 rounded-lg p-6 text-center">
                <div className="text-3xl font-bold text-blue-600 mb-1">$476,000</div>
                <div className="text-sm text-slate-600">Single-Family Median (down 2.7%)</div>
              </div>
              <div className="bg-blue-50 rounded-lg p-6 text-center">
                <div className="text-3xl font-bold text-blue-600 mb-1">69.2%</div>
                <div className="text-sm text-slate-600">Homes Sold Within 60 Days</div>
              </div>
              <div className="bg-blue-50 rounded-lg p-6 text-center">
                <div className="text-3xl font-bold text-blue-600 mb-1">7,753</div>
                <div className="text-sm text-slate-600">Homes Without Offers</div>
              </div>
              <div className="bg-blue-50 rounded-lg p-6 text-center">
                <div className="text-3xl font-bold text-blue-600 mb-1">~7 mo</div>
                <div className="text-sm text-slate-600">Supply (5 a year ago)</div>
              </div>
            </div>
          </section>

          {/* Home Buying Process */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 text-center">
              The Home Buying Process in Las Vegas
            </h2>
            <p className="text-slate-600 text-center max-w-3xl mx-auto mb-8">
              Buying a home is one of the most significant financial decisions you'll make. 
              Understanding the process helps reduce stress and ensures you're prepared at each 
              step. Here's what to expect when purchasing a home in Las Vegas with Dr. Jan Duffy 
              .
            </p>
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="bg-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-4 flex-shrink-0">
                  1
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-1">Get Pre-Approved for Financing</h3>
                  <p className="text-slate-600 text-sm">
                    A pre-approval letter shows sellers you're serious and gives you a clear budget. 
                    Dr. Jan can connect you with trusted local lenders offering competitive rates. 
                    This typically takes 1-3 days with proper documentation.
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-4 flex-shrink-0">
                  2
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-1">Define Your Priorities & Search</h3>
                  <p className="text-slate-600 text-sm">
                    Location, size, features, and budget all factor into your search. Dr. Jan helps 
                    you identify which Las Vegas neighborhoods match your lifestyle while setting 
                    up automated MLS alerts so you never miss a new listing.
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-4 flex-shrink-0">
                  3
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-1">Tour Properties & Make an Offer</h3>
                  <p className="text-slate-600 text-sm">
                    Visit homes that meet your criteria, either in person or virtually. When you 
                    find "the one," Dr. Jan helps you craft a competitive offer with the right 
                    price, contingencies, and terms to win in today's market.
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-4 flex-shrink-0">
                  4
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-1">Due Diligence & Inspections</h3>
                  <p className="text-slate-600 text-sm">
                    Once under contract, you'll have time for home inspections, appraisals, and 
                    final financing approval. Dr. Jan coordinates with all parties and helps you 
                    negotiate repairs or credits if issues arise.
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold mr-4 flex-shrink-0">
                  5
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-1">Close & Get Your Keys</h3>
                  <p className="text-slate-600 text-sm">
                    The closing process typically takes 30-45 days from offer acceptance. You'll 
                    sign final documents, transfer funds, and receive the keys to your new Las Vegas 
                    home. Dr. Jan remains available for any questions even after closing.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* FAQ Section */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Frequently Asked Questions About Las Vegas Real Estate
            </h2>
            <div className="space-y-4">
              <div className="bg-slate-50 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2">
                  How competitive is the Las Vegas housing market right now?
                </h3>
                <p className="text-slate-600">
                  In November 2026 the Las Vegas Valley had nearly 7 months of supply (5 a year earlier),
                  and 69.2% of single-family homes sold within 60 days (Las Vegas REALTORS&reg;).
                  Buyers have more room to negotiate, but a pre-approval still helps you move fast.
                </p>
              </div>
              <div className="bg-slate-50 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2">
                  What's the best time of year to buy a home in Las Vegas?
                </h3>
                <p className="text-slate-600">
                  Las Vegas has a year-round real estate market, but inventory typically peaks in 
                  spring (March-May) while competition is lowest in winter (November-January). The 
                  best time depends on your priorities: more selection in spring, potentially better 
                  deals in winter.
                </p>
              </div>
              <div className="bg-slate-50 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2">
                  How much do I need for a down payment in Las Vegas?
                </h3>
                <p className="text-slate-600">
                  Down payment requirements vary by loan type: FHA loans require 3.5%, conventional 
                  loans typically 3-20%, VA loans 0% for eligible veterans. Nevada also offers down 
                  payment assistance programs for first-time buyers. Dr. Jan can connect you with 
                  lenders who specialize in various loan programs.
                </p>
              </div>
              <div className="bg-slate-50 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2">
                  Are Las Vegas HOA fees expensive?
                </h3>
                <p className="text-slate-600">
                  It depends on the community; guard-gated communities with more amenities usually
                  cost more. Nevada law (NRS 116.4109) gives you the resale package with the current
                  dues and 5 days to cancel after you receive it. Dr. Jan always reviews HOA
                  documents to ensure you understand what's included and any special assessments.
                </p>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="text-center bg-blue-600 text-white rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Find Your Las Vegas Home?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Contact Dr. Jan Duffy for personalized guidance, off-market listings, and expert 
              representation from Homes by Dr. Jan Duffy. Free buyer consultations 
              available—the seller pays the commission.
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
                href="/contact"
                className="inline-flex items-center justify-center bg-blue-500 text-white px-8 py-4 rounded-md font-bold text-lg hover:bg-blue-400 transition-colors"
              >
                Schedule Consultation
              </Link>
            </div>
            <p className="mt-4 text-blue-200 text-sm">
              Iron Mountain Ranch | Homes by Dr. Jan Duffy
            </p>
          </section>
        </div>

        {/* Last Updated */}
        <div className="text-center text-sm text-slate-500 mt-8">Last Updated: December 26, 2026</div>
      </main>
      <ImrHyperlocalBand topic="buy" />
      <Footer />
    </>
  );
}
