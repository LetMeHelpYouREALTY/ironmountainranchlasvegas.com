import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import Link from "next/link";
import { Phone, Waves, TreePine, GraduationCap, Home as HomeIcon } from "lucide-react";
import type { Metadata } from "next";
import ImrHyperlocalBand from "@/components/sections/ImrHyperlocalBand";
import PageHeroImage from "@/components/sections/PageHeroImage";
import AreaMarketStats from "@/components/sections/AreaMarketStats";

export const metadata: Metadata = {
  alternates: { canonical: "/neighborhoods/inspirada" },
  title: "Inspirada Homes | Henderson Resort Living",
  description:
    "Find Inspirada homes — Homes by Dr. Jan Duffy. Dr. Jan Duffy specializes in Henderson's resort-style community. Call (702) 500-1955.",
  keywords: [
    "Inspirada Homes",
    "Inspirada homes for sale",
    "Inspirada Henderson",
    "Henderson master planned",
    "resort style community",
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is the current median home price in Inspirada?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "In November 2026 the median Inspirada sale price was $500,000, down 14.8% from November 2025, with 17 homes sold, 40 days on market and 133 homes listed for sale (Rechat market data). 335 homes sold there from December 2025 through November 2026.",
      },
    },
    {
      "@type": "Question",
      name: "What amenities does Inspirada offer residents?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Inspirada features resort-style pools with water features, miles of walking trails, multiple parks, sports courts, and community gathering spaces. The HOA maintains these amenities to resort standards, creating a vacation-like atmosphere.",
      },
    },
    {
      "@type": "Question",
      name: "Which schools serve Inspirada?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Inspirada is in the Clark County School District, with several campuses in and near the community. Schools are assigned by address, so check zoning for any home with CCSD.",
      },
    },
    {
      "@type": "Question",
      name: "How have Inspirada prices moved?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No one can promise future appreciation. In November 2026 the Inspirada median sale price was $500,000, down 14.8% from a year earlier, and 335 homes sold over the 12 months to November (Rechat market data).",
      },
    },
  ],
};

export default function InspiradaPage() {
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
              <span className="text-slate-900">Inspirada</span>
            </nav>
          </div>

          {/* Hero */}
          <div className="max-w-4xl mx-auto text-center mb-16">
            <div className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              Iron Mountain Ranch | Homes by Dr. Jan Duffy
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
              Inspirada Homes
            </h1>
            <p className="text-xl text-slate-600">
              Resort-style living in Henderson. Discover Inspirada with{" "}
              <strong>Homes by Dr. Jan Duffy</strong>.
            </p>
          </div>

          <PageHeroImage pathname="/neighborhoods/inspirada" />

          {/* Market Stats — Rechat market data */}
          <AreaMarketStats area="inspirada" />

          {/* Main Content */}
          <section className="mb-16 max-w-5xl mx-auto">
            <div className="prose prose-lg max-w-none text-slate-700">
              <h2 className="text-3xl font-bold text-slate-900 mb-6">
                Inspirada: Henderson's Award-Winning Resort-Style Community
              </h2>
              <p>
                <strong>Inspirada</strong> is a master-planned community in Henderson with community
                pools, parks, and trails, and a mix of newer and resale homes. <strong>Homes by Dr. Jan Duffy</strong>
                is proud to represent buyers and sellers in this exceptional community.
              </p>
              <p>
                The community's amenity package rivals many resorts. Multiple pools feature water
                slides, splash pads, and cabanas. Miles of walking and biking trails wind through
                the community, connecting to neighborhood parks and gathering spaces. Sports courts,
                fitness facilities, and community events create an active, engaged lifestyle that
                brings neighbors together. These amenities aren't afterthoughts—they're central
                to Inspirada's identity.
              </p>
              <p>
                <strong>Homes by Dr. Jan Duffy</strong> provides free
                buyer representation on Inspirada new construction purchases. With multiple builders
                offering homes in the community, navigating options can be overwhelming. Dr. Jan Duffy
                helps buyers compare builders, negotiate upgrades, and avoid common new construction
                pitfalls. For resales, experienced agents identify properties where previous owners made
                smart upgrade decisions, delivering better value than comparable new construction.
              </p>

              {/* Community Highlights */}
              <h3 className="text-2xl font-bold text-slate-900 mt-12 mb-6">Community Highlights</h3>
              <div className="grid md:grid-cols-2 gap-8 not-prose">
                <div className="bg-slate-50 p-6 rounded-xl">
                  <div className="flex items-center mb-4">
                    <Waves className="h-8 w-8 text-blue-600 mr-3" />
                    <h4 className="font-bold text-slate-900 text-lg">Resort-Style Pools & Amenities</h4>
                  </div>
                  <p className="text-slate-600">
                    Inspirada's pools aren't typical community pools—they're resort experiences.
                    Water slides, splash pads for kids, lap lanes for exercise, and shaded cabanas
                    for relaxation create a vacation atmosphere steps from your front door. The
                    HOA maintains these facilities to exceptional standards year-round.
                  </p>
                </div>
                <div className="bg-slate-50 p-6 rounded-xl">
                  <div className="flex items-center mb-4">
                    <TreePine className="h-8 w-8 text-blue-600 mr-3" />
                    <h4 className="font-bold text-slate-900 text-lg">Trails, Parks & Active Living</h4>
                  </div>
                  <p className="text-slate-600">
                    Miles of walking and biking trails connect Inspirada's neighborhoods, parks,
                    and amenity centers. Whether you're training for a marathon or taking an evening
                    stroll, the trail system encourages an active lifestyle. Community events—from
                    outdoor movies to fitness classes—bring neighbors together throughout the year.
                  </p>
                </div>
              </div>

              {/* Schools */}
              <h3 className="text-2xl font-bold text-slate-900 mt-12 mb-6">Inspirada School Districts</h3>
              <div className="not-prose bg-white border border-slate-200 rounded-xl p-6">
                <p className="text-slate-700 mb-4">
                  Inspirada is served by the Clark County School District. Some campuses are listed below;
                  check zoning for any address with CCSD:
                </p>
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <h5 className="font-bold text-slate-900 mb-2">Elementary Schools</h5>
                    <ul className="text-slate-600 text-sm space-y-1">
                      <li>• Inspirada Elementary (New)</li>
                      <li>• Lomie Heard Elementary</li>
                      <li>• Glen Taylor Elementary</li>
                      <li>• Wright Elementary</li>
                    </ul>
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-900 mb-2">Middle & High Schools</h5>
                    <ul className="text-slate-600 text-sm space-y-1">
                      <li>• Coronado High School</li>
                      <li>• Foothill High School</li>
                      <li>• Del Webb Middle School</li>
                      <li>• Mannion Middle School</li>
                    </ul>
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-900 mb-2">Private Options</h5>
                    <ul className="text-slate-600 text-sm space-y-1">
                      <li>• Henderson International</li>
                      <li>• Pinecrest Academy</li>
                      <li>• Coral Academy</li>
                      <li>• The Adelson School</li>
                    </ul>
                  </div>
                </div>
              </div>


              {/* Amenities Detail */}
              <h3 className="text-2xl font-bold text-slate-900 mt-12 mb-6">Inspirada Amenity Centers</h3>
              <div className="not-prose grid md:grid-cols-2 gap-6">
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
                  <h5 className="font-bold text-slate-900 mb-3">Resort Pool Complex</h5>
                  <ul className="text-slate-600 text-sm space-y-2">
                    <li>• Resort-style pool with cabanas</li>
                    <li>• Water slides and splash features</li>
                    <li>• Zero-entry pool</li>
                    <li>• Lap lanes for fitness swimming</li>
                    <li>• Poolside WiFi and refreshments</li>
                    <li>• Extended summer hours</li>
                  </ul>
                </div>
                <div className="bg-green-50 border border-green-200 rounded-xl p-6">
                  <h5 className="font-bold text-slate-900 mb-3">Active Living Amenities</h5>
                  <ul className="text-slate-600 text-sm space-y-2">
                    <li>• Walking and biking trails</li>
                    <li>• Multiple neighborhood parks</li>
                    <li>• Tennis and pickleball courts</li>
                    <li>• Basketball courts</li>
                    <li>• Dog parks</li>
                    <li>• Community fitness classes</li>
                  </ul>
                </div>
              </div>

              {/* Builders */}
              <h3 className="text-2xl font-bold text-slate-900 mt-12 mb-6">Builders in Inspirada</h3>
              <div className="not-prose bg-white border border-slate-200 rounded-xl p-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <ul className="text-slate-600 text-sm space-y-2">
                    <li><strong>Toll Brothers:</strong> Known for upgrades and customization.</li>
                    <li><strong>Beazer Homes:</strong> Energy-efficient designs.</li>
                    <li><strong>Lennar:</strong> "Everything's Included" packages.</li>
                  </ul>
                  <ul className="text-slate-600 text-sm space-y-2">
                    <li><strong>Woodside Homes:</strong> Range of floor plans.</li>
                    <li><strong>Richmond American:</strong> Personalization options.</li>
                    <li><strong>Century Communities:</strong> Modern designs.</li>
                  </ul>
                </div>
              </div>

              <p className="mt-8">
                In November 2026 the median Inspirada sale price was $500,000, down 14.8% from November 2025, with 17 homes sold, 40 days on market and 133 homes listed for sale (Rechat market data). 335 homes sold there from December 2025 through November 2026. Monthly figures move around, so Dr. Jan prices from recent sales of similar homes nearby.
              </p>
              <p>
                Choosing <strong>Homes by Dr. Jan Duffy</strong> for your Inspirada purchase
                means working with agents who understand the community's various neighborhoods, which
                builders offer the best quality, and which lots provide the best value.
              </p>
            </div>
          </section>

          {/* Expert Quote */}
          <section className="mb-16 max-w-4xl mx-auto">
            <div className="bg-blue-50 border-l-4 border-blue-600 rounded-lg p-8">
              <blockquote className="text-lg text-slate-700 italic mb-4">
                "Inspirada isn't just a place to live—it's a lifestyle. Families move here for the
                pools, the trails, and the community events that make weekends special. As a
                Homes by Dr. Jan Duffy agent, I help clients find the specific neighborhood
                within Inspirada that matches how they want to live, whether that's close to the
                main pool complex or on a quiet cul-de-sac backing to open space."
              </blockquote>
              <cite className="text-slate-900 font-semibold">
                — Dr. Jan Duffy | Homes by Dr. Jan Duffy
              </cite>
            </div>
          </section>

          {/* FAQ Section */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Frequently Asked Questions About Inspirada
            </h2>
            <div className="space-y-6">
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2">
                  What is the current median home price in Inspirada?
                </h3>
                <p className="text-slate-600">
                  In November 2026 the median Inspirada sale price was $500,000, down 14.8% from November 2025, with 17 homes sold, 40 days on market and 133 homes listed for sale (Rechat market data). 335 homes sold there from December 2025 through November 2026.
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2">
                  What amenities does Inspirada offer residents?
                </h3>
                <p className="text-slate-600">
                  Inspirada features resort-style pools with water features, miles of walking trails,
                  multiple parks, sports courts, and community gathering spaces. The HOA maintains
                  these amenities to resort standards, creating a vacation-like atmosphere.
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2">
                  Which schools serve Inspirada?
                </h3>
                <p className="text-slate-600">
                  Inspirada is in the Clark County School District, with several campuses in and near the community. Schools are assigned by address, so check zoning for any home with CCSD.
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2">
                  How have Inspirada prices moved?
                </h3>
                <p className="text-slate-600">
                  No one can promise future appreciation. In November 2026 the Inspirada median sale price was $500,000, down 14.8% from a year earlier, and 335 homes sold over the 12 months to November (Rechat market data).
                </p>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="text-center bg-blue-600 text-white rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Experience Inspirada Living
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Contact Dr. Jan Duffy, your Inspirada Homes specialist,
              for expert guidance in Henderson's premier resort-style community.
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
