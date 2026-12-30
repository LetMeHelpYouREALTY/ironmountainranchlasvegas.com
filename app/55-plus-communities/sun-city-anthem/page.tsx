import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import Link from "next/link";
import ImrHyperlocalBand from "@/components/sections/ImrHyperlocalBand";
import {
  Phone,
  MapPin,
  Mountain,
  Trophy,
  Shield,
  Dumbbell,
  Users,
  CheckCircle,
} from "lucide-react";
import type { Metadata } from "next";
import SchemaScript from "@/components/SchemaScript";
import {
  generateSeniorCommunitySchema,
  generateFAQSchema,
  combineSchemas,
} from "@/lib/schema";
import PageHeroImage from "@/components/sections/PageHeroImage";

export const metadata: Metadata = {
  alternates: { canonical: "/55-plus-communities/sun-city-anthem" },
  title: "Sun City Anthem Homes for Sale | Homes by Dr. Jan Duffy",
  description:
    "Sun City Anthem in Henderson: 7,144 single-story 55+ homes and three community centers. 339 sales averaging $635,700 in the 12 months to Nov 2026. Dr. Jan Duffy. Call (702) 500-1955.",
  keywords: [
    "Sun City Anthem homes for sale",
    "Sun City Anthem Henderson",
    "55 plus communities Henderson",
    "active adult Henderson",
    "Sun City Anthem",
  ],
};

// Community amenities for schema
const communityAmenities = [
  { name: "Golf Nearby", description: "Resident discounts at the neighboring public Revere Golf Club" },
  { name: "Three Community Centers", description: "Anthem Center, Independence Center and Liberty Center" },
  { name: "Swimming Pools", description: "Five heated pools and three spas" },
  { name: "Fitness Centers", description: "Two fitness centers" },
  { name: "Tennis Courts", description: "12 tennis courts" },
  { name: "Pickleball Courts", description: "16 pickleball courts" },
  { name: "Walking Paths", description: "Green belts, walking paths and bike and jogging paths" },
  { name: "Restaurant", description: "On-site restaurant" },
  { name: "Theater", description: "Production theater that seats 300" },
  { name: "Social Clubs", description: "60+ chartered clubs and groups" },
];

// FAQ data for schema
const sunCityAnthemFaqs = [
  {
    question: "What is the age requirement for Sun City Anthem?",
    answer:
      "Sun City Anthem is an age-restricted 55+ community. Ask for the association's current occupancy rules in the resale package before you buy.",
  },
  {
    question: "What are the HOA fees at Sun City Anthem?",
    answer:
      "Dues depend on the home: the association has a main assessment, plus separate amounts for the gated Pinnacle Village (227 homes) and the villa homes (162). Under Nevada law (NRS 116.4109) you get the resale package with the current dues and have 5 days to cancel after you receive it.",
  },
  {
    question: "What have homes in Sun City Anthem sold for lately?",
    answer:
      "In the 12 months from December 2025 to November 2026, 339 homes sold in Sun City Anthem at an average of $635,700 and about $299 per square foot, with homes on the market an average of 37 days (Source: Rechat market data, Sun City Anthem, Las Vegas Valley). Ask Dr. Jan Duffy for recent sales of the floor plan you want.",
  },
  {
    question: "Is there golf at Sun City Anthem?",
    answer:
      "The association says residents receive special discounts at the neighboring public Revere Golf Club. There is no association-owned golf course inside Sun City Anthem.",
  },
];

// Combined page schemas
const pageSchemas = combineSchemas(
  generateSeniorCommunitySchema({
    name: "Sun City Anthem",
    description:
      "55+ active adult community in Henderson, Nevada, built by Del Webb starting in 1998, with 7,144 single-story homes and three community centers.",
    priceRange: "Average sale $635,700, Dec 2025 to Nov 2026 (Rechat market data)",
    numberOfHomes: 7144,
    yearBuilt: "1998",
    amenities: communityAmenities,
    latitude: 35.9631,
    longitude: -115.0892,
    ageRestriction: "55+",
  }),
  generateFAQSchema(sunCityAnthemFaqs)
);

export default function SunCityAnthemPage() {
  return (
    <>
      {/* Combined JSON-LD Schema: Breadcrumb + ResidentialComplex + FAQ */}
      <SchemaScript schema={pageSchemas} id="sun-city-anthem-schema" />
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
              <span className="text-slate-900">Sun City Anthem</span>
            </nav>
          </div>

          {/* Hero */}
          <div className="max-w-4xl mx-auto text-center mb-16">
            <div className="inline-flex items-center bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <Mountain className="h-4 w-4 mr-2" />
              55+ Community in Henderson
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
              Sun City Anthem
            </h1>
            <p className="text-xl text-slate-600">
              7,144 single-story homes. Three community centers. Mountain and valley views.
            </p>
          </div>

          <PageHeroImage pathname="/55-plus-communities/sun-city-anthem" />

          {/* Quick Stats */}
          <section className="mb-16 bg-slate-900 text-white rounded-2xl p-8 md:p-12 max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold mb-8 text-center">
              Sun City Anthem at a Glance
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-green-400 mb-1">$635,700</div>
                <div className="text-slate-300 text-sm">Average Sale Price (12 mo)</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-400 mb-1">339</div>
                <div className="text-slate-300 text-sm">Homes Sold (12 mo)</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-1">7,144</div>
                <div className="text-slate-300 text-sm">Homes</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-400 mb-1">37 days</div>
                <div className="text-slate-300 text-sm">Average Days on Market</div>
              </div>
            </div>
            <p className="text-center text-slate-300 text-sm mt-6">
              138 homes were listed for sale in November 2026. Average price per square foot over the 12 months: $299.
            </p>
            <p className="text-center text-slate-400 text-xs mt-2">Source: Rechat market data, &ldquo;Sun City Anthem, Las Vegas Valley&rdquo;, December 2025&ndash;November 2026 (all residential). Home count and amenities: Sun City Anthem Community Association.</p>
          </section>

          {/* About */}
          <section className="mb-16 max-w-4xl mx-auto">
            <div className="prose prose-lg max-w-none text-slate-700">
              <h2 className="text-3xl font-bold text-slate-900 mb-6">
                About Sun City Anthem
              </h2>
              <p>
                <strong>Sun City Anthem</strong> is Del Webb's 55+ community in the Anthem area of
                Henderson, established in 1998. The association counts 7,144 single-story homes and
                about 13,000 residents, including 227 homes in the gated Pinnacle Village and 162
                villa homes.
              </p>
              <p>
                The association runs three community centers, five heated pools and three spas, two
                fitness centers, a 300-seat theater, 12 tennis courts, 16 pickleball courts and a
                restaurant, and lists more than 60 chartered clubs. Residents get discounts at the
                neighboring public Revere Golf Club.
              </p>
              <p>
                <strong>Homes by Dr. Jan Duffy</strong> agents know Sun City Anthem intimately.
                Dr. Jan Duffy helps buyers understand the community's various phases, elevation differences,
                and which neighborhoods offer the best mountain or Strip views.
              </p>
            </div>
          </section>

          {/* Before You Buy */}
          <section className="mb-16 max-w-5xl mx-auto">
            <div className="bg-green-50 border-l-4 border-green-600 rounded-r-xl p-8">
              <div className="flex items-start">
                <Shield className="h-8 w-8 text-green-600 mr-4 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-4">
                    Before You Buy in Sun City Anthem
                  </h3>
                  <ul className="text-slate-700 space-y-2">
                    <li>• Ask which assessment applies: main, Pinnacle Village or villa.</li>
                    <li>• Read the resale package. Nevada law (NRS 116.4109) gives you 5 days to cancel after you receive it.</li>
                    <li>• Crime data is public: the Henderson Police Department publishes a crime map online.</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Amenities */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Sun City Anthem Amenities
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white border border-slate-200 rounded-xl p-6">
                <div className="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                  <Trophy className="h-6 w-6 text-green-600" />
                </div>
                <h3 className="font-bold text-slate-900 mb-2">Golf and Paths</h3>
                <ul className="text-slate-600 text-sm space-y-1">
                  <li>• Revere Golf Club next door (public)</li>
                  <li>• Resident discounts</li>
                  <li>• Green belts and walking paths</li>
                  <li>• Bike and jogging paths</li>
                </ul>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-6">
                <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                  <Dumbbell className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="font-bold text-slate-900 mb-2">Three Community Centers</h3>
                <ul className="text-slate-600 text-sm space-y-1">
                  <li>• Five heated pools, three spas</li>
                  <li>• Two fitness centers</li>
                  <li>• 12 tennis, 16 pickleball courts</li>
                  <li>• On-site restaurant</li>
                </ul>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-6">
                <div className="bg-purple-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-purple-600" />
                </div>
                <h3 className="font-bold text-slate-900 mb-2">Active Lifestyle</h3>
                <ul className="text-slate-600 text-sm space-y-1">
                  <li>• 60+ chartered clubs</li>
                  <li>• 300-seat theater</li>
                  <li>• Woodshop and craft rooms</li>
                  <li>• Library and computer lab</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Community Facts */}
          <section className="mb-16 bg-slate-50 rounded-2xl p-8 md:p-12 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-6 text-center">
              Sun City Anthem Community Facts
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6 border border-slate-200">
                <h3 className="font-bold text-slate-900 mb-2">Homes</h3>
                <p className="text-slate-600 text-sm">
                  7,144 single-story homes, including 227 in the gated Pinnacle Village and 162 villa homes.
                </p>
              </div>
              <div className="bg-white rounded-xl p-6 border border-slate-200">
                <h3 className="font-bold text-slate-900 mb-2">Community Centers</h3>
                <p className="text-slate-600 text-sm">
                  Anthem Center, Independence Center and Liberty Center, one with an indoor walking track.
                </p>
              </div>
              <div className="bg-white rounded-xl p-6 border border-slate-200">
                <h3 className="font-bold text-slate-900 mb-2">Established</h3>
                <p className="text-slate-600 text-sm">
                  1998, with about 13,000 residents and about 220 acres maintained by the association.
                </p>
              </div>
              <div className="bg-white rounded-xl p-6 border border-slate-200">
                <h3 className="font-bold text-slate-900 mb-2">Recent Sales</h3>
                <p className="text-slate-600 text-sm">
                  339 homes sold in the 12 months to November 2026, at an average of $635,700
                  (Rechat market data).
                </p>
              </div>
            </div>
          </section>

          {/* Expert Quote */}
          <section className="mb-16 max-w-4xl mx-auto">
            <div className="bg-blue-50 border-l-4 border-blue-600 rounded-r-xl p-8">
              <blockquote className="text-lg text-slate-700 italic mb-4">
                "Sun City Anthem combines everything Henderson is known for—safety, quality, and
                stunning scenery—with the Del Webb lifestyle. The views from the upper sections
                are spectacular, and the Anthem Center rivals any resort clubhouse I've seen.
                As a <strong>Homes by Dr. Jan Duffy</strong> agent, I help buyers find
                the right balance of views, price, and proximity to amenities."
              </blockquote>
              <cite className="text-slate-900 font-semibold">
                — Dr. Jan Duffy | Homes by Dr. Jan Duffy
              </cite>
            </div>
          </section>

          {/* CTA */}
          <section className="text-center bg-green-600 text-white rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Discover Sun City Anthem
            </h2>
            <p className="text-xl text-green-100 mb-8">
              See Sun City Anthem in person. Dr. Jan Duffy provides tours and
              expert guidance for Sun City Anthem home buyers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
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
