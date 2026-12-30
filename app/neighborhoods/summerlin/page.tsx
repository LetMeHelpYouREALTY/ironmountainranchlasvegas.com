import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import Link from "next/link";
import { Phone, MapPin, TreePine, Mountain, GraduationCap, ShoppingBag } from "lucide-react";
import type { Metadata } from "next";
import SchemaScript from "@/components/SchemaScript";
import ImrHyperlocalBand from "@/components/sections/ImrHyperlocalBand";
import {
  generateFAQSchema,
  generateNeighborhoodSchema,
  combineSchemas,
} from "@/lib/schema";
import PageHeroImage from "@/components/sections/PageHeroImage";
import AreaMarketStats from "@/components/sections/AreaMarketStats";

export const metadata: Metadata = {
  alternates: { canonical: "/neighborhoods/summerlin" },
  title: "Summerlin Homes | Las Vegas Luxury Real Estate",
  description:
    "Find Summerlin homes — Homes by Dr. Jan Duffy. Dr. Jan Duffy offers expert guidance in Las Vegas's premier master-planned community. Call (702) 500-1955.",
  keywords: [
    "Summerlin Homes",
    "Summerlin homes for sale",
    "Summerlin real estate agent",
    "Summerlin Las Vegas",
    "luxury homes Summerlin",
  ],
};

// FAQ data for schema
const summerlinFaqs = [
  {
    question: "What is the current median home price in Summerlin?",
    answer:
      "In November 2026 the median Summerlin sale price was $472,500, down 10.1% from November 2025, with 61 homes sold, 40 days on market and 417 homes listed for sale (Rechat market data). 1,108 homes sold there from December 2025 through November 2026.",
  },
  {
    question: "How long do homes stay on the market in Summerlin?",
    answer:
      "Summerlin homes sold after 40 days on market in November 2026 (Rechat market data). Across the Las Vegas Valley, 69.2% of homes sold in November 2026 went under contract within 60 days (Las Vegas REALTORS®).",
  },
  {
    question: "What makes Summerlin different from other Las Vegas communities?",
    answer:
      "Summerlin.com lists more than 300 parks, more than 200 miles of trails and 10 golf courses across 22,500 acres beside Red Rock Canyon. Development began in 1990, and the community is organized into villages, each built around a park.",
  },
  {
    question: "Why should I use your Iron Mountain Ranch REALTOR® in Summerlin?",
    answer:
      "Dr. Jan Duffy brings deep Summerlin village knowledge—from The Paseos to The Ridges—plus Iron Mountain Ranch experience and hands-on negotiation. That local focus helps buyers compete in Summerlin's market and helps sellers maximize their home's value.",
  },
];

// Combined page schemas
const pageSchemas = combineSchemas(
  generateNeighborhoodSchema({
    name: "Summerlin",
    slug: "summerlin",
    description:
      "22,500-acre master-planned community on the west side of the Las Vegas Valley beside Red Rock Canyon, with 300+ parks and 200+ miles of trails (Summerlin.com).",
    latitude: 36.1672,
    longitude: -115.331,
    containedIn: "Las Vegas",
  }),
  generateFAQSchema(summerlinFaqs)
);

export default function SummerlinPage() {
  return (
    <>
      {/* Combined JSON-LD Schema: Breadcrumb + Place + FAQ */}
      <SchemaScript schema={pageSchemas} id="summerlin-schema" />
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
              <span className="text-slate-900">Summerlin</span>
            </nav>
          </div>

          {/* Hero */}
          <div className="max-w-4xl mx-auto text-center mb-16">
            <div className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              Iron Mountain Ranch | Homes by Dr. Jan Duffy
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
              Summerlin Homes
            </h1>
            <p className="text-xl text-slate-600">
              Discover Las Vegas's premier master-planned community — <strong>Homes by Dr. Jan Duffy</strong>.
            </p>
          </div>

          <PageHeroImage pathname="/neighborhoods/summerlin" />

          {/* Market Stats — Rechat market data */}
          <AreaMarketStats area="summerlin" />

          {/* Main Content */}
          <section className="mb-16 max-w-5xl mx-auto">
            <div className="prose prose-lg max-w-none text-slate-700">
              <h2 className="text-3xl font-bold text-slate-900 mb-6">
                Why Summerlin Is Las Vegas's Most Sought-After Community
              </h2>
              <p>
                <strong>Summerlin</strong> is one of the most searched-for communities in Las Vegas. As a <strong>Homes by Dr. Jan Duffy</strong> agent specializing in Summerlin
                real estate, Dr. Jan Duffy has helped hundreds of families find their perfect home in this
                master-planned community.
              </p>
              <p>
                Development began in 1990, and Summerlin spans 22,500 acres along the
                western rim of the Las Vegas Valley. The community offers an unparalleled lifestyle with Red Rock
                Canyon as its backdrop—providing hiking, biking, and outdoor recreation just minutes from your
                front door. Summerlin.com lists more than 300 parks, more than 200 miles of trails, and 10 golf
                courses (Summerlin.com, 2026).
              </p>
              <p>
                <strong>Homes by Dr. Jan Duffy</strong> has deep roots in Summerlin,
                and our agents understand the nuances of each village—from the atmosphere of
                The Paseos to the luxury estates of The Ridges. Whether you're a first-time buyer looking at
                condos in Affinity or a move-up buyer seeking a custom home in Red Rock Country Club, Dr. Jan
                has the Summerlin expertise to guide you through the process.
              </p>

              {/* Community Highlights */}
              <h3 className="text-2xl font-bold text-slate-900 mt-12 mb-6">Community Highlights</h3>
              <div className="grid md:grid-cols-2 gap-8 not-prose">
                <div className="bg-slate-50 p-6 rounded-xl">
                  <div className="flex items-center mb-4">
                    <Mountain className="h-8 w-8 text-blue-600 mr-3" />
                    <h4 className="font-bold text-slate-900 text-lg">Red Rock Canyon Access</h4>
                  </div>
                  <p className="text-slate-600">
                    Summerlin's western location provides unmatched access to Red Rock Canyon National
                    Conservation Area. Residents enjoy world-class hiking, rock climbing, and scenic drives
                    within a 10-minute drive. The community's trail system connects directly to Red Rock,
                    making outdoor adventures a daily possibility.
                  </p>
                </div>
                <div className="bg-slate-50 p-6 rounded-xl">
                  <div className="flex items-center mb-4">
                    <GraduationCap className="h-8 w-8 text-blue-600 mr-3" />
                    <h4 className="font-bold text-slate-900 text-lg">Nearby Public Schools</h4>
                  </div>
                  <p className="text-slate-600">
                    Summerlin has Clark County School District campuses throughout its villages, plus private
                    schools such as The Meadows School and Bishop Gorman High School. Schools are assigned by
                    address, so check zoning for any home with CCSD.
                  </p>
                </div>
              </div>

              {/* School Districts */}
              <h3 className="text-2xl font-bold text-slate-900 mt-12 mb-6">Summerlin School Districts</h3>
              <div className="not-prose bg-white border border-slate-200 rounded-xl p-6">
                <p className="text-slate-700 mb-4">
                  Summerlin is served by the Clark County School District, plus private schools. Some of
                  the campuses in and near Summerlin are listed below; check zoning for any address with CCSD:
                </p>
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <h5 className="font-bold text-slate-900 mb-2">Elementary Schools</h5>
                    <ul className="text-slate-600 text-sm space-y-1">
                      <li>• Sig Rogich Middle School</li>
                      <li>• William R. Lummis Elementary</li>
                      <li>• Marion Earl Elementary</li>
                      <li>• Helen Smith Elementary</li>
                      <li>• John C. Vanderburg Elementary</li>
                    </ul>
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-900 mb-2">Middle & High Schools</h5>
                    <ul className="text-slate-600 text-sm space-y-1">
                      <li>• Palo Verde High School</li>
                      <li>• West Career & Technical Academy</li>
                      <li>• Del E. Webb Middle School</li>
                      <li>• Sig Rogich Middle School</li>
                      <li>• The Meadows School (Private)</li>
                    </ul>
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-900 mb-2">Private Schools</h5>
                    <ul className="text-slate-600 text-sm space-y-1">
                      <li>• Bishop Gorman High School</li>
                      <li>• The Meadows School (K-12)</li>
                      <li>• Faith Lutheran Middle & High</li>
                      <li>• American Heritage Academy</li>
                      <li>• Pinecrest Academy</li>
                    </ul>
                  </div>
                </div>
              </div>


              {/* Local Amenities */}
              <h3 className="text-2xl font-bold text-slate-900 mt-12 mb-6">Shopping, Dining & Healthcare</h3>
              <div className="not-prose grid md:grid-cols-2 gap-6">
                <div className="bg-slate-50 rounded-xl p-6">
                  <div className="flex items-center mb-4">
                    <ShoppingBag className="h-6 w-6 text-blue-600 mr-2" />
                    <h5 className="font-bold text-slate-900">Shopping & Dining</h5>
                  </div>
                  <ul className="text-slate-600 text-sm space-y-2">
                    <li><strong>Downtown Summerlin:</strong> 125+ stores, restaurants, movie theater. Apple, Nordstrom, Williams Sonoma.</li>
                    <li><strong>Boca Park:</strong> Trader Joe's, Whole Foods, local restaurants on West Charleston.</li>
                    <li><strong>Tivoli Village:</strong> Upscale outdoor shopping with Restoration Hardware, boutiques, and fine dining.</li>
                    <li><strong>Red Rock Casino Resort:</strong> Gaming, spa, multiple restaurants including T-Bones Chophouse.</li>
                  </ul>
                </div>
                <div className="bg-slate-50 rounded-xl p-6">
                  <div className="flex items-center mb-4">
                    <TreePine className="h-6 w-6 text-blue-600 mr-2" />
                    <h5 className="font-bold text-slate-900">Healthcare & Services</h5>
                  </div>
                  <ul className="text-slate-600 text-sm space-y-2">
                    <li><strong>Summerlin Hospital:</strong> Full-service hospital with ER, labor & delivery, cardiology center.</li>
                    <li><strong>Red Rock Medical Campus:</strong> Outpatient surgery, imaging, specialty clinics.</li>
                    <li><strong>Dignity Health:</strong> Multiple urgent care and primary care locations throughout Summerlin.</li>
                    <li><strong>Southwest Medical:</strong> Multi-specialty clinics with pharmacy services.</li>
                  </ul>
                </div>
              </div>

              <p className="mt-8">
                In November 2026 the median Summerlin sale price was $472,500, down 10.1% from November 2025, with 61 homes sold, 40 days on market and 417 homes listed for sale (Rechat market data). 1,108 homes sold there from December 2025 through November 2026. Monthly figures move around, so Dr. Jan prices from recent sales of similar homes nearby.
              </p>
              <p>
                Working with a <strong>Homes by Dr. Jan Duffy</strong> agent gives you access to listings
                before they hit the market, expert negotiation skills, and the backing of a globally trusted brand.
                Dr. Jan Duffy has been licensed since 2008 · 35 years in Las Vegas, which means you'll have insights that online 
                searches simply can't provide—from which streets have the best mountain views to which builders 
                offer the best construction quality.
              </p>
            </div>
          </section>

          {/* Expert Quote */}
          <section className="mb-16 max-w-4xl mx-auto">
            <div className="bg-blue-50 border-l-4 border-blue-600 rounded-lg p-8">
              <blockquote className="text-lg text-slate-700 italic mb-4">
                "Summerlin isn't just a neighborhood—it's a lifestyle. I've been licensed since 2008 · 35 years in Las Vegas, and I can tell you exactly which villages have the floor plans you want, which offer the
                best investment potential, and where you'll find the hidden gems. That local knowledge is
                what sets Homes by Dr. Jan Duffy apart."
              </blockquote>
              <cite className="text-slate-900 font-semibold">
                — Dr. Jan Duffy | Homes by Dr. Jan Duffy
              </cite>
            </div>
          </section>

          {/* FAQ Section */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Frequently Asked Questions About Summerlin Real Estate
            </h2>
            <div className="space-y-6">
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2">
                  What is the current median home price in Summerlin?
                </h3>
                <p className="text-slate-600">
                  In November 2026 the median Summerlin sale price was $472,500, down 10.1% from November 2025, with 61 homes sold, 40 days on market and 417 homes listed for sale (Rechat market data). 1,108 homes sold there from December 2025 through November 2026.
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2">
                  How long do homes stay on the market in Summerlin?
                </h3>
                <p className="text-slate-600">
                  Summerlin homes sold after 40 days on market in November 2026 (Rechat market data).
                  Across the Las Vegas Valley, 69.2% of homes sold in November 2026 went under contract
                  within 60 days (Las Vegas REALTORS®).
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2">
                  What makes Summerlin different from other Las Vegas communities?
                </h3>
                <p className="text-slate-600">
                  Summerlin.com lists more than 300 parks, more than 200 miles of trails and 10 golf
                  courses across 22,500 acres beside Red Rock Canyon. Development began in 1990, and the
                  community is organized into villages, each built around a park.
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2">
                  Why should I use your Iron Mountain Ranch REALTOR® in Summerlin?
                </h3>
                <p className="text-slate-600">
                  Dr. Jan Duffy brings deep Summerlin village knowledge—from The Paseos to The Ridges—plus Iron
                  Mountain Ranch experience and hands-on negotiation. That local focus helps buyers
                  compete in Summerlin's market and helps sellers maximize their home's value.
                </p>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="text-center bg-blue-600 text-white rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Find Your Summerlin Home?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Contact Dr. Jan Duffy, your Summerlin Homes specialist,
              for a personalized home search or free market analysis.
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
