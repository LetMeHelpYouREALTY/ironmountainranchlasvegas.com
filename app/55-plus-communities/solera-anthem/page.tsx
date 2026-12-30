import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import Link from "next/link";
import ImrHyperlocalBand from "@/components/sections/ImrHyperlocalBand";
import {
  Phone,
  MapPin,
  Shield,
  Home as HomeIcon,
  Dumbbell,
  Users,
  CheckCircle,
  Heart,
  Mountain,
  DollarSign,
} from "lucide-react";
import type { Metadata } from "next";
import PageHeroImage from "@/components/sections/PageHeroImage";

export const metadata: Metadata = {
  alternates: { canonical: "/55-plus-communities/solera-anthem" },
  title: "Solera at Anthem Homes for Sale | Henderson 55+ | Dr. Jan Duffy",
  description:
    "Solera at Anthem: a Del Webb 55+ community in Henderson with one clubhouse, an indoor pool and tennis and pickleball courts. 92 sales averaging $421,600 in the 12 months to Nov 2026. Dr. Jan Duffy. Call (702) 500-1955.",
  keywords: [
    "Solera at Anthem homes for sale",
    "Solera Anthem Henderson",
    "Henderson 55+ communities",
    "Solera at Anthem HOA",
    "Solera Anthem",
  ],
  openGraph: {
    title: "Solera at Anthem - 55+ Homes in Henderson",
    description:
      "One clubhouse, a heated indoor pool, tennis and pickleball. 92 sales averaging $421,600 in the 12 months to Nov 2026. Dr. Jan Duffy.",
    type: "website",
  },
};

const communitySchema = {
  "@context": "https://schema.org",
  "@type": "Place",
  name: "Solera at Anthem",
  description:
    "Age-restricted 55+ community by Del Webb in the Anthem area of Henderson, Nevada",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Henderson",
    addressRegion: "NV",
    postalCode: "89052",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 35.9982,
    longitude: -115.0961,
  },
};

export default function SoleraAnthemPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(communitySchema) }}
      />
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Breadcrumb */}
          <div className="max-w-6xl mx-auto mb-6">
            <nav className="text-sm text-slate-500">
              <Link href="/" className="hover:text-blue-600">
                Home
              </Link>
              {" / "}
              <Link href="/55-plus-communities" className="hover:text-blue-600">
                55+ Communities
              </Link>
              {" / "}
              <span className="text-slate-900">Solera at Anthem</span>
            </nav>
          </div>

          {/* Hero */}
          <div className="max-w-4xl mx-auto text-center mb-16">
            <div className="inline-flex items-center bg-teal-100 text-teal-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <Heart className="h-4 w-4 mr-2" />
              55+ Community in Anthem, Henderson
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
              Solera at Anthem
            </h1>
            <p className="text-xl text-slate-600">
              A smaller Del Webb 55+ community with one clubhouse, a heated indoor
              pool, tennis and pickleball.
            </p>
          </div>

          <PageHeroImage pathname="/55-plus-communities/solera-anthem" />

          {/* Quick Stats */}
          <section className="mb-16 bg-slate-900 text-white rounded-2xl p-8 md:p-12 max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold mb-8 text-center">
              Solera at Anthem Home Sales, 12 Months to November 2026
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-teal-400 mb-1">$421,600</div>
                <div className="text-slate-300 text-sm">Average Sale Price</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-teal-400 mb-1">92</div>
                <div className="text-slate-300 text-sm">Homes Sold</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-1">34 days</div>
                <div className="text-slate-300 text-sm">Average Days on Market</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-teal-400 mb-1">$284</div>
                <div className="text-slate-300 text-sm">Average Price per Sq Ft</div>
              </div>
            </div>
            <p className="text-center text-slate-300 text-sm mt-6">
              30 homes were listed for sale in November 2026.
            </p>
            <p className="text-center text-slate-400 text-xs mt-2">
              Source: Rechat market data, &ldquo;Solera at Anthem, Las Vegas Valley&rdquo;, December
              2025&ndash;November 2026 (all residential). Amenities: Solera at Anthem Community Association.
            </p>
          </section>

          {/* About */}
          <section className="mb-16 max-w-4xl mx-auto">
            <div className="prose prose-lg max-w-none text-slate-700">
              <h2 className="text-3xl font-bold text-slate-900 mb-6">
                About Solera at Anthem
              </h2>
              <p>
                <strong>Solera at Anthem</strong> is an age-restricted 55+
                community built by Del Webb in the Anthem area of Henderson, next
                to Sun City Anthem. It has its own community association, managed
                by FirstService Residential.
              </p>
              <p>
                The association lists one clubhouse with pool tables, ping pong,
                games and meeting and event rooms; a heated indoor pool with
                indoor and outdoor spas; an outdoor pool; a gym; a library; and
                three tennis courts and four pickleball courts.
              </p>
              <p>
                <strong>Homes by Dr. Jan Duffy</strong>{" "}
                helps buyers compare Solera with Sun City Anthem and the other
                55+ communities in the valley, floor plan by floor plan.
              </p>
            </div>
          </section>

          {/* Age Rules */}
          <section className="mb-16 max-w-5xl mx-auto">
            <div className="bg-teal-50 border-l-4 border-teal-600 rounded-r-xl p-8">
              <div className="flex items-start">
                <Users className="h-8 w-8 text-teal-600 mr-4 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-4">
                    Read the Age and Occupancy Rules
                  </h3>
                  <p className="text-slate-700">
                    Solera at Anthem is a 55+ community. Its age and occupancy
                    rules, including the rules for rentals, are in the
                    association&apos;s CC&amp;Rs and its Community Rules &amp;
                    Regulations (effective September 1, 2025). Read both before
                    you write an offer.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Amenities */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Community Amenities
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white border border-slate-200 rounded-xl p-6">
                <div className="bg-teal-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                  <HomeIcon className="h-6 w-6 text-teal-600" />
                </div>
                <h3 className="font-bold text-slate-900 mb-2">Clubhouse</h3>
                <ul className="text-slate-600 text-sm space-y-1">
                  <li>• Pool tables & ping pong</li>
                  <li>• Game room</li>
                  <li>• Meeting & event rooms</li>
                  <li>• Library</li>
                </ul>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-6">
                <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                  <Dumbbell className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="font-bold text-slate-900 mb-2">Pools & Fitness</h3>
                <ul className="text-slate-600 text-sm space-y-1">
                  <li>• Heated indoor pool</li>
                  <li>• Indoor & outdoor spas</li>
                  <li>• Outdoor pool</li>
                  <li>• Gym</li>
                </ul>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-6">
                <div className="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                </div>
                <h3 className="font-bold text-slate-900 mb-2">Courts</h3>
                <ul className="text-slate-600 text-sm space-y-1">
                  <li>• 3 tennis courts</li>
                  <li>• 4 pickleball courts</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Location */}
          <section className="mb-16 bg-slate-50 rounded-2xl p-8 md:p-12 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-6 text-center">
              Location and Buying Tips
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6 border border-slate-200">
                <div className="flex items-start">
                  <Mountain className="h-6 w-6 text-teal-600 mr-3 flex-shrink-0" />
                  <div>
                    <h3 className="font-bold text-slate-900 mb-2">Inside the Anthem Master Plan</h3>
                    <p className="text-slate-600 text-sm">
                      Solera sits in the Anthem area of Henderson, with mountain and valley views.
                    </p>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-6 border border-slate-200">
                <div className="flex items-start">
                  <MapPin className="h-6 w-6 text-teal-600 mr-3 flex-shrink-0" />
                  <div>
                    <h3 className="font-bold text-slate-900 mb-2">Next to Sun City Anthem</h3>
                    <p className="text-slate-600 text-sm">
                      Sun City Anthem and the public Revere Golf Club are close by.
                    </p>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-6 border border-slate-200">
                <div className="flex items-start">
                  <DollarSign className="h-6 w-6 text-teal-600 mr-3 flex-shrink-0" />
                  <div>
                    <h3 className="font-bold text-slate-900 mb-2">Check the Dues</h3>
                    <p className="text-slate-600 text-sm">
                      Nevada law (NRS 116.4109) gives you the resale package with the current
                      dues and 5 days to cancel after you receive it.
                    </p>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-6 border border-slate-200">
                <div className="flex items-start">
                  <Shield className="h-6 w-6 text-teal-600 mr-3 flex-shrink-0" />
                  <div>
                    <h3 className="font-bold text-slate-900 mb-2">Crime Data Is Public</h3>
                    <p className="text-slate-600 text-sm">
                      The Henderson Police Department publishes a crime map online.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Expert Quote */}
          <section className="mb-16 max-w-4xl mx-auto">
            <div className="bg-blue-50 border-l-4 border-blue-600 rounded-r-xl p-8">
              <blockquote className="text-lg text-slate-700 italic mb-4">
                "Solera at Anthem is perfect for buyers who find Sun City
                overwhelming. It's intimate, genuinely guard-gated, and everyone
                is actually 55+. The community feels like a neighborhood, not a
                small city. As a{" "}
                <strong>Homes by Dr. Jan Duffy</strong> agent, I often
                recommend Solera to buyers who prioritize community connection
                over endless amenities."
              </blockquote>
              <cite className="text-slate-900 font-semibold">
                — Dr. Jan Duffy | Homes by Dr. Jan Duffy
              </cite>
            </div>
          </section>

          {/* CTA */}
          <section className="text-center bg-teal-600 text-white rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              See Solera at Anthem
            </h2>
            <p className="text-xl text-teal-100 mb-8">
              Tour Solera at Anthem and compare it with Sun City Anthem. Tour
              with Dr. Jan Duffy.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
              <a
                href="tel:+17025001955"
                className="inline-flex items-center justify-center bg-white text-teal-600 px-8 py-4 rounded-md font-bold text-lg hover:bg-teal-50 transition-colors"
              >
                <Phone className="h-5 w-5 mr-2" />
                Call (702) 500-1955
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center bg-teal-500 text-white px-8 py-4 rounded-md font-bold text-lg hover:bg-teal-400 transition-colors"
              >
                Schedule a Tour
              </Link>
            </div>
            <p className="text-teal-200">
              Here to make your transition smooth, Dr. Jan{" "}
              <span role="img" aria-label="sunshine">
                ☀️
              </span>
            </p>
          </section>
        </div>
        {/* Iron Mountain Ranch downsizing cross-link — hyperlocal focus */}
        <section className="container mx-auto px-4 mt-4">
          <div className="max-w-4xl mx-auto bg-blue-50 border border-blue-200 rounded-xl p-6 text-center">
            <h2 className="text-xl font-bold text-slate-900 mb-2">
              Downsizing from a Larger Home?
            </h2>
            <p className="text-slate-600 text-sm mb-4">
              Many 55+ buyers sell a larger home first. Dr. Jan Duffy works in Iron Mountain Ranch in northwest Las Vegas (89131), a community of 1,703 homes
              with 64 sales at an average of $496,700 in the 12 months to November 2026 (Source: Rechat market
              data, &ldquo;Iron Mountain Ranch&rdquo;) &mdash; and can coordinate your sale and 55+ purchase
              together.
            </p>
            <Link
              href="/neighborhoods/iron-mountain-ranch"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md font-semibold transition-colors"
            >
              Iron Mountain Ranch Home Values
            </Link>
          </div>
        </section>
        <div className="text-center text-sm text-slate-500 mt-8">
          Last Updated: December 26, 2026
        </div>
      </main>
      <ImrHyperlocalBand topic="55plus" />
      <Footer />
    </>
  );
}
