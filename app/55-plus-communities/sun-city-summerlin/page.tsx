import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import Link from "next/link";
import ImrHyperlocalBand from "@/components/sections/ImrHyperlocalBand";
import {
  Phone,
  MapPin,
  Home as HomeIcon,
  DollarSign,
  Users,
  Dumbbell,
  Trophy,
  Heart,
  Mountain,
  CheckCircle,
} from "lucide-react";
import type { Metadata } from "next";
import PageHeroImage from "@/components/sections/PageHeroImage";

export const metadata: Metadata = {
  alternates: { canonical: "/55-plus-communities/sun-city-summerlin" },
  title: "Sun City Summerlin Homes for Sale | Homes by Dr. Jan Duffy",
  description:
    "Sun City Summerlin: a 55+ community of 7,781 homes with three golf courses and four community centers. 472 sales averaging $504,400 in the 12 months to Nov 2026. Dr. Jan Duffy. Call (702) 500-1955.",
  keywords: [
    "Sun City Summerlin homes for sale",
    "Sun City Summerlin Las Vegas",
    "55 plus communities Summerlin",
    "retirement community Las Vegas",
    "Sun City",
  ],
};

const communitySchema = {
  "@context": "https://schema.org",
  "@type": "Place",
  name: "Sun City Summerlin",
  description: "55+ active adult community in Summerlin, Las Vegas, with 7,781 homes, opened in 1989",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Las Vegas",
    addressRegion: "NV",
    postalCode: "89134",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 36.2048,
    longitude: -115.2954,
  },
};

export default function SunCitySummerlinPage() {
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
              <Link href="/" className="hover:text-blue-600">Home</Link>
              {" / "}
              <Link href="/55-plus-communities" className="hover:text-blue-600">55+ Communities</Link>
              {" / "}
              <span className="text-slate-900">Sun City Summerlin</span>
            </nav>
          </div>

          {/* Hero */}
          <div className="max-w-4xl mx-auto text-center mb-16">
            <div className="inline-flex items-center bg-amber-100 text-amber-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <Trophy className="h-4 w-4 mr-2" />
              55+ Community in Summerlin Since 1989
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
              Sun City Summerlin
            </h1>
            <p className="text-xl text-slate-600">
              7,781 homes. Three 18-hole golf courses. Four community centers. Opened in 1989.
            </p>
          </div>

          <PageHeroImage pathname="/55-plus-communities/sun-city-summerlin" />

          {/* Quick Stats */}
          <section className="mb-16 bg-slate-900 text-white rounded-2xl p-8 md:p-12 max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold mb-8 text-center">
              Sun City Summerlin at a Glance
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-amber-400 mb-1">$504,400</div>
                <div className="text-slate-300 text-sm">Average Sale Price (12 mo)</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-amber-400 mb-1">472</div>
                <div className="text-slate-300 text-sm">Homes Sold (12 mo)</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-1">7,781</div>
                <div className="text-slate-300 text-sm">Homes</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-400 mb-1">34 days</div>
                <div className="text-slate-300 text-sm">Average Days on Market</div>
              </div>
            </div>
            <p className="text-center text-slate-300 text-sm mt-6">
              186 homes were listed for sale in November 2026. Average price per square foot over the 12 months: $296.
            </p>
            <p className="text-center text-slate-400 text-xs mt-2">Source: Rechat market data, &ldquo;Sun City Summerlin, Las Vegas Valley&rdquo;, December 2025&ndash;November 2026 (all residential). Home count and amenities: Sun City Summerlin Community Association.</p>
          </section>

          {/* About */}
          <section className="mb-16 max-w-4xl mx-auto">
            <div className="prose prose-lg max-w-none text-slate-700">
              <h2 className="text-3xl font-bold text-slate-900 mb-6">
                About Sun City Summerlin
              </h2>
              <p>
                <strong>Sun City Summerlin</strong> is a 55+ community on the west side of Las Vegas,
                opened by Del Webb in 1989. The community association counts 7,781 homes and about
                12,500 residents, and says it has more amenities than any other active adult
                community in Las Vegas.
              </p>
              <p>
                The community has three 18-hole golf courses, Highland Falls, Palm Valley and Eagle
                Crest: two full championship courses and one executive course. The association lists four fitness
                centers and five indoor and outdoor pools, including an outdoor Olympic-size pool,
                plus resident clubs that range from ceramics and woodworking to pickleball.
              </p>
              <p>
                <strong>Homes by Dr. Jan Duffy</strong> has helped
                hundreds of buyers find their Sun City Summerlin home. Dr. Jan Duffy understands
                the community's various neighborhoods, floor plans, and which areas offer the best
                value or views.
              </p>
            </div>
          </section>

          {/* Amenities */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Amenities
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white border border-slate-200 rounded-xl p-6">
                <div className="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                  <Trophy className="h-6 w-6 text-green-600" />
                </div>
                <h3 className="font-bold text-slate-900 mb-2">3 Golf Courses</h3>
                <ul className="text-slate-600 text-sm space-y-1">
                  <li>• Highland Falls</li>
                  <li>• Palm Valley</li>
                  <li>• Eagle Crest</li>
                  <li>• 2 championship, 1 executive</li>
                </ul>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-6">
                <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                  <Dumbbell className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="font-bold text-slate-900 mb-2">4 Community Centers</h3>
                <ul className="text-slate-600 text-sm space-y-1">
                  <li>• Mountain Shadows</li>
                  <li>• Sun Shadows</li>
                  <li>• Pinnacle</li>
                  <li>• Desert Vista</li>
                </ul>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-6">
                <div className="bg-purple-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-purple-600" />
                </div>
                <h3 className="font-bold text-slate-900 mb-2">Clubs & Activities</h3>
                <ul className="text-slate-600 text-sm space-y-1">
                  <li>• Sports leagues</li>
                  <li>• Arts & crafts</li>
                  <li>• Travel groups</li>
                  <li>• Social clubs</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Community Facts */}
          <section className="mb-16 bg-slate-50 rounded-2xl p-8 md:p-12 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-6 text-center">
              Sun City Summerlin Community Facts
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6 border border-slate-200">
                <h3 className="font-bold text-slate-900 mb-2">Homes and Residents</h3>
                <p className="text-slate-600 text-sm">
                  7,781 homes and about 12,500 residents, according to the Sun City Summerlin
                  Community Association. Opened by Del Webb in 1989.
                </p>
              </div>
              <div className="bg-white rounded-xl p-6 border border-slate-200">
                <h3 className="font-bold text-slate-900 mb-2">Community Centers</h3>
                <p className="text-slate-600 text-sm">
                  Mountain Shadows, Sun Shadows, Pinnacle and Desert Vista, with four fitness centers
                  and five pools between them.
                </p>
              </div>
              <div className="bg-white rounded-xl p-6 border border-slate-200">
                <h3 className="font-bold text-slate-900 mb-2">Golf</h3>
                <p className="text-slate-600 text-sm">
                  Highland Falls, Palm Valley and Eagle Crest: three 18-hole courses, two full championship and one executive.
                </p>
              </div>
              <div className="bg-white rounded-xl p-6 border border-slate-200">
                <h3 className="font-bold text-slate-900 mb-2">Recent Sales</h3>
                <p className="text-slate-600 text-sm">
                  472 homes sold in the 12 months to November 2026, at an average of $504,400
                  and about $296 per square foot (Rechat market data).
                </p>
              </div>
            </div>
          </section>

          {/* Why Choose */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Why Buyers Choose Sun City Summerlin
            </h2>
            <div className="space-y-4">
              <div className="flex items-start">
                <CheckCircle className="h-6 w-6 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                <div>
                  <strong className="text-slate-900">Check the dues before you write an offer</strong>
                  <p className="text-slate-600 text-sm">
                    Some homes belong to a sub-association as well as the master association. Nevada law (NRS 116.4109)
                    gives you the resale package with current dues and 5 days to cancel after you receive it.
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <CheckCircle className="h-6 w-6 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                <div>
                  <strong className="text-slate-900">Mature landscaping</strong>
                  <p className="text-slate-600 text-sm">
                    Built by Del Webb from 1989 through the mid-1990s, with grown trees and no new construction nearby
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <CheckCircle className="h-6 w-6 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                <div>
                  <strong className="text-slate-900">Proximity to Red Rock Canyon and Summerlin amenities</strong>
                  <p className="text-slate-600 text-sm">
                    Close to Downtown Summerlin shopping and dining and to Red Rock Canyon trails
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <CheckCircle className="h-6 w-6 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                <div>
                  <strong className="text-slate-900">Townhomes, duplexes, villas and houses</strong>
                  <p className="text-slate-600 text-sm">
                    Homes range from about 1,500 to 3,600 square feet, in several home styles
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Expert Quote */}
          <section className="mb-16 max-w-4xl mx-auto">
            <div className="bg-blue-50 border-l-4 border-blue-600 rounded-r-xl p-8">
              <blockquote className="text-lg text-slate-700 italic mb-4">
                "Sun City Summerlin offers the best value in Las Vegas 55+ living. Where else can
                you get three golf courses, four rec centers, and 100+ clubs for under $200/month?
                As a <strong>Homes by Dr. Jan Duffy</strong> agent, I help buyers navigate
                the community's various neighborhoods to find the perfect fit—whether they want
                golf course views, mountain views, or proximity to their favorite rec center."
              </blockquote>
              <cite className="text-slate-900 font-semibold">
                — Dr. Jan Duffy | Homes by Dr. Jan Duffy
              </cite>
            </div>
          </section>

          {/* CTA */}
          <section className="text-center bg-amber-600 text-white rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Explore Sun City Summerlin
            </h2>
            <p className="text-xl text-amber-100 mb-8">
              Ready to see Sun City Summerlin in person? Dr. Jan Duffy offers private
              tours and expert guidance on finding your perfect Sun City Summerlin home.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+17025001955"
                className="inline-flex items-center justify-center bg-white text-amber-600 px-8 py-4 rounded-md font-bold text-lg hover:bg-amber-50 transition-colors"
              >
                <Phone className="h-5 w-5 mr-2" />
                Call (702) 500-1955
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center bg-amber-500 text-white px-8 py-4 rounded-md font-bold text-lg hover:bg-amber-400 transition-colors"
              >
                Schedule a Tour
              </Link>
            </div>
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
        <div className="text-center text-sm text-slate-500 mt-8">Last Updated: December 26, 2026</div>
      </main>
      <ImrHyperlocalBand topic="55plus" />
      <Footer />
    </>
  );
}
