import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import Link from "next/link";
import { Phone, Shield, Mountain, Star, MapPin } from "lucide-react";
import type { Metadata } from "next";
import ImrHyperlocalBand from "@/components/sections/ImrHyperlocalBand";
import PageHeroImage from "@/components/sections/PageHeroImage";
import AreaMarketStats from "@/components/sections/AreaMarketStats";

export const metadata: Metadata = {
  alternates: { canonical: "/neighborhoods/southern-highlands" },
  title: "Southern Highlands Homes | Las Vegas Golf Community",
  description:
    "Find Southern Highlands homes — Homes by Dr. Jan Duffy. Dr. Jan Duffy specializes in this premier golf community. Call (702) 500-1955.",
  keywords: [
    "Southern Highlands Homes",
    "Southern Highlands homes for sale",
    "Southern Highlands golf",
    "Las Vegas golf community",
    "guard gated Las Vegas",
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is the current median home price in Southern Highlands?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "In November 2026 the median Southern Highlands sale price was $637,500, up 16.4% from November 2025, with 10 homes sold, 33 days on market and 119 homes listed for sale (Rechat market data). 264 homes sold there from December 2025 through November 2026.",
      },
    },
    {
      "@type": "Question",
      name: "Does Southern Highlands have guard-gated sections?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, Southern Highlands features multiple guard-gated luxury sections including Southern Highlands Golf Club estates. Non-gated sections share the community parks and amenities.",
      },
    },
    {
      "@type": "Question",
      name: "What is the Southern Highlands Golf Club like?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Southern Highlands Golf Club is a private club with a Robert Trent Jones Jr.-designed course, a clubhouse, and dining.",
      },
    },
    {
      "@type": "Question",
      name: "How does Southern Highlands compare to Summerlin?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Southern Highlands offers similar luxury and amenities to Summerlin but in southwest Las Vegas, providing faster access to the Strip, airport, and I-15. It's ideal for buyers who want premier living with southern valley convenience.",
      },
    },
  ],
};

export default function SouthernHighlandsPage() {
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
              <span className="text-slate-900">Southern Highlands</span>
            </nav>
          </div>

          {/* Hero */}
          <div className="max-w-4xl mx-auto text-center mb-16">
            <div className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              Iron Mountain Ranch | Homes by Dr. Jan Duffy
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
              Southern Highlands Homes
            </h1>
            <p className="text-xl text-slate-600">
              Premier golf course living in southwest Las Vegas. Discover Southern Highlands with{" "}
              <strong>Homes by Dr. Jan Duffy</strong>.
            </p>
          </div>

          <PageHeroImage pathname="/neighborhoods/southern-highlands" />

          {/* Market Stats — Rechat market data */}
          <AreaMarketStats area="southern-highlands" />

          {/* Main Content */}
          <section className="mb-16 max-w-5xl mx-auto">
            <div className="prose prose-lg max-w-none text-slate-700">
              <h2 className="text-3xl font-bold text-slate-900 mb-6">
                Southern Highlands: Southwest Las Vegas's Premier Master-Planned Community
              </h2>
              <p>
                <strong>Southern Highlands</strong> stands as southwest Las Vegas's answer to Summerlin—a
                master-planned community built around a private golf club. For buyers who want golf,
                guard-gated sections, and quick access to the I-15 corridor, <strong>Homes by Dr. Jan
                Duffy</strong> can walk you through each section.
              </p>
              <p>
                The community's crown jewel is the Southern Highlands Golf Club, featuring a stunning
                Robert Trent Jones Jr. designed course that winds through the community's terrain.
                The private club offers members world-class golf, elegant dining, and a social calendar
                that brings the community together. Even non-golfing residents benefit from the course's
                presence—golf course views command premium prices and the manicured greens enhance the
                entire community's aesthetic.
              </p>
              <p>
                <strong>Homes by Dr. Jan Duffy</strong> represents buyers
                and sellers in Southern Highlands. Dr. Jan Duffy has been licensed since 2008 · 35 years in Las Vegas. Dr. Jan Duffy understands the
                community's various sections—from the guard-gated luxury estates surrounding the golf
                course to the neighborhoods in the community's newer phases. Whether
                you're seeking a golf course lot with Strip views or a 4-bedroom home near a park, Dr. Jan
                has the local expertise to guide your search.
              </p>

              {/* Community Highlights */}
              <h3 className="text-2xl font-bold text-slate-900 mt-12 mb-6">Community Highlights</h3>
              <div className="grid md:grid-cols-2 gap-8 not-prose">
                <div className="bg-slate-50 p-6 rounded-xl">
                  <div className="flex items-center mb-4">
                    <Star className="h-8 w-8 text-blue-600 mr-3" />
                    <h4 className="font-bold text-slate-900 text-lg">Private Golf Club</h4>
                  </div>
                  <p className="text-slate-600">
                    The Robert Trent Jones Jr.-designed course at Southern Highlands Golf Club is a
                    private club with a clubhouse, dining, and social events. Golf course lots often
                    carry views of the course and the mountains.
                  </p>
                </div>
                <div className="bg-slate-50 p-6 rounded-xl">
                  <div className="flex items-center mb-4">
                    <Shield className="h-8 w-8 text-blue-600 mr-3" />
                    <h4 className="font-bold text-slate-900 text-lg">Guard-Gated Luxury Sections</h4>
                  </div>
                  <p className="text-slate-600">
                    Multiple guard-gated enclaves within Southern Highlands offer enhanced security
                    and exclusivity. These sections feature custom and semi-custom homes on larger lots,
                    with architectural standards for every home.
                  </p>
                </div>
              </div>

              {/* Schools */}
              <h3 className="text-2xl font-bold text-slate-900 mt-12 mb-6">Southern Highlands School Districts</h3>
              <div className="not-prose bg-white border border-slate-200 rounded-xl p-6">
                <p className="text-slate-700 mb-4">
                  Southern Highlands is served by the Clark County School District. Some campuses in the
                  area are listed below; check zoning for any address with CCSD:
                </p>
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <h5 className="font-bold text-slate-900 mb-2">Elementary Schools</h5>
                    <ul className="text-slate-600 text-sm space-y-1">
                      <li>• Elise Wolff Elementary</li>
                      <li>• Janet Lundahl Elementary</li>
                      <li>• Robert Forbuss Elementary</li>
                      <li>• Floyd Elementary</li>
                    </ul>
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-900 mb-2">Middle & High Schools</h5>
                    <ul className="text-slate-600 text-sm space-y-1">
                      <li>• Coronado High School</li>
                      <li>• Liberty High School</li>
                      <li>• Del Webb Middle School</li>
                      <li>• Mannion Middle School</li>
                    </ul>
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-900 mb-2">Private Options</h5>
                    <ul className="text-slate-600 text-sm space-y-1">
                      <li>• Bishop Gorman High School</li>
                      <li>• Pinecrest Academy</li>
                      <li>• Henderson International</li>
                      <li>• Coral Academy</li>
                    </ul>
                  </div>
                </div>
              </div>

              <p className="text-slate-600 text-sm mt-2 not-prose">
                Southern Highlands sits near the I-15 corridor, the main freeway route to the Strip and
                the airport.
              </p>

              {/* Local Amenities */}
              <h3 className="text-2xl font-bold text-slate-900 mt-12 mb-6">Shopping, Dining & Healthcare</h3>
              <div className="not-prose grid md:grid-cols-2 gap-6">
                <div className="bg-slate-50 rounded-xl p-6">
                  <h5 className="font-bold text-slate-900 mb-3">Shopping & Entertainment</h5>
                  <ul className="text-slate-600 text-sm space-y-2">
                    <li><strong>Southern Highlands Marketplace:</strong> Grocery, restaurants, services within the community.</li>
                    <li><strong>Town Square Las Vegas:</strong> outdoor mall with shops, dining, and a movie theater.</li>
                    <li><strong>Las Vegas Premium Outlets South:</strong> outlet shopping.</li>
                    <li><strong>M Resort Spa Casino:</strong> Adjacent to community—gaming, dining, entertainment.</li>
                  </ul>
                </div>
                <div className="bg-slate-50 rounded-xl p-6">
                  <h5 className="font-bold text-slate-900 mb-3">Healthcare & Services</h5>
                  <ul className="text-slate-600 text-sm space-y-2">
                    <li><strong>St. Rose Dominican - Siena:</strong> full-service hospital.</li>
                    <li><strong>Southern Hills Hospital:</strong> emergency room and hospital services.</li>
                    <li><strong>Southwest Medical:</strong> Multiple urgent care and primary care locations nearby.</li>
                    <li><strong>Dignity Health:</strong> Clinics throughout the southwest valley.</li>
                  </ul>
                </div>
              </div>

              {/* Golf Club Details */}
              <h3 className="text-2xl font-bold text-slate-900 mt-12 mb-6">Southern Highlands Golf Club</h3>
              <div className="not-prose bg-green-50 border border-green-200 rounded-xl p-6">
                <p className="text-slate-700 mb-4">
                  The Robert Trent Jones Jr. designed course is the community's centerpiece, offering
                  private membership to residents and non-residents:
                </p>
                <div className="grid md:grid-cols-2 gap-4">
                  <ul className="text-slate-600 text-sm space-y-2">
                    <li><strong>Membership:</strong> Equity and non-equity options</li>
                    <li><strong>Facilities:</strong> clubhouse and dining</li>
                  </ul>
                  <ul className="text-slate-600 text-sm space-y-2">
                    <li><strong>Practice:</strong> Full range, short game area, putting greens</li>
                    <li><strong>Events:</strong> Private tournaments, member socials</li>
                    <li><strong>Dining:</strong> Multiple restaurants, bars, banquet facilities</li>
                  </ul>
                </div>
              </div>

              <p className="mt-8">
                In November 2026 the median Southern Highlands sale price was $637,500, up 16.4% from November 2025, with 10 homes sold, 33 days on market and 119 homes listed for sale (Rechat market data). 264 homes sold there from December 2025 through November 2026. Monthly figures move around, so Dr. Jan prices from recent sales of similar homes nearby.
              </p>
              <p>
                Choosing <strong>Homes by Dr. Jan Duffy</strong> for Southern Highlands means
                working with agents who understand the community's unique value proposition. Dr. Jan Duffy
                can explain the differences between various sections, which lots offer the best views,
                and how HOA fees vary across the community. This knowledge, combined with Dr. Jan's Iron Mountain Ranch expertise,
                ensures Southern Highlands buyers and sellers receive exceptional service.
              </p>
            </div>
          </section>

          {/* Expert Quote */}
          <section className="mb-16 max-w-4xl mx-auto">
            <div className="bg-blue-50 border-l-4 border-blue-600 rounded-lg p-8">
              <blockquote className="text-lg text-slate-700 italic mb-4">
                "Southern Highlands delivers luxury living at prices that often surprise buyers—especially
                those relocating from California. You get championship golf, guard-gated security, mountain
                views, and nearby public schools, all just 15 minutes from the Strip. As a Homes by Dr. Jan Duffy agent, I help clients see beyond the golf course to the community's full potential."
              </blockquote>
              <cite className="text-slate-900 font-semibold">
                — Dr. Jan Duffy | Homes by Dr. Jan Duffy
              </cite>
            </div>
          </section>

          {/* FAQ Section */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Frequently Asked Questions About Southern Highlands
            </h2>
            <div className="space-y-6">
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2">
                  What is the current median home price in Southern Highlands?
                </h3>
                <p className="text-slate-600">
                  In November 2026 the median Southern Highlands sale price was $637,500, up 16.4% from November 2025, with 10 homes sold, 33 days on market and 119 homes listed for sale (Rechat market data). 264 homes sold there from December 2025 through November 2026.
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2">
                  Does Southern Highlands have guard-gated sections?
                </h3>
                <p className="text-slate-600">
                  Yes, Southern Highlands features multiple guard-gated luxury sections including
                  Southern Highlands Golf Club estates.
                  Non-gated sections also offer excellent value with community amenities.
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2">
                  What is the Southern Highlands Golf Club like?
                </h3>
                <p className="text-slate-600">
                  Southern Highlands Golf Club is a private club with a Robert Trent Jones Jr.-designed course, a clubhouse, and dining.
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2">
                  How does Southern Highlands compare to Summerlin?
                </h3>
                <p className="text-slate-600">
                  Southern Highlands offers similar luxury and amenities to Summerlin but in southwest
                  Las Vegas, providing faster access to the Strip, airport, and I-15. It's ideal for
                  buyers who want premier living with southern valley convenience.
                </p>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="text-center bg-blue-600 text-white rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Explore Southern Highlands Living
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Contact Dr. Jan Duffy, your Southern Highlands Homes specialist,
              for expert guidance in this premier golf community.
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
