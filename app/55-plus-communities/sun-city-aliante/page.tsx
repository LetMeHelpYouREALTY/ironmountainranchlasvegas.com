import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import Link from "next/link";
import ImrHyperlocalBand from "@/components/sections/ImrHyperlocalBand";
import {
  Phone,
  MapPin,
  DollarSign,
  Trophy,
  Dumbbell,
  Users,
  CheckCircle,
  Car,
  TrendingUp,
} from "lucide-react";
import type { Metadata } from "next";
import PageHeroImage from "@/components/sections/PageHeroImage";

export const metadata: Metadata = {
  alternates: { canonical: "/55-plus-communities/sun-city-aliante" },
  title: "Sun City Aliante Homes for Sale | North Las Vegas 55+ | Dr. Jan Duffy",
  description:
    "Sun City Aliante: 2,028 age-restricted homes in North Las Vegas with a community center and an 18-hole golf course. 104 sales averaging $380,500 in the 12 months to Nov 2026. Dr. Jan Duffy. Call (702) 500-1955.",
  keywords: [
    "Sun City Aliante homes for sale",
    "Sun City Aliante Las Vegas",
    "55 plus communities North Las Vegas",
    "affordable 55+ community Las Vegas",
    "Sun City Aliante HOA fees",
    "Sun City Aliante",
  ],
  openGraph: {
    title: "Sun City Aliante - 55+ Homes in North Las Vegas",
    description:
      "2,028 homes, a community center and an 18-hole golf course. 104 sales averaging $380,500 in the 12 months to Nov 2026. Dr. Jan Duffy.",
    type: "website",
  },
};

const communitySchema = {
  "@context": "https://schema.org",
  "@type": "Place",
  name: "Sun City Aliante",
  description:
    "Age-restricted 55+ community of 2,028 homes in the Aliante area of North Las Vegas",
  address: {
    "@type": "PostalAddress",
    addressLocality: "North Las Vegas",
    addressRegion: "NV",
    postalCode: "89084",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 36.2868,
    longitude: -115.1523,
  },
};

export default function SunCityAliantePage() {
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
              <span className="text-slate-900">Sun City Aliante</span>
            </nav>
          </div>

          {/* Hero */}
          <div className="max-w-4xl mx-auto text-center mb-16">
            <div className="inline-flex items-center bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <DollarSign className="h-4 w-4 mr-2" />
              55+ Community in North Las Vegas
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
              Sun City Aliante
            </h1>
            <p className="text-xl text-slate-600">
              2,028 homes, a community center, tennis and pickleball, and an 18-hole
              golf course that runs through the community.
            </p>
          </div>

          <PageHeroImage pathname="/55-plus-communities/sun-city-aliante" />

          {/* Quick Stats */}
          <section className="mb-16 bg-slate-900 text-white rounded-2xl p-8 md:p-12 max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold mb-8 text-center">
              Sun City Aliante at a Glance
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-green-400 mb-1">
                  $380,500
                </div>
                <div className="text-slate-300 text-sm">Average Sale Price (12 mo)</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-400 mb-1">
                  104
                </div>
                <div className="text-slate-300 text-sm">Homes Sold (12 mo)</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-1">2,028</div>
                <div className="text-slate-300 text-sm">Homes</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-400 mb-1">39 days</div>
                <div className="text-slate-300 text-sm">Average Days on Market</div>
              </div>
            </div>
            <p className="text-center text-slate-300 text-sm mt-6">
              30 homes were listed for sale in November 2026. Average price per square foot over the 12 months: $266.
            </p>
            <p className="text-center text-slate-400 text-xs mt-2">Source: Rechat market data, &ldquo;Sun City Aliante, Las Vegas Valley&rdquo;, December 2025&ndash;November 2026 (all residential). Home count and amenities: Sun City Aliante community association.</p>
          </section>

          {/* About */}
          <section className="mb-16 max-w-4xl mx-auto">
            <div className="prose prose-lg max-w-none text-slate-700">
              <h2 className="text-3xl font-bold text-slate-900 mb-6">
                About Sun City Aliante
              </h2>
              <p>
                <strong>Sun City Aliante</strong> is an age-restricted community of
                2,028 homes inside Aliante, a master plan of more than 6,600
                single-family homes on the north edge of the Las Vegas Valley. The
                association lists 40-plus clubs and special interest groups, from
                tennis and pickleball to mahjong, line dancing and a veterans group.
              </p>
              <p>
                A city-owned 18-hole golf course runs through the community. The
                community center has fitness facilities, and there are tennis and
                pickleball courts. A hotel-casino with a movie theater and
                restaurants is within walking distance.
              </p>
              <p>
                <strong>Homes by Dr. Jan Duffy</strong>{" "}
                helps buyers compare Sun City Aliante with the other
                Sun City communities. Dr. Jan Duffy guides clients through the
                community's various floor plans and helps identify homes that
                offer the best combination of features, location, and price.
              </p>
            </div>
          </section>

          {/* Value Proposition */}
          <section className="mb-16 max-w-5xl mx-auto">
            <div className="bg-green-50 border-l-4 border-green-600 rounded-r-xl p-8">
              <div className="flex items-start">
                <TrendingUp className="h-8 w-8 text-green-600 mr-4 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-4">
                    How the Three Sun City Communities Compare
                  </h3>
                  <p className="text-slate-700 mb-4">
                    Average sale prices for the 12 months from December 2025 to
                    November 2026 (Source: Rechat market data, each community as
                    named by Rechat). Averages mix floor plans and lot sizes.
                  </p>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="bg-white rounded-lg p-4">
                      <div className="text-sm text-slate-500 mb-1">
                        Sun City Aliante
                      </div>
                      <div className="text-xl font-bold text-green-600">
                        $380,500
                      </div>
                      <div className="text-xs text-slate-500">
                        104 sales
                      </div>
                    </div>
                    <div className="bg-white rounded-lg p-4">
                      <div className="text-sm text-slate-500 mb-1">
                        Sun City Summerlin
                      </div>
                      <div className="text-xl font-bold text-slate-600">
                        $504,400
                      </div>
                      <div className="text-xs text-slate-500">
                        472 sales
                      </div>
                    </div>
                    <div className="bg-white rounded-lg p-4">
                      <div className="text-sm text-slate-500 mb-1">
                        Sun City Anthem
                      </div>
                      <div className="text-xl font-bold text-slate-600">
                        $635,700
                      </div>
                      <div className="text-xs text-slate-500">
                        339 sales
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Amenities */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Sun City Aliante Amenities
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white border border-slate-200 rounded-xl p-6">
                <div className="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                  <Trophy className="h-6 w-6 text-green-600" />
                </div>
                <h3 className="font-bold text-slate-900 mb-2">
                  18-Hole Golf Course
                </h3>
                <ul className="text-slate-600 text-sm space-y-1">
                  <li>• City-owned course</li>
                  <li>• Runs through the community</li>
                  <li>• Ask the course about rates</li>
                  <li>• Walking paths nearby</li>
                </ul>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-6">
                <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                  <Dumbbell className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="font-bold text-slate-900 mb-2">
                  Community Center
                </h3>
                <ul className="text-slate-600 text-sm space-y-1">
                  <li>• Fitness facilities</li>
                  <li>• Tennis & pickleball courts</li>
                  <li>• Meeting and activity rooms</li>
                  <li>• Club events</li>
                </ul>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-6">
                <div className="bg-purple-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-purple-600" />
                </div>
                <h3 className="font-bold text-slate-900 mb-2">
                  40+ Clubs & Groups
                </h3>
                <ul className="text-slate-600 text-sm space-y-1">
                  <li>• Tennis & pickleball</li>
                  <li>• Arts & crafts</li>
                  <li>• Line dancing & mahjong</li>
                  <li>• Veterans group</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Location Benefits */}
          <section className="mb-16 bg-slate-50 rounded-2xl p-8 md:p-12 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-6 text-center">
              Location Advantages
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6 border border-slate-200">
                <div className="flex items-start">
                  <Car className="h-6 w-6 text-blue-600 mr-3 flex-shrink-0" />
                  <div>
                    <h3 className="font-bold text-slate-900 mb-2">
                      Easy Freeway Access
                    </h3>
                    <p className="text-slate-600 text-sm">
                      Near the 215 Beltway. The association puts the community about
                      14 miles north of the Las Vegas Strip.
                    </p>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-6 border border-slate-200">
                <div className="flex items-start">
                  <MapPin className="h-6 w-6 text-blue-600 mr-3 flex-shrink-0" />
                  <div>
                    <h3 className="font-bold text-slate-900 mb-2">
                      Aliante Casino & Hotel
                    </h3>
                    <p className="text-slate-600 text-sm">
                      The association says a hotel-casino with a 16-screen cinema and
                      restaurants is within walking distance.
                    </p>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-6 border border-slate-200">
                <div className="flex items-start">
                  <DollarSign className="h-6 w-6 text-blue-600 mr-3 flex-shrink-0" />
                  <div>
                    <h3 className="font-bold text-slate-900 mb-2">
                      Outdoor Recreation Nearby
                    </h3>
                    <p className="text-slate-600 text-sm">
                      The community sits just south of the Sheep Mountain Range and
                      Tule Springs Fossil Beds National Monument.
                    </p>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-6 border border-slate-200">
                <div className="flex items-start">
                  <TrendingUp className="h-6 w-6 text-blue-600 mr-3 flex-shrink-0" />
                  <div>
                    <h3 className="font-bold text-slate-900 mb-2">
                      VA Medical Center
                    </h3>
                    <p className="text-slate-600 text-sm">
                      The association says a VA Medical Center is about six miles
                      away.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Why Choose Sun City Aliante */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Why Buyers Choose Sun City Aliante
            </h2>
            <div className="space-y-4">
              <div className="flex items-start">
                <CheckCircle className="h-6 w-6 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                <div>
                  <strong className="text-slate-900">
                    Lowest average sale price of the three Sun Cities
                  </strong>
                  <p className="text-slate-600 text-sm">
                    $380,500 average over the 12 months to November 2026, against
                    $504,400 in Sun City Summerlin and $635,700 in Sun City Anthem (Rechat market data)
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <CheckCircle className="h-6 w-6 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                <div>
                  <strong className="text-slate-900">
                    Read the dues before you offer
                  </strong>
                  <p className="text-slate-600 text-sm">
                    Nevada law (NRS 116.4109) gives you the resale package with current dues and 5 days to cancel after you receive it
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <CheckCircle className="h-6 w-6 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                <div>
                  <strong className="text-slate-900">
                    Golf, fitness and clubs on site
                  </strong>
                  <p className="text-slate-600 text-sm">
                    A city-owned 18-hole course, a community center with fitness facilities, and 40-plus clubs
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <CheckCircle className="h-6 w-6 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                <div>
                  <strong className="text-slate-900">
                    Part of the larger Aliante master plan
                  </strong>
                  <p className="text-slate-600 text-sm">
                    The association says Aliante has more than 6,600 single-family homes
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Expert Quote */}
          <section className="mb-16 max-w-4xl mx-auto">
            <div className="bg-blue-50 border-l-4 border-blue-600 rounded-r-xl p-8">
              <blockquote className="text-lg text-slate-700 italic mb-4">
                "Sun City Aliante is my top recommendation for buyers who want the
                full Sun City lifestyle at the best possible price. The amenities
                are excellent, the community is active and welcoming, and you
                simply can't beat the value. As a{" "}
                <strong>Homes by Dr. Jan Duffy</strong> agent, I help
                buyers compare all the Sun City options and understand why Aliante
                often makes the most financial sense."
              </blockquote>
              <cite className="text-slate-900 font-semibold">
                — Dr. Jan Duffy | Homes by Dr. Jan Duffy
              </cite>
            </div>
          </section>

          {/* CTA */}
          <section className="text-center bg-green-600 text-white rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Discover Sun City Aliante's Value
            </h2>
            <p className="text-xl text-green-100 mb-8">
              See Sun City Aliante in person. Tour the community with Dr. Jan
              Duffy.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
              <a
                href="tel:+17025001955"
                className="inline-flex items-center justify-center bg-white text-green-600 px-8 py-4 rounded-md font-bold text-lg hover:bg-green-50 transition-colors"
              >
                <Phone className="h-5 w-5 mr-2" />
                Call (702) 500-1955
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center bg-green-500 text-white px-8 py-4 rounded-md font-bold text-lg hover:bg-green-400 transition-colors"
              >
                Schedule a Tour
              </Link>
            </div>
            <p className="text-green-200">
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
