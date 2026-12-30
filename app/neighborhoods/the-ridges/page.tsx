import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import Link from "next/link";
import { Phone, Shield, Star, Mountain, Home as HomeIcon } from "lucide-react";
import type { Metadata } from "next";
import ImrHyperlocalBand from "@/components/sections/ImrHyperlocalBand";
import PageHeroImage from "@/components/sections/PageHeroImage";
import AreaMarketStats from "@/components/sections/AreaMarketStats";

export const metadata: Metadata = {
  alternates: { canonical: "/neighborhoods/the-ridges" },
  title: "The Ridges Homes | Las Vegas Luxury Real Estate",
  description:
    "Find luxury homes in The Ridges — Homes by Dr. Jan Duffy. Dr. Jan Duffy specializes in Summerlin's most exclusive guard-gated community. Call (702) 500-1955.",
  keywords: [
    "The Ridges Homes",
    "The Ridges homes for sale",
    "The Ridges Summerlin",
    "luxury homes Las Vegas",
    "guard gated Summerlin",
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is the current median home price in The Ridges?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Rechat market data shows 56 The Ridges home sales from December 2025 through November 2026, at an average of $3.34 million ($662 a square foot) and about 49 days on market. 50 homes were listed for sale in November 2026.",
      },
    },
    {
      "@type": "Question",
      name: "How exclusive is The Ridges community?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The Ridges is a guard-gated Summerlin community with staffed entry, several distinct villages, and architectural guidelines for every home.",
      },
    },
    {
      "@type": "Question",
      name: "How many homes sell in The Ridges?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Rechat market data shows 56 sales in The Ridges from December 2025 through November 2026, and 50 homes listed for sale in November 2026. With so few sales, prices for any one home depend heavily on the lot, views, and finishes.",
      },
    },
    {
      "@type": "Question",
      name: "Why use Homes by Dr. Jan Duffy for luxury home purchases?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Dr. Jan Duffy brings the discretion and Summerlin luxury expertise essential in high-end transactions. She has access to off-market listings, understands high-end buyer requirements, and provides the confidentiality luxury clients expect.",
      },
    },
  ],
};

export default function TheRidgesPage() {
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
              <span className="text-slate-900">The Ridges</span>
            </nav>
          </div>

          {/* Hero */}
          <div className="max-w-4xl mx-auto text-center mb-16">
            <div className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              Iron Mountain Ranch | Homes by Dr. Jan Duffy
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
              The Ridges Homes
            </h1>
            <p className="text-xl text-slate-600">
              Las Vegas's most prestigious address. Experience The Ridges luxury with{" "}
              <strong>Homes by Dr. Jan Duffy</strong>.
            </p>
          </div>

          <PageHeroImage pathname="/neighborhoods/the-ridges" />

          {/* Market Stats — Rechat market data */}
          <AreaMarketStats area="the-ridges" />

          {/* Main Content */}
          <section className="mb-16 max-w-5xl mx-auto">
            <div className="prose prose-lg max-w-none text-slate-700">
              <h2 className="text-3xl font-bold text-slate-900 mb-6">
                The Ridges: Las Vegas's Ultimate Address for Discerning Buyers
              </h2>
              <p>
                <strong>The Ridges</strong> represents the pinnacle of Las Vegas luxury living. Nestled
                within Summerlin along the foothills of Red Rock Canyon, this ultra-exclusive guard-gated
                community offers estate-quality homes with panoramic views of the Las Vegas Strip, the
                surrounding mountains, and the pristine desert landscape. When the most discerning buyers
                search for Las Vegas luxury, they turn to <strong>Homes by Dr. Jan Duffy</strong>—the
                brand that matches The Ridges' standard of excellence.
              </p>
              <p>
                The Ridges comprises six distinctive villages—Bear's Best, Falcon Ridge, Azure, Talon Ridge,
                Silver Ridge, and Eagle Hills—each offering its own character while maintaining the
                community's standards. Strict architectural guidelines ensure that every home meets
                the community's exacting standards, protecting property values and ensuring a cohesive
                aesthetic throughout.
              </p>
              <p>
                <strong>Homes by Dr. Jan Duffy</strong> has represented buyers
                and sellers in The Ridges with a focus on discretion, sophisticated
                marketing, and introductions to qualified buyers actively seeking premier
                Las Vegas real estate.
              </p>

              {/* Community Highlights */}
              <h3 className="text-2xl font-bold text-slate-900 mt-12 mb-6">Community Highlights</h3>
              <div className="grid md:grid-cols-2 gap-8 not-prose">
                <div className="bg-slate-50 p-6 rounded-xl">
                  <div className="flex items-center mb-4">
                    <Shield className="h-8 w-8 text-blue-600 mr-3" />
                    <h4 className="font-bold text-slate-900 text-lg">Guard Gate & Private Streets</h4>
                  </div>
                  <p className="text-slate-600">
                    The Ridges has a staffed guard gate and private streets, and homes sit on large
                    custom lots, so there is far less traffic than in higher-density neighborhoods.
                  </p>
                </div>
                <div className="bg-slate-50 p-6 rounded-xl">
                  <div className="flex items-center mb-4">
                    <Mountain className="h-8 w-8 text-blue-600 mr-3" />
                    <h4 className="font-bold text-slate-900 text-lg">Unrivaled Views & Location</h4>
                  </div>
                  <p className="text-slate-600">
                    Positioned along Red Rock Canyon's foothills, The Ridges offers views that no other
                    Las Vegas community can match. Properties feature vistas of the Strip's glittering
                    skyline, the rugged Spring Mountains, and the desert floor stretching to the horizon.
                    Bear's Best Golf Club, designed by Jack Nicklaus, winds through the community, adding
                    another layer of prestige.
                  </p>
                </div>
              </div>

              {/* The Six Villages */}
              <h3 className="text-2xl font-bold text-slate-900 mt-12 mb-6">The Six Villages of The Ridges</h3>
              <div className="not-prose grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="bg-white border border-slate-200 rounded-xl p-5">
                  <h5 className="font-bold text-slate-900 mb-2">Bear's Best</h5>
                  <p className="text-slate-600 text-sm">Surrounds Bear's Best Golf Club. Premium golf course lots with Strip and mountain views.</p>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-5">
                  <h5 className="font-bold text-slate-900 mb-2">Falcon Ridge</h5>
                  <p className="text-slate-600 text-sm">Elevated position with panoramic views. Custom estates on large lots.</p>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-5">
                  <h5 className="font-bold text-slate-900 mb-2">Azure</h5>
                  <p className="text-slate-600 text-sm">Contemporary architecture with dramatic Strip views. Modern luxury homes.</p>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-5">
                  <h5 className="font-bold text-slate-900 mb-2">Talon Ridge</h5>
                  <p className="text-slate-600 text-sm">Semi-custom homes with Red Rock backdrop. Entry to The Ridges lifestyle.</p>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-5">
                  <h5 className="font-bold text-slate-900 mb-2">Silver Ridge</h5>
                  <p className="text-slate-600 text-sm">Exclusive custom lot community. Architectural masterpieces.</p>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-5">
                  <h5 className="font-bold text-slate-900 mb-2">Eagle Hills</h5>
                  <p className="text-slate-600 text-sm">Newest village with modern designs. Desert contemporary style.</p>
                </div>
              </div>


              {/* Luxury Amenities */}
              <h3 className="text-2xl font-bold text-slate-900 mt-12 mb-6">Nearby Luxury Amenities</h3>
              <div className="not-prose grid md:grid-cols-2 gap-6">
                <div className="bg-slate-50 rounded-xl p-6">
                  <h5 className="font-bold text-slate-900 mb-3">Golf & Recreation</h5>
                  <ul className="text-slate-600 text-sm space-y-2">
                    <li><strong>Bear's Best Golf Club:</strong> Jack Nicklaus "tribute" course with 18 replica holes from his best designs.</li>
                    <li><strong>Red Rock Country Club:</strong> Two Arnold Palmer courses, just outside The Ridges gates.</li>
                    <li><strong>TPC Las Vegas:</strong> Tournament Players Club course in Summerlin.</li>
                    <li><strong>Red Rock Canyon:</strong> World-class hiking, biking, and rock climbing minutes away.</li>
                  </ul>
                </div>
                <div className="bg-slate-50 rounded-xl p-6">
                  <h5 className="font-bold text-slate-900 mb-3">Shopping & Services</h5>
                  <ul className="text-slate-600 text-sm space-y-2">
                    <li><strong>Downtown Summerlin:</strong> High-end shopping including Apple, Nordstrom, Williams Sonoma.</li>
                    <li><strong>Tivoli Village:</strong> Upscale outdoor shopping with Restoration Hardware, fine dining.</li>
                    <li><strong>Concierge Services:</strong> Private chefs, housekeeping, property management available.</li>
                    <li><strong>Private Aviation:</strong> Henderson Executive Airport for private jet access.</li>
                  </ul>
                </div>
              </div>

              {/* Schools */}
              <h3 className="text-2xl font-bold text-slate-900 mt-12 mb-6">Schools Serving The Ridges</h3>
              <div className="not-prose bg-white border border-slate-200 rounded-xl p-6">
                <p className="text-slate-700 mb-4">
                  The Ridges is served by public schools in the Palo Verde cluster, plus Las Vegas's
                  finest private school options:
                </p>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h5 className="font-bold text-slate-900 mb-2">Public Schools</h5>
                    <ul className="text-slate-600 text-sm space-y-1">
                      <li>• Palo Verde High School</li>
                      <li>• Sig Rogich Middle School</li>
                      <li>• Marion Earl Elementary</li>
                      <li>• Helen Smith Elementary</li>
                    </ul>
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-900 mb-2">Private Schools</h5>
                    <ul className="text-slate-600 text-sm space-y-1">
                      <li>• The Meadows School (K-12)</li>
                      <li>• Bishop Gorman High School</li>
                      <li>• Faith Lutheran Middle & High</li>
                      <li>• Alexander Dawson School</li>
                    </ul>
                  </div>
                </div>
              </div>

              <p className="mt-8">
                Rechat market data shows 56 The Ridges home sales from December 2025 through November 2026, at an average of $3.34 million ($662 a square foot) and about 49 days on market. 50 homes were listed for sale in November 2026. Monthly figures move around, so Dr. Jan prices from recent sales of similar homes nearby.
              </p>
              <p>
                Working with <strong>Homes by Dr. Jan Duffy</strong> in The Ridges means working
                with agents who understand that luxury isn't just about price—it's about lifestyle,
                privacy, and attention to detail. Dr. Jan Duffy provides the white-glove service that
                Ridges buyers and sellers expect, from confidential off-market transactions to coordination
                with architects, designers, and property managers. When the stakes are measured in millions,
                local market expertise provides the trust and expertise that matters.
              </p>
            </div>
          </section>

          {/* Expert Quote */}
          <section className="mb-16 max-w-4xl mx-auto">
            <div className="bg-blue-50 border-l-4 border-blue-600 rounded-lg p-8">
              <blockquote className="text-lg text-slate-700 italic mb-4">
                "The Ridges attracts clients who expect the very best—and they expect discretion,
                market expertise, and flawless execution. In luxury real estate, trust is everything.
                My clients know their privacy is protected and their interests come first.
                That's the difference Dr. Jan Duffy brings to high-end transactions."
              </blockquote>
              <cite className="text-slate-900 font-semibold">
                — Dr. Jan Duffy | Homes by Dr. Jan Duffy
              </cite>
            </div>
          </section>

          {/* FAQ Section */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Frequently Asked Questions About The Ridges
            </h2>
            <div className="space-y-6">
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2">
                  What is the current median home price in The Ridges?
                </h3>
                <p className="text-slate-600">
                  Rechat market data shows 56 The Ridges home sales from December 2025 through November 2026, at an average of $3.34 million ($662 a square foot) and about 49 days on market. 50 homes were listed for sale in November 2026.
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2">
                  How exclusive is The Ridges community?
                </h3>
                <p className="text-slate-600">
                  The Ridges is a guard-gated Summerlin community with staffed entry, several distinct villages, and architectural guidelines for every home.
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2">
                  How many homes sell in The Ridges?
                </h3>
                <p className="text-slate-600">
                  Rechat market data shows 56 sales in The Ridges from December 2025 through November 2026, and 50 homes listed for sale in November 2026. With so few sales, prices for any one home depend heavily on the lot, views, and finishes.
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2">
                  Why use Homes by Dr. Jan Duffy for luxury home purchases?
                </h3>
                <p className="text-slate-600">
                  Dr. Jan Duffy brings the discretion and Summerlin luxury expertise essential in luxury
                  transactions. She has access to off-market listings, understands high-end buyer
                  requirements, and provides the confidentiality luxury clients expect.
                </p>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="text-center bg-blue-600 text-white rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Experience The Ridges Luxury
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Contact Dr. Jan Duffy for a confidential consultation about buying or selling
              in Las Vegas's most prestigious community.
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
