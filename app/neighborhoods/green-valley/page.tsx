import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import Link from "next/link";
import { Phone, TreePine, ShoppingBag, GraduationCap, MapPin } from "lucide-react";
import type { Metadata } from "next";
import ImrHyperlocalBand from "@/components/sections/ImrHyperlocalBand";
import PageHeroImage from "@/components/sections/PageHeroImage";
import AreaMarketStats from "@/components/sections/AreaMarketStats";

export const metadata: Metadata = {
  alternates: { canonical: "/neighborhoods/green-valley" },
  title: "Green Valley Homes | Henderson Real Estate",
  description:
    "Find Green Valley homes — Homes by Dr. Jan Duffy. Dr. Jan Duffy specializes in one of Henderson's older communities. Call (702) 500-1955.",
  keywords: [
    "Green Valley Homes",
    "Green Valley homes for sale",
    "Green Valley Henderson",
    "Green Valley real estate",
    "Green Valley Ranch",
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is the current median home price in Green Valley?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "In November 2026 the median Green Valley sale price was $415,000, down 2.9% from November 2025, with 18 homes sold, 45 days on market and 171 homes listed for sale (Rechat market data). 415 homes sold there from December 2025 through November 2026.",
      },
    },
    {
      "@type": "Question",
      name: "How long do homes stay on the market in Green Valley?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Green Valley homes sold after 45 days on market in November 2026 (Rechat market data). Upgraded homes and those near The District at Green Valley Ranch often draw more interest.",
      },
    },
    {
      "@type": "Question",
      name: "What makes Green Valley different from newer Henderson communities?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Green Valley is one of Henderson's older master-planned areas, so many streets have mature trees and landscaping, and homes range from townhomes to larger single-family homes on bigger lots than many newer communities.",
      },
    },
    {
      "@type": "Question",
      name: "How have Green Valley prices moved?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No one can promise future appreciation. In November 2026 the Green Valley median sale price was $415,000, down 2.9% from a year earlier, and 415 homes sold over the prior 12 months (Rechat market data). Dr. Jan can run the numbers for a specific home.",
      },
    },
  ],
};

export default function GreenValleyPage() {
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
              <span className="text-slate-900">Green Valley</span>
            </nav>
          </div>

          {/* Hero */}
          <div className="max-w-4xl mx-auto text-center mb-16">
            <div className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              Iron Mountain Ranch | Homes by Dr. Jan Duffy
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
              Green Valley Homes
            </h1>
            <p className="text-xl text-slate-600">
              Henderson's original master-planned community. Find your Green Valley home with{" "}
              <strong>Homes by Dr. Jan Duffy</strong>.
            </p>
          </div>

          <PageHeroImage pathname="/neighborhoods/green-valley" />

          {/* Market Stats — Rechat market data */}
          <AreaMarketStats area="green-valley" />

          {/* Main Content */}
          <section className="mb-16 max-w-5xl mx-auto">
            <div className="prose prose-lg max-w-none text-slate-700">
              <h2 className="text-3xl font-bold text-slate-900 mb-6">
                Green Valley: Mature Trees and Tree-Lined Streets in Henderson
              </h2>
              <p>
                <strong>Green Valley</strong> holds a special place in Henderson's history as the city's
                original master-planned community, built out long before most of today&apos;s master
                plans. Today, <strong>Homes by Dr. Jan Duffy</strong> helps buyers and sellers here with
                pricing, tours, and negotiation.
              </p>
              <p>
                What makes Green Valley unique is something that can't be replicated: time. Over three
                decades, the community has grown tall trees and mature landscaping. Homes range from
                townhomes to larger single-family homes, many on bigger lots than newer communities offer,
                with The District at Green Valley Ranch and several golf courses nearby. School assignments
                come from CCSD by address.
              </p>
              <p>
                <strong>Homes by Dr. Jan Duffy</strong> helps buyers and sellers across
                Green Valley. Dr. Jan Duffy knows which streets offer the best
                mountain views, how to check school zoning with CCSD, and which HOAs maintain their
                communities to the highest standards. This institutional knowledge, combined with the
                resources and reputation of local, gives Green Valley buyers and sellers a distinct advantage.
              </p>

              {/* Community Highlights */}
              <h3 className="text-2xl font-bold text-slate-900 mt-12 mb-6">Community Highlights</h3>
              <div className="grid md:grid-cols-2 gap-8 not-prose">
                <div className="bg-slate-50 p-6 rounded-xl">
                  <div className="flex items-center mb-4">
                    <TreePine className="h-8 w-8 text-blue-600 mr-3" />
                    <h4 className="font-bold text-slate-900 text-lg">Mature Landscaping & Character</h4>
                  </div>
                  <p className="text-slate-600">
                    Decades of growth have created tree-lined streets and lush landscaping that newer
                    communities can't match yet. The mature vegetation provides shade,
                    privacy, and a sense of permanence. Many homes feature larger lots than you'll find in
                    newer developments, with mature fruit trees and professional landscaping.
                  </p>
                </div>
                <div className="bg-slate-50 p-6 rounded-xl">
                  <div className="flex items-center mb-4">
                    <ShoppingBag className="h-8 w-8 text-blue-600 mr-3" />
                    <h4 className="font-bold text-slate-900 text-lg">The District at Green Valley Ranch</h4>
                  </div>
                  <p className="text-slate-600">
                    The District is Henderson's premier outdoor shopping and entertainment destination.
                    This pedestrian-friendly center features upscale retailers, diverse dining options,
                    a luxury movie theater, and regular community events. Green Valley residents enjoy
                    easy access to this lifestyle amenity that draws visitors from across the valley.
                  </p>
                </div>
              </div>

              {/* School Districts */}
              <h3 className="text-2xl font-bold text-slate-900 mt-12 mb-6">Green Valley School Districts</h3>
              <div className="not-prose bg-white border border-slate-200 rounded-xl p-6">
                <p className="text-slate-700 mb-4">
                  Green Valley is served by the Clark County School District. Some campuses in the area
                  are listed below; check zoning for any address with CCSD:
                </p>
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <h5 className="font-bold text-slate-900 mb-2">Elementary Schools</h5>
                    <ul className="text-slate-600 text-sm space-y-1">
                      <li>• Elise L. Wolff Elementary</li>
                      <li>• C.T. Sewell Elementary</li>
                      <li>• Gordon McCaw Elementary</li>
                      <li>• John C. Vanderburg Elementary</li>
                      <li>• Gene Ward Elementary</li>
                    </ul>
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-900 mb-2">Middle & High Schools</h5>
                    <ul className="text-slate-600 text-sm space-y-1">
                      <li>• Green Valley High School</li>
                      <li>• Coronado High School</li>
                      <li>• Bob Miller Middle School</li>
                      <li>• Burkholder Middle School</li>
                      <li>• Greenspun Junior High</li>
                    </ul>
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-900 mb-2">Private Options</h5>
                    <ul className="text-slate-600 text-sm space-y-1">
                      <li>• Henderson International School</li>
                      <li>• Pinecrest Academy (Charter)</li>
                      <li>• Coral Academy of Science</li>
                      <li>• St. Peter the Apostle School</li>
                    </ul>
                  </div>
                </div>
              </div>


              {/* Local Amenities */}
              <h3 className="text-2xl font-bold text-slate-900 mt-12 mb-6">Shopping, Dining & Recreation</h3>
              <div className="not-prose grid md:grid-cols-2 gap-6">
                <div className="bg-slate-50 rounded-xl p-6">
                  <h5 className="font-bold text-slate-900 mb-3">Shopping & Entertainment</h5>
                  <ul className="text-slate-600 text-sm space-y-2">
                    <li><strong>The District at Green Valley Ranch:</strong> Premier outdoor shopping with Anthropologie, Crate & Barrel, REI, and 60+ shops.</li>
                    <li><strong>Green Valley Ranch Resort:</strong> Casino, spa, multiple restaurants, concert venue.</li>
                    <li><strong>Trader Joe's & Whole Foods:</strong> Both have Green Valley-area stores.</li>
                    <li><strong>Galleria at Sunset:</strong> 10-minute drive to major mall with Macy's, Dillard's, 140+ stores.</li>
                  </ul>
                </div>
                <div className="bg-slate-50 rounded-xl p-6">
                  <h5 className="font-bold text-slate-900 mb-3">Parks & Recreation</h5>
                  <ul className="text-slate-600 text-sm space-y-2">
                    <li><strong>Whitney Mesa Recreation Area:</strong> Dog park, trails, mountain views.</li>
                    <li><strong>Paseo Verde Park:</strong> 19-acre park with splash pad, tennis courts, playground.</li>
                    <li><strong>Green Valley Athletic Club:</strong> Full-service gym with pools, tennis, dining.</li>
                    <li><strong>Legacy Golf Club:</strong> Challenging 18-hole public course designed by Arthur Hills.</li>
                  </ul>
                </div>
              </div>

              <p className="mt-8">
                In November 2026 the median Green Valley sale price was $415,000, down 2.9% from November 2025, with 18 homes sold, 45 days on market and 171 homes listed for sale (Rechat market data). 415 homes sold there from December 2025 through November 2026. Monthly figures move around, so Dr. Jan prices from recent sales of similar homes nearby.
              </p>
              <p>
                Working with a <strong>Homes by Dr. Jan Duffy</strong> agent in Green Valley
                means understanding the subtle differences between Green Valley proper, Green Valley Ranch,
                and Green Valley South. Each area has distinct characteristics, price points, and lifestyle
                offerings. Dr. Jan Duffy helps buyers navigate these nuances and find the perfect fit—whether
                that's a starter home or a single-story home for someone downsizing, looking to
                downsize without leaving the community they love.
              </p>
            </div>
          </section>

          {/* Expert Quote */}
          <section className="mb-16 max-w-4xl mx-auto">
            <div className="bg-blue-50 border-l-4 border-blue-600 rounded-lg p-8">
              <blockquote className="text-lg text-slate-700 italic mb-4">
                "Green Valley offers something newer communities can't replicate—35 years of established
                neighborhoods, proven schools, and a real sense of community. When clients tell me they
                want tree-lined streets and neighbors who know each other's names, I show them Green Valley.
                It's the original, and still one of the best."
              </blockquote>
              <cite className="text-slate-900 font-semibold">
                — Dr. Jan Duffy | Homes by Dr. Jan Duffy
              </cite>
            </div>
          </section>

          {/* FAQ Section */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Frequently Asked Questions About Green Valley Real Estate
            </h2>
            <div className="space-y-6">
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2">
                  What is the current median home price in Green Valley?
                </h3>
                <p className="text-slate-600">
                  In November 2026 the median Green Valley sale price was $415,000, down 2.9% from November 2025, with 18 homes sold, 45 days on market and 171 homes listed for sale (Rechat market data). 415 homes sold there from December 2025 through November 2026.
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2">
                  How long do homes stay on the market in Green Valley?
                </h3>
                <p className="text-slate-600">
                  Green Valley homes sold after 45 days on market in November 2026 (Rechat market data). Upgraded homes and those near The District at Green Valley Ranch often draw more interest.
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2">
                  What makes Green Valley different from newer Henderson communities?
                </h3>
                <p className="text-slate-600">
                  Green Valley is one of Henderson's older master-planned areas, so many streets have mature trees and landscaping, and homes range from townhomes to larger single-family homes on bigger lots than many newer communities.
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2">
                  How have Green Valley prices moved?
                </h3>
                <p className="text-slate-600">
                  No one can promise future appreciation. In November 2026 the Green Valley median sale price was $415,000, down 2.9% from a year earlier, and 415 homes sold over the prior 12 months (Rechat market data). Dr. Jan can run the numbers for a specific home.
                </p>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="text-center bg-blue-600 text-white rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Discover Green Valley Living
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Contact Dr. Jan Duffy, your Green Valley Homes specialist,
              for expert guidance in Green Valley, one of Southern Nevada&apos;s first master-planned communities.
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
