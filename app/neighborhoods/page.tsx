import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import Link from "next/link";
import { MapPin, Phone, Home, GraduationCap } from "lucide-react";
import type { Metadata } from "next";
import ImrHyperlocalBand from "@/components/sections/ImrHyperlocalBand";
import PageHeroImage from "@/components/sections/PageHeroImage";
import { AREA_MARKET } from "@/lib/area-market";

export const metadata: Metadata = {
  alternates: { canonical: "/neighborhoods" },
  title: "Iron Mountain Ranch & Las Vegas Neighborhoods | Homes by Dr. Jan Duffy",
  description:
    "Explore Iron Mountain Ranch — our northwest Las Vegas home base — plus Centennial Hills, Skye Canyon, Summerlin, Henderson, and more with Dr. Jan Duffy at Homes by Dr. Jan Duffy.",
  keywords: [
    "Iron Mountain Ranch Las Vegas",
    "Las Vegas neighborhoods",
    "northwest Las Vegas communities",
    "Henderson communities",
    "best neighborhoods Las Vegas",
    "where to live Las Vegas",
  ],
};

// Prices: Rechat market data (see lib/area-market.ts). November 2026 median unless noted.
const neighborhoods = [
  {
    name: "Iron Mountain Ranch",
    slug: "iron-mountain-ranch",
    description:
      "Our home base — 1,703 homes near Iron Mountain Road, gated streets in some sections, neighborhood parks, and Gass Peak views",
    highlights: ["Some Gated Sections", "Gass Peak Views", "Neighborhood Parks", "Near Floyd Lamb Park"],
    features: "Resale homes; landscape association since 2002",
  },
  {
    name: "Summerlin",
    slug: "summerlin",
    description: "Master-planned community on the west side with parks, trails, and Downtown Summerlin",
    highlights: ["Parks & Trails", "Red Rock Views", "Downtown Summerlin", "Golf Courses"],
    features: "Parks, trail network, mix of resale and new homes",
  },
  {
    name: "Henderson",
    slug: "henderson",
    description: "Nevada's second-largest city with many master-planned neighborhoods",
    highlights: ["Lake Las Vegas", "Green Valley", "Parks & Trails", "Master-Planned Areas"],
    features: "Wide range of home sizes and prices",
  },
  {
    name: "Green Valley",
    slug: "green-valley",
    description: "Henderson neighborhoods with mature landscaping, golf courses, and The District",
    highlights: ["Golf Courses", "Walking Trails", "The District", "Mature Trees"],
    features: "Mature landscaping, golf courses, walking trails",
  },
  {
    name: "The Ridges",
    slug: "the-ridges",
    description: "Guard-gated Summerlin community of custom estates",
    highlights: ["Guard-Gated", "Custom Estates", "Bear's Best Golf", "Strip Views"],
    features: "Custom estates, guard gate, golf nearby",
  },
  {
    name: "Southern Highlands",
    slug: "southern-highlands",
    description: "Master-planned southwest community with golf and mountain views",
    highlights: ["Golf Community", "Guard-Gated Sections", "Mountain Views", "Parks"],
    features: "Golf course, guard-gated and open sections",
  },
  {
    name: "North Las Vegas",
    slug: "north-las-vegas",
    description: "Separate city north of Las Vegas with resale homes and new construction",
    highlights: ["New Construction", "Lower Entry Prices", "Aliante", "Craig Ranch Park"],
    features: "New construction and resale, lower entry prices",
  },
  {
    name: "Skye Canyon",
    slug: "skye-canyon",
    description: "Newer master-planned community in northwest Las Vegas with mountain views",
    highlights: ["New Homes", "Mountain Views", "Skye Center", "Trails"],
    features: "Newer homes, community center, trails",
  },
  {
    name: "Centennial Hills",
    slug: "centennial-hills",
    description: "Northwest Las Vegas area with parks, shopping, and mountain access",
    highlights: ["Mountain Access", "Centennial Hills Park", "Shopping"],
    features: "Parks, shopping, hospital nearby",
  },
  {
    name: "Inspirada",
    slug: "inspirada",
    description: "Henderson master-planned community with pools, parks, and newer homes",
    highlights: ["Community Pools", "Walking Trails", "New Construction", "Parks"],
    features: "Newer homes, community pools, parks",
  },
  {
    name: "Mountains Edge",
    slug: "mountains-edge",
    description: "Southwest Las Vegas master-planned community with mountain views and parks",
    highlights: ["Mountain Views", "Parks", "Trails"],
    features: "Parks, trails, mountain views",
  },
];

export default function NeighborhoodsPage() {
  return (
    <>
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Hero */}
          <div className="max-w-4xl mx-auto text-center mb-16">
            <div className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              Iron Mountain Ranch | Homes by Dr. Jan Duffy
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
              Iron Mountain Ranch &amp; Las Vegas Neighborhoods
            </h1>
            <p className="text-xl text-slate-600">
              Day-to-day knowledge of <strong>Iron Mountain Ranch</strong> and northwest Las Vegas,
              plus every major Southern Nevada community, with Dr. Jan Duffy, your{" "}
              <strong>Homes by Dr. Jan Duffy</strong> neighborhood expert
            </p>
          </div>

          <PageHeroImage pathname="/neighborhoods" />

          {/* Neighborhood Grid */}
          <section className="mb-16 max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-6">
              {neighborhoods.map((neighborhood) => (
                <Link
                  key={neighborhood.slug}
                  href={`/neighborhoods/${neighborhood.slug}`}
                  className="bg-white border border-slate-200 rounded-lg p-6 hover:shadow-lg transition-all hover:border-blue-300 group"
                >
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h2 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                        {neighborhood.name}
                      </h2>
                      <p className="text-sm text-slate-500">{neighborhood.features}</p>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-slate-900">{AREA_MARKET[neighborhood.slug]?.price}</div>
                      <div className="text-xs text-slate-500">
                        {AREA_MARKET[neighborhood.slug]?.basis === "twelveMonth"
                          ? "avg. sale, 12 mo. to Nov 2026"
                          : "median sale, Nov 2026"}
                      </div>
                    </div>
                  </div>
                  <p className="text-slate-600 text-sm mb-4">{neighborhood.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {neighborhood.highlights.map((highlight) => (
                      <span
                        key={highlight}
                        className="bg-slate-100 text-slate-700 text-xs px-2 py-1 rounded"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </Link>
              ))}
            </div>
            <p className="text-xs text-slate-500 mt-4 text-center">
              Prices: Rechat market data (all residential), each area as named in Rechat. One month
              of sales in a small community can move the median a lot.
            </p>
          </section>

          {/* Expert Quote */}
          <section className="mb-16 max-w-4xl mx-auto">
            <div className="bg-slate-50 rounded-lg p-8">
              <blockquote className="text-lg text-slate-700 italic mb-4">
                "Every Las Vegas neighborhood has its own personality. My home base is Iron Mountain
                Ranch — nine villages, gated streets, and some of the best square-footage value in
                the valley — but whether you want Summerlin's parks, Green Valley's mature
                landscaping, or the luxury of The Ridges, I'll help you find the community that
                matches your lifestyle. That's the Homes by Dr. Jan Duffy
                difference—personalized guidance backed by hyperlocal expertise."
              </blockquote>
              <cite className="text-slate-900 font-semibold">
                — Dr. Jan Duffy, Homes by Dr. Jan Duffy
              </cite>
            </div>
          </section>

          {/* Neighborhood Services */}
          <section className="mb-16 bg-slate-900 text-white rounded-2xl p-8 md:p-12 max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold mb-8 text-center">Neighborhood Services</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <MapPin className="h-12 w-12 text-blue-400 mx-auto mb-3" />
                <h3 className="font-bold mb-2">Area Tours</h3>
                <p className="text-slate-400 text-sm">
                  Personalized neighborhood tours to help you experience each community firsthand
                </p>
              </div>
              <div className="text-center">
                <GraduationCap className="h-12 w-12 text-blue-400 mx-auto mb-3" />
                <h3 className="font-bold mb-2">School Research</h3>
                <p className="text-slate-400 text-sm">
                  School names near each home and how to check CCSD zoning by address
                </p>
              </div>
              <div className="text-center">
                <Home className="h-12 w-12 text-blue-400 mx-auto mb-3" />
                <h3 className="font-bold mb-2">Home Matching</h3>
                <p className="text-slate-400 text-sm">
                  Find homes that match your criteria in the neighborhoods you love
                </p>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="text-center bg-blue-600 text-white rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Need Help Choosing a Neighborhood?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Dr. Jan Duffy knows every Las Vegas community inside and out. Call for personalized
              neighborhood recommendations.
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

        {/* Last Updated */}
        <div className="text-center text-sm text-slate-500 mt-8">Last Updated: December 26, 2026</div>
      </main>
      <ImrHyperlocalBand topic="neighborhood" />
      <Footer />
    </>
  );
}
