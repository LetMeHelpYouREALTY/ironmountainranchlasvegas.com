import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import Link from "next/link";
import { Phone, DollarSign, TrendingUp, Home as HomeIcon, Users } from "lucide-react";
import type { Metadata } from "next";
import ImrHyperlocalBand from "@/components/sections/ImrHyperlocalBand";
import PageHeroImage from "@/components/sections/PageHeroImage";
import AreaMarketStats from "@/components/sections/AreaMarketStats";

export const metadata: Metadata = {
  alternates: { canonical: "/neighborhoods/north-las-vegas" },
  title: "North Las Vegas Homes | Affordable Homes",
  description:
    "Find affordable North Las Vegas homes — Homes by Dr. Jan Duffy. Dr. Jan Duffy helps first-time buyers and investors. Call (702) 500-1955.",
  keywords: [
    "North Las Vegas Homes",
    "North Las Vegas homes for sale",
    "affordable homes Las Vegas",
    "first time home buyer Las Vegas",
    "new construction North Las Vegas",
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is the current median home price in North Las Vegas?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "In November 2026 the median North Las Vegas sale price was $408,000, down 4.0% from November 2025, with 133 homes sold, 35 days on market and 974 homes listed for sale (Rechat market data). 2,593 homes sold there from December 2025 through November 2026.",
      },
    },
    {
      "@type": "Question",
      name: "Is North Las Vegas a good area to buy a home?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "North Las Vegas has transformed dramatically with new master-planned communities, improved infrastructure, and major employment centers. Its median sale price was below the valley median in November 2026 (Rechat; Las Vegas REALTORS®).",
      },
    },
    {
      "@type": "Question",
      name: "What new construction is available in North Las Vegas?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Major builders including Lennar, KB Home, Richmond American, and Century Communities offer new construction in North Las Vegas. Communities like Aliante, Tule Springs, and Valley Vista feature modern designs with energy-efficient features.",
      },
    },
    {
      "@type": "Question",
      name: "Why choose Homes by Dr. Jan Duffy for North Las Vegas?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Dr. Jan provides expert guidance for first-time buyers navigating the purchase process, plus free representation on new construction purchases. Dr. Jan Duffy helps clients find value while avoiding common pitfalls in emerging neighborhoods.",
      },
    },
  ],
};

export default function NorthLasVegasPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Breadcrumb */}
          <div className="max-w-6xl mx-auto mb-6">
            <nav className="text-sm text-slate-500">
              <Link href="/" className="hover:text-blue-600">Home</Link>
              {" / "}
              <Link href="/neighborhoods" className="hover:text-blue-600">Neighborhoods</Link>
              {" / "}
              <span className="text-slate-900">North Las Vegas</span>
            </nav>
          </div>

          {/* Hero */}
          <div className="max-w-4xl mx-auto text-center mb-16">
            <div className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              Iron Mountain Ranch | Homes by Dr. Jan Duffy
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
              North Las Vegas Homes
            </h1>
            <p className="text-xl text-slate-600">
              Affordable homeownership and investment opportunities. Find your North Las Vegas
              home with <strong>Homes by Dr. Jan Duffy</strong>.
            </p>
          </div>

          <PageHeroImage pathname="/neighborhoods/north-las-vegas" />

          {/* Market Stats — Rechat market data */}
          <AreaMarketStats area="north-las-vegas" />

          {/* Main Content */}
          <section className="mb-16 max-w-5xl mx-auto">
            <div className="prose prose-lg max-w-none text-slate-700">
              <h2 className="text-3xl font-bold text-slate-900 mb-6">
                North Las Vegas: The Valley's Best Value for First-Time Buyers
              </h2>
              <p>
                <strong>North Las Vegas</strong> has undergone a remarkable transformation over the past
                decade. What was once considered a distant suburb is now a thriving city with new
                master-planned communities, major employers, and infrastructure improvements that make
                it one of the lower-cost places to buy in the Las Vegas Valley. Dr. Jan Duffy is proud to help first-time buyers and investors
                discover North Las Vegas's potential.
              </p>
              <p>
                In November 2026 the median North Las Vegas sale price was <strong>$408,000</strong>, against
                $472,375 in Henderson (Rechat market data) and a $476,000 single-family median for the whole
                valley (Las Vegas REALTORS®). First-time buyers priced
                out of Summerlin or Henderson find that North Las Vegas delivers modern homes with
                contemporary features at prices they can actually afford. And with Nevada's lack of
                state income tax, more of their income goes toward building equity.
              </p>
              <p>
                <strong>Homes by Dr. Jan Duffy</strong> provides the same
                expert service in North Las Vegas as we do in the valley's luxury markets. Dr. Jan Duffy
                helps first-time buyers understand the purchase process, navigate financing options, and
                avoid common pitfalls. For new construction—where builders' sales agents represent the
                builder, not you—Dr. Jan provides free buyer representation that can save thousands in
                upgrades and negotiations.
              </p>

              {/* Community Highlights */}
              <h3 className="text-2xl font-bold text-slate-900 mt-12 mb-6">Community Highlights</h3>
              <div className="grid md:grid-cols-2 gap-8 not-prose">
                <div className="bg-slate-50 p-6 rounded-xl">
                  <div className="flex items-center mb-4">
                    <DollarSign className="h-8 w-8 text-blue-600 mr-3" />
                    <h4 className="font-bold text-slate-900 text-lg">Lower Entry Prices</h4>
                  </div>
                  <p className="text-slate-600">
                    North Las Vegas prices sit below the valley-wide median: $408,000 in November 2026
                    (Rechat market data), with a mix of resale homes and new construction. Ask Dr. Jan for
                    current builder price sheets.
                  </p>
                </div>
                <div className="bg-slate-50 p-6 rounded-xl">
                  <div className="flex items-center mb-4">
                    <TrendingUp className="h-8 w-8 text-blue-600 mr-3" />
                    <h4 className="font-bold text-slate-900 text-lg">Growth & Development</h4>
                  </div>
                  <p className="text-slate-600">
                    North Las Vegas has added new retail centers, roads, and employers, bringing new
                    amenities, restaurants, and services. Past growth does not guarantee future prices.
                  </p>
                </div>
              </div>

              {/* Major Employers */}
              <h3 className="text-2xl font-bold text-slate-900 mt-12 mb-6">Major North Las Vegas Employers</h3>
              <div className="not-prose bg-white border border-slate-200 rounded-xl p-6">
                <p className="text-slate-700 mb-4">
                  North Las Vegas has attracted major employers, creating local jobs and driving housing demand:
                </p>
                <div className="grid md:grid-cols-2 gap-4">
                  <ul className="text-slate-600 space-y-2">
                    <li><strong>Amazon:</strong> Fulfillment centers</li>
                    <li><strong>Fanatics:</strong> Sports merchandise distribution</li>
                    <li><strong>Sephora:</strong> Major distribution center</li>
                    <li><strong>Chewy:</strong> Pet supply distribution center</li>
                  </ul>
                  <ul className="text-slate-600 space-y-2">
                    <li><strong>City of North Las Vegas:</strong> Growing municipal workforce</li>
                    <li><strong>North Las Vegas Airport:</strong> Aviation and logistics</li>
                    <li><strong>Nellis Air Force Base:</strong> Major employer just east</li>
                    <li><strong>Las Vegas Motor Speedway:</strong> Events and hospitality</li>
                  </ul>
                </div>
              </div>

              {/* School Districts */}
              <h3 className="text-2xl font-bold text-slate-900 mt-12 mb-6">North Las Vegas Schools</h3>
              <div className="not-prose bg-white border border-slate-200 rounded-xl p-6">
                <p className="text-slate-700 mb-4">
                  North Las Vegas is served by the Clark County School District. Some campuses are listed
                  below; check zoning for any address with CCSD:
                </p>
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <h5 className="font-bold text-slate-900 mb-2">Elementary</h5>
                    <ul className="text-slate-600 text-sm space-y-1">
                      <li>• Aliante Elementary</li>
                      <li>• Oran K. Gragson Elementary</li>
                      <li>• Mabel Hoggard Elementary</li>
                      <li>• Tate Elementary</li>
                    </ul>
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-900 mb-2">Middle & High Schools</h5>
                    <ul className="text-slate-600 text-sm space-y-1">
                      <li>• Canyon Springs High School</li>
                      <li>• Legacy High School</li>
                      <li>• Aliante Middle School</li>
                      <li>• Sawyer Middle School</li>
                    </ul>
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-900 mb-2">Charter Options</h5>
                    <ul className="text-slate-600 text-sm space-y-1">
                      <li>• Pinecrest Academy North</li>
                      <li>• Somerset Academy</li>
                      <li>• Coral Academy of Science</li>
                      <li>• SLAM! Academy</li>
                    </ul>
                  </div>
                </div>
              </div>

              <p className="text-slate-600 text-sm mt-2 not-prose">
                The 215 Beltway provides excellent access from North Las Vegas to all parts of the valley.
              </p>

              {/* New Construction Communities */}
              <h3 className="text-2xl font-bold text-slate-900 mt-12 mb-6">New Construction Communities</h3>
              <div className="not-prose grid md:grid-cols-2 gap-6">
                <div className="bg-slate-50 rounded-xl p-6">
                  <h5 className="font-bold text-slate-900 mb-3">Active Builder Communities</h5>
                  <ul className="text-slate-600 text-sm space-y-2">
                    <li><strong>Aliante:</strong> Master-planned with golf, casino, town center.</li>
                    <li><strong>Tule Springs:</strong> Newer community near I-215. KB Home, Lennar.</li>
                    <li><strong>Valley Vista:</strong> Parks and pools. Century Communities.</li>
                    <li><strong>Camino Al Norte:</strong> Growing area near 215. Multiple builders.</li>
                  </ul>
                </div>
                <div className="bg-slate-50 rounded-xl p-6">
                  <h5 className="font-bold text-slate-900 mb-3">Healthcare & Services</h5>
                  <ul className="text-slate-600 text-sm space-y-2">
                    <li><strong>North Vista Hospital:</strong> Full-service hospital with ER, surgical center.</li>
                    <li><strong>VA Southern Nevada Healthcare:</strong> Veterans medical facility on Craig Road.</li>
                    <li><strong>Southwest Medical:</strong> Multiple urgent care and primary care locations.</li>
                    <li><strong>Aliante Station Casino:</strong> Entertainment, dining, and gaming nearby.</li>
                  </ul>
                </div>
              </div>

              <p className="mt-8">
                In November 2026 the median North Las Vegas sale price was $408,000, down 4.0% from November 2025, with 133 homes sold, 35 days on market and 974 homes listed for sale (Rechat market data). 2,593 homes sold there from December 2025 through November 2026. Monthly figures move around, so Dr. Jan prices from recent sales of similar homes nearby.
              </p>
              <p>
                Working with <strong>Homes by Dr. Jan Duffy</strong> in North Las Vegas means
                getting honest guidance about which neighborhoods offer the best value, which builders
                have the best reputations, and what recent sales say about each area.
                Dr. Jan Duffy won't push you toward a more expensive area when North Las Vegas fits
                your needs—that integrity is what sets Dr. Jan apart from agencies focused solely on
                commission.
              </p>
            </div>
          </section>

          {/* Expert Quote */}
          <section className="mb-16 max-w-4xl mx-auto">
            <div className="bg-blue-50 border-l-4 border-blue-600 rounded-lg p-8">
              <blockquote className="text-lg text-slate-700 italic mb-4">
                "I tell first-time buyers the truth: you don't need to stretch your budget to own a
                great home. North Las Vegas offers brand-new construction with modern features at
                prices that let you build wealth instead of struggling with payments. As a Homes by Dr. Jan Duffy agent, my job is to find the right fit—not the highest price."
              </blockquote>
              <cite className="text-slate-900 font-semibold">
                — Dr. Jan Duffy | Homes by Dr. Jan Duffy
              </cite>
            </div>
          </section>

          {/* FAQ Section */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Frequently Asked Questions About North Las Vegas
            </h2>
            <div className="space-y-6">
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2">
                  What is the current median home price in North Las Vegas?
                </h3>
                <p className="text-slate-600">
                  In November 2026 the median North Las Vegas sale price was $408,000, down 4.0% from November 2025, with 133 homes sold, 35 days on market and 974 homes listed for sale (Rechat market data). 2,593 homes sold there from December 2025 through November 2026.
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2">
                  Is North Las Vegas a good area to buy a home?
                </h3>
                <p className="text-slate-600">
                  North Las Vegas has transformed dramatically with new master-planned communities,
                  improved infrastructure, and major employment centers. Its median sale price was below
                  the valley median in November 2026 (Rechat; Las Vegas REALTORS®).
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2">
                  What new construction is available in North Las Vegas?
                </h3>
                <p className="text-slate-600">
                  Major builders including Lennar, KB Home, Richmond American, and Century Communities
                  offer new construction in North Las Vegas. Communities like Aliante, Tule Springs,
                  and Valley Vista feature modern designs with energy-efficient features.
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2">
                  Why choose Homes by Dr. Jan Duffy for North Las Vegas?
                </h3>
                <p className="text-slate-600">
                  Dr. Jan provides expert guidance for first-time buyers navigating the purchase process,
                  plus free representation on new construction purchases. Dr. Jan Duffy helps clients
                  find value while avoiding common pitfalls in emerging neighborhoods.
                </p>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="text-center bg-blue-600 text-white rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Start Your Homeownership Journey
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Contact Dr. Jan Duffy, your North Las Vegas Homes expert,
              for guidance on finding affordable homes that fit your budget.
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
        {/* Iron Mountain Ranch cross-link — hyperlocal focus */}
        <section className="container mx-auto px-4 mt-4">
          <div className="max-w-4xl mx-auto bg-blue-50 border border-blue-200 rounded-xl p-6 text-center">
            <h2 className="text-xl font-bold text-slate-900 mb-2">
              Comparing with Iron Mountain Ranch?
            </h2>
            <p className="text-slate-600 text-sm mb-4">
              Dr. Jan Duffy&apos;s home base is Iron Mountain Ranch in northwest Las
              Vegas (89131 &amp; 89143) — 1,703 homes, with 64 sales at an average of $496,700
              from December 2025 through November 2026 (Rechat market data).
            </p>
            <Link
              href="/neighborhoods/iron-mountain-ranch"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md font-semibold transition-colors"
            >
              Explore Iron Mountain Ranch
            </Link>
          </div>
        </section>
        <div className="text-center text-sm text-slate-500 mt-8">Last Updated: December 26, 2026</div>
      </main>
      <ImrHyperlocalBand topic="neighborhood" />
      <Footer />
    </>
  );
}
