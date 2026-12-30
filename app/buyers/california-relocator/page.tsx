import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import Link from "next/link";
import ImrHyperlocalBand from "@/components/sections/ImrHyperlocalBand";
import {
  Phone,
  DollarSign,
  Sun,
  Home as HomeIcon,
  Briefcase,
  Plane,
  GraduationCap,
  Heart,
  Calculator,
  MapPin,
  CheckCircle,
  TrendingUp,
} from "lucide-react";
import type { Metadata } from "next";
import PageHeroImage from "@/components/sections/PageHeroImage";

export const metadata: Metadata = {
  alternates: { canonical: "/buyers/california-relocator" },
  title: "California to Las Vegas Relocation | Iron Mountain Ranch & Northwest Las Vegas",
  description:
    "Moving from California to Las Vegas? Nevada has no state personal income tax. Iron Mountain Ranch homes averaged $214/sq ft over the 12 months to Nov 2026 (Rechat). Dr. Jan Duffy. Call (702) 500-1955.",
  keywords: [
    "California to Las Vegas relocation",
    "California buyers Iron Mountain Ranch",
    "moving from California to Nevada",
    "California relocator Las Vegas",
    "no state income tax Nevada",
    "Homes by Dr. Jan Duffy relocation",
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How much can I save moving from California to Nevada?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Nevada has no state personal income tax. How much you save depends on your income and your California tax bracket, so ask a tax adviser for your own estimate. For home prices, the Las Vegas Valley single-family median was $476,000 in November 2026 (Las Vegas REALTORS®).",
      },
    },
    {
      "@type": "Question",
      name: "What neighborhoods do California relocators prefer in Las Vegas?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "California buyers often look at Summerlin, Henderson, The Ridges and Iron Mountain Ranch. Compare square footage, lot size, parks, commute times and recent sales in each.",
      },
    },
    {
      "@type": "Question",
      name: "How long does it take to establish Nevada residency?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Nevada residency can be established immediately upon moving. To benefit from no state income tax, you should update your driver's license, register your vehicles, and register to vote in Nevada. Most people complete this within 30 days of their move.",
      },
    },
    {
      "@type": "Question",
      name: "What does my California home equity buy in Las Vegas?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Compare your home's value with Las Vegas sale prices: the valley single-family median was $476,000 in November 2026 (Las Vegas REALTORS®), and Iron Mountain Ranch homes sold at an average of $496,700 over the 12 months to November 2026 (Rechat market data). Dr. Jan can run the numbers for your situation.",
      },
    },
    {
      "@type": "Question",
      name: "Are there direct flights from Las Vegas to California?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Harry Reid International Airport has nonstop flights to many California airports. Check airline schedules for current routes and times.",
      },
    },
  ],
};

const realEstateAgentSchema = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  name: "Iron Mountain Ranch | Homes by Dr. Jan Duffy",
  telephone: "+17025001955",
  url: "https://www.ironmountainranchlasvegas.com/buyers/california-relocator",
  address: {
    "@type": "PostalAddress",
    streetAddress: "7960 N Decatur Blvd, Suite B",
    addressLocality: "North Las Vegas",
    addressRegion: "NV",
    postalCode: "89085",
  },
  areaServed: ["Las Vegas", "Henderson", "Summerlin", "North Las Vegas"],
  priceRange: "$350,000 - $10,000,000+",
};

export default function CaliforniaRelocatorPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(realEstateAgentSchema) }}
      />
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Breadcrumb */}
          <div className="max-w-6xl mx-auto mb-6">
            <nav className="text-sm text-slate-500">
              <Link href="/" className="hover:text-blue-600">Home</Link>
              {" / "}
              <Link href="/buyers" className="hover:text-blue-600">Buyers</Link>
              {" / "}
              <span className="text-slate-900">California Relocator</span>
            </nav>
          </div>

          {/* Hero */}
          <div className="max-w-4xl mx-auto text-center mb-16">
            <div className="inline-flex items-center bg-amber-100 text-amber-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <Sun className="h-4 w-4 mr-2" />
              For California Buyers
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
              Relocating from California?<br />
              <span className="text-blue-600">Welcome to Iron Mountain Ranch</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-600 mb-8">
              No state personal income tax. Desert sunshine. A 1,703-home community in northwest Las Vegas.
            </p>
            <a
              href="tel:+17025001955"
              className="inline-flex items-center bg-blue-600 text-white px-8 py-4 rounded-md font-bold text-lg hover:bg-blue-700 transition-colors"
            >
              <Phone className="h-5 w-5 mr-2" />
              Talk With Dr. Jan → (702) 500-1955
            </a>
          </div>

          <PageHeroImage pathname="/buyers/california-relocator" />

          {/* Tax Savings Comparison */}
          <section className="mb-16 bg-gradient-to-br from-green-600 to-green-700 text-white rounded-2xl p-8 md:p-12 max-w-5xl mx-auto">
            <div className="flex items-center justify-center mb-6">
              <Calculator className="h-10 w-10 mr-3" />
              <h2 className="text-3xl font-bold">California vs. Nevada: The Numbers</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-8 mb-8">
              <div className="text-center bg-white/10 rounded-xl p-6">
                <div className="text-4xl font-bold mb-2">0%</div>
                <div className="text-green-100">Nevada State Income Tax</div>
                <div className="text-sm text-green-200 mt-2">Federal taxes still apply</div>
              </div>
              <div className="text-center bg-white/10 rounded-xl p-6">
                <div className="text-4xl font-bold mb-2">$476,000</div>
                <div className="text-green-100">Valley Single-Family Median</div>
                <div className="text-sm text-green-200 mt-2">November 2026 · Las Vegas REALTORS&reg;</div>
              </div>
              <div className="text-center bg-white/10 rounded-xl p-6">
                <div className="text-4xl font-bold mb-2">$214</div>
                <div className="text-green-100">Iron Mountain Ranch $/Sq Ft</div>
                <div className="text-sm text-green-200 mt-2">12-month average · Rechat market data</div>
              </div>
            </div>
            <div className="text-center">
              <p className="text-green-100 text-lg">
                Your tax savings depend on your income. Ask a tax adviser for an estimate before you move.
              </p>
            </div>
          </section>

          {/* What Las Vegas Homes Sell For */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              What Las Vegas Homes Sell For
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white border border-slate-200 rounded-xl p-6">
                <h3 className="font-bold text-slate-900 mb-3">Iron Mountain Ranch</h3>
                <ul className="space-y-2 text-slate-700">
                  <li><span className="font-bold mr-2">$496,700:</span>average of 64 sales, Dec 2025&ndash;Nov 2026</li>
                  <li><span className="font-bold mr-2">$214:</span>average price per square foot</li>
                  <li><span className="font-bold mr-2">45 days:</span>average time on market</li>
                </ul>
                <p className="text-xs text-slate-500 mt-3">Source: Rechat market data, &ldquo;Iron Mountain Ranch, Las Vegas Valley&rdquo;.</p>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-6">
                <h3 className="font-bold text-slate-900 mb-3">Las Vegas Valley</h3>
                <ul className="space-y-2 text-slate-700">
                  <li><span className="font-bold mr-2">$476,000:</span>single-family median, down 2.7%</li>
                  <li><span className="font-bold mr-2">$263,500:</span>condo median, down 13.3%</li>
                  <li><span className="font-bold mr-2">~7 months:</span>of supply (5 a year ago)</li>
                </ul>
                <p className="text-xs text-slate-500 mt-3">Las Vegas Valley, November 2026 · Source: Las Vegas REALTORS&reg;</p>
              </div>
            </div>
          </section>

          {/* Top Neighborhoods for CA Relocators */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Top 3 Neighborhoods for California Relocators
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
                <div className="bg-blue-600 text-white p-4">
                  <h3 className="font-bold text-xl">Summerlin</h3>
                  <p className="text-blue-100 text-sm">Median: $472,500 (Nov 2026, Rechat)</p>
                </div>
                <div className="p-6">
                  <p className="text-slate-600 mb-4">
                    22,500-acre master plan with 300+ parks, 200+ miles of trails (Summerlin.com),
                    Downtown Summerlin shopping and Red Rock Canyon views.
                  </p>
                  <div className="text-sm text-slate-500 mb-4">
                    <strong>Best for:</strong> Families from Orange County, coastal CA
                  </div>
                  <ul className="text-sm space-y-1 text-slate-700">
                    <li className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                      Nearby public schools
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                      150+ parks & trails
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                      Upscale dining & shopping
                    </li>
                  </ul>
                  <Link
                    href="/neighborhoods/summerlin"
                    className="block mt-4 text-blue-600 font-semibold hover:text-blue-700"
                  >
                    Explore Summerlin →
                  </Link>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
                <div className="bg-green-600 text-white p-4">
                  <h3 className="font-bold text-xl">Henderson / Inspirada</h3>
                  <p className="text-green-100 text-sm">Median: $472,375 (Nov 2026, Rechat)</p>
                </div>
                <div className="p-6">
                  <p className="text-slate-600 mb-4">
                    Henderson&apos;s master-planned neighborhoods, parks and trails. Check school zoning
                    with CCSD; crime data is public on the Henderson Police crime map.
                  </p>
                  <div className="text-sm text-slate-500 mb-4">
                    <strong>Popular with:</strong> Tech commuters, San Diego relocators
                  </div>
                  <ul className="text-sm space-y-1 text-slate-700">
                    <li className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                      Tech job growth
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                      Public crime maps online
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                      New construction options
                    </li>
                  </ul>
                  <Link
                    href="/neighborhoods/henderson"
                    className="block mt-4 text-blue-600 font-semibold hover:text-blue-700"
                  >
                    Explore Henderson →
                  </Link>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
                <div className="bg-purple-600 text-white p-4">
                  <h3 className="font-bold text-xl">The Ridges</h3>
                  <p className="text-purple-100 text-sm">Average: $3.34M (12 mo, Rechat)</p>
                </div>
                <div className="p-6">
                  <p className="text-slate-600 mb-4">
                    Guard-gated Summerlin village with custom estates and Strip views.
                  </p>
                  <div className="text-sm text-slate-500 mb-4">
                    <strong>Best for:</strong> Beverly Hills/Newport Beach luxury buyers
                  </div>
                  <ul className="text-sm space-y-1 text-slate-700">
                    <li className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                      Guard-gated privacy
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                      Custom home sites
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                      Red Rock Canyon access
                    </li>
                  </ul>
                  <Link
                    href="/neighborhoods/the-ridges"
                    className="block mt-4 text-blue-600 font-semibold hover:text-blue-700"
                  >
                    Explore The Ridges →
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* Remote Work Lifestyle */}
          <section className="mb-16 bg-slate-50 rounded-2xl p-8 md:p-12 max-w-5xl mx-auto">
            <div className="flex items-center mb-6">
              <Briefcase className="h-8 w-8 text-blue-600 mr-3" />
              <h2 className="text-3xl font-bold text-slate-900">Remote Work, Vegas Lifestyle</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <p className="text-slate-700 mb-4">
                  Keep your California salary, lose the California taxes. Thousands of tech workers,
                  executives, and entrepreneurs have discovered that Las Vegas offers the perfect
                  remote work base:
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <TrendingUp className="h-5 w-5 text-green-600 mr-2 mt-1 flex-shrink-0" />
                    <span><strong>Same income, lower costs:</strong> Keep your Bay Area salary while paying Nevada prices</span>
                  </li>
                  <li className="flex items-start">
                    <Plane className="h-5 w-5 text-blue-600 mr-2 mt-1 flex-shrink-0" />
                    <span><strong>Easy travel:</strong> Direct flights to SFO, LAX, SJC for when you need to be in-office</span>
                  </li>
                  <li className="flex items-start">
                    <Sun className="h-5 w-5 text-amber-500 mr-2 mt-1 flex-shrink-0" />
                    <span><strong>Work-life balance:</strong> Golf at 2pm, hike Red Rock after work, world-class dining</span>
                  </li>
                </ul>
              </div>
              <div className="bg-white rounded-xl p-6 border border-slate-200">
                <h3 className="font-bold text-slate-900 mb-4">Henderson Tech Corridor</h3>
                <p className="text-slate-600 mb-4">
                  Henderson and the southern valley are home to data centers and tech employers.
                  Check current openings in your field before you move.
                </p>
                <p className="text-sm text-slate-500">
                  Many California tech workers find themselves with <em>more</em> local job options
                  after moving to Vegas than they expected.
                </p>
              </div>
            </div>
          </section>

          {/* FAQ Section */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              California Relocator FAQs
            </h2>
            <div className="space-y-6">
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2">
                  How much can I save moving from California to Nevada?
                </h3>
                <p className="text-slate-600">
                  Nevada has no state personal income tax. How much you save depends on your income
                  and your California tax bracket, so ask a tax adviser for your own estimate. The Las
                  Vegas Valley single-family median was $476,000 in November 2026 (Las Vegas REALTORS&reg;).
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2">
                  What neighborhoods do California relocators prefer?
                </h3>
                <p className="text-slate-600">
                  California buyers typically gravitate toward Summerlin (similar to Irvine/coastal
                  communities), Henderson (master-planned suburbs similar to San Diego's), and The Ridges
                  (comparable to Newport Coast luxury). These areas offer the quality and amenities
                  California buyers expect.
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2">
                  How long does it take to establish Nevada residency?
                </h3>
                <p className="text-slate-600">
                  Nevada residency can be established immediately upon moving. To benefit from no
                  state income tax, update your driver's license, register your vehicles, and
                  register to vote in Nevada. Most people complete this within 30 days.
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2">
                  Are there direct flights from Las Vegas to California?
                </h3>
                <p className="text-slate-600">
                  Yes! Las Vegas has extensive flight options to California. Southwest, United, and
                  other carriers offer dozens of daily flights to LAX, SFO, SAN, and other California
                  airports. Flight times are typically 1-1.5 hours.
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2">
                  What about schools compared to California?
                </h3>
                <p className="text-slate-600">
                  Look up each school by name and check zoning with the Clark County School District
                  (CCSD). Dr. Jan can give you the names of the schools near any home you are
                  considering.
                </p>
              </div>
            </div>
          </section>

          {/* Expert Quote */}
          <section className="mb-16 max-w-4xl mx-auto">
            <div className="bg-blue-50 border-l-4 border-blue-600 rounded-r-xl p-8">
              <blockquote className="text-lg text-slate-700 italic mb-4">
                "I've helped hundreds of California families make the move to Las Vegas. The most
                common reaction? 'Why didn't we do this sooner?' Between the tax savings, the space,
                and the lifestyle, most clients can't believe what their California equity buys here.
                As a <strong>Homes by Dr. Jan Duffy</strong> agent, I coordinate with our
                California offices to make the transition seamless—you don't have to figure this
                out alone."
              </blockquote>
              <cite className="text-slate-900 font-semibold">
                — Dr. Jan Duffy | Homes by Dr. Jan Duffy
              </cite>
            </div>
          </section>

          {/* CTA */}
          <section className="text-center bg-blue-600 text-white rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Start Your Tax-Free Life?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Get a personalized relocation consultation with Dr. Jan Duffy. She'll show you exactly
              what your California equity buys in Las Vegas and help you find the perfect neighborhood.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+17025001955"
                className="inline-flex items-center justify-center bg-white text-blue-600 px-8 py-4 rounded-md font-bold text-lg hover:bg-blue-50 transition-colors"
              >
                <Phone className="h-5 w-5 mr-2" />
                Call/Text (702) 500-1955
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center bg-blue-500 text-white px-8 py-4 rounded-md font-bold text-lg hover:bg-blue-400 transition-colors"
              >
                Schedule Consultation
              </Link>
            </div>
            <p className="mt-6 text-blue-200 text-sm">
              Iron Mountain Ranch | Homes by Dr. Jan Duffy
            </p>
          </section>
        </div>
        <div className="text-center text-sm text-slate-500 mt-8">Last Updated: December 26, 2026</div>
      </main>
      <ImrHyperlocalBand topic="relocate" />
      <Footer />
    </>
  );
}
