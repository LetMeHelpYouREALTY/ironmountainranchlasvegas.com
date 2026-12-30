import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import Link from "next/link";
import { Phone, Mountain, TreePine, DollarSign, Home as HomeIcon } from "lucide-react";
import type { Metadata } from "next";
import ImrHyperlocalBand from "@/components/sections/ImrHyperlocalBand";
import PageHeroImage from "@/components/sections/PageHeroImage";
import AreaMarketStats from "@/components/sections/AreaMarketStats";

export const metadata: Metadata = {
  alternates: { canonical: "/neighborhoods/mountains-edge" },
  title: "Mountains Edge Homes | Southwest Las Vegas",
  description:
    "Find Mountains Edge homes — Homes by Dr. Jan Duffy. Dr. Jan Duffy specializes in this southwest Las Vegas community. Call (702) 500-1955.",
  keywords: [
    "Mountains Edge Homes",
    "Mountains Edge homes for sale",
    "Mountains Edge Las Vegas",
    "southwest Las Vegas homes",
    "affordable Las Vegas",
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is the current median home price in Mountains Edge?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "In November 2026 the median Mountains Edge sale price was $482,450, up 7.4% from November 2025, with 14 homes sold, 38 days on market and 139 homes listed for sale (Rechat market data). 375 homes sold there from December 2025 through November 2026.",
      },
    },
    {
      "@type": "Question",
      name: "What makes Mountains Edge different from other Las Vegas communities?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Mountains Edge has Exploration Peak Park with its summit trail and views, plus neighborhood parks and trails. Its November 2026 median sale price was $482,450 from 14 sales (Rechat market data).",
      },
    },
    {
      "@type": "Question",
      name: "How is the commute from Mountains Edge?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Mountains Edge has quick access to I-215 and I-15 for trips to the Strip, the airport, and Henderson. Drive times depend on where you start and on traffic.",
      },
    },
    {
      "@type": "Question",
      name: "Is new construction available in Mountains Edge?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, several builders offer new construction in Mountains Edge's expanding areas. Dr. Jan provides free buyer representation on new construction purchases, helping buyers navigate builder contracts and negotiate upgrades.",
      },
    },
  ],
};

export default function MountainsEdgePage() {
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
              <span className="text-slate-900">Mountains Edge</span>
            </nav>
          </div>

          {/* Hero */}
          <div className="max-w-4xl mx-auto text-center mb-16">
            <div className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              Iron Mountain Ranch | Homes by Dr. Jan Duffy
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
              Mountains Edge Homes
            </h1>
            <p className="text-xl text-slate-600">
              Affordable luxury in southwest Las Vegas. Find your Mountains Edge home with{" "}
              <strong>Homes by Dr. Jan Duffy</strong>.
            </p>
          </div>

          <PageHeroImage pathname="/neighborhoods/mountains-edge" />

          {/* Market Stats — Rechat market data */}
          <AreaMarketStats area="mountains-edge" />

          {/* Main Content */}
          <section className="mb-16 max-w-5xl mx-auto">
            <div className="prose prose-lg max-w-none text-slate-700">
              <h2 className="text-3xl font-bold text-slate-900 mb-6">
                Mountains Edge: Southwest Las Vegas's Best Value for Master-Planned Living
              </h2>
              <p>
                <strong>Mountains Edge</strong> delivers what many Las Vegas buyers are seeking:
                master-planned community amenities at prices significantly below Summerlin or
                Henderson. This southwest Las Vegas community offers mountain views, large parks, and
                newer homes: its November 2026 median sale price was $482,450 (Rechat market data). <strong>Homes by Dr. Jan Duffy</strong>
                helps value-conscious buyers discover Mountains Edge's potential.
              </p>
              <p>
                The community's best-known park is Exploration Peak Park. From the park's summit, residents
                enjoy panoramic views of the Las Vegas Strip, surrounding mountains, and the desert
                floor stretching to the horizon. It's a daily reminder that Mountains Edge offers
                something special: the combination of suburban convenience with genuine connection
                to Southern Nevada's natural beauty.
              </p>
              <p>
                <strong>Homes by Dr. Jan Duffy</strong> serves Mountains
                Edge buyers with the same commitment to excellence we bring to the valley's luxury
                markets. Dr. Jan Duffy understands that value doesn't mean compromise—it means
                finding the right home at the right price. For buyers comparing Summerlin or Henderson,
                Mountains Edge offers parks, trails, and newer homes at a lower median price.
              </p>

              {/* Community Highlights */}
              <h3 className="text-2xl font-bold text-slate-900 mt-12 mb-6">Community Highlights</h3>
              <div className="grid md:grid-cols-2 gap-8 not-prose">
                <div className="bg-slate-50 p-6 rounded-xl">
                  <div className="flex items-center mb-4">
                    <Mountain className="h-8 w-8 text-blue-600 mr-3" />
                    <h4 className="font-bold text-slate-900 text-lg">Exploration Peak Park</h4>
                  </div>
                  <p className="text-slate-600">
                    Exploration Peak Park has hiking trails, picnic areas, playgrounds, and a summit
                    with views across the valley to the Strip.
                  </p>
                </div>
                <div className="bg-slate-50 p-6 rounded-xl">
                  <div className="flex items-center mb-4">
                    <DollarSign className="h-8 w-8 text-blue-600 mr-3" />
                    <h4 className="font-bold text-slate-900 text-lg">Prices</h4>
                  </div>
                  <p className="text-slate-600">
                    In November 2026 the Mountains Edge median sale price was $482,450 from 14 sales,
                    about $220 a square foot (Rechat market data). Small monthly samples move around,
                    so compare recent sales of similar homes.
                  </p>
                </div>
              </div>

              {/* Schools */}
              <h3 className="text-2xl font-bold text-slate-900 mt-12 mb-6">Mountains Edge School Districts</h3>
              <div className="not-prose bg-white border border-slate-200 rounded-xl p-6">
                <p className="text-slate-700 mb-4">
                  Mountains Edge is served by Clark County School District with several newer schools
                  built for the growing community:
                </p>
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <h5 className="font-bold text-slate-900 mb-2">Elementary Schools</h5>
                    <ul className="text-slate-600 text-sm space-y-1">
                      <li>• Stuckey Elementary</li>
                      <li>• Wright Elementary</li>
                      <li>• Cynthia Cunningham Elementary</li>
                      <li>• Ernest Becker Elementary</li>
                    </ul>
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-900 mb-2">Middle & High Schools</h5>
                    <ul className="text-slate-600 text-sm space-y-1">
                      <li>• Sierra Vista High School</li>
                      <li>• Liberty High School</li>
                      <li>• Mannion Middle School</li>
                      <li>• Del Webb Middle School</li>
                    </ul>
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-900 mb-2">Charter/Private</h5>
                    <ul className="text-slate-600 text-sm space-y-1">
                      <li>• Pinecrest Academy</li>
                      <li>• Coral Academy of Science</li>
                      <li>• Somerset Academy</li>
                      <li>• Bishop Gorman High School</li>
                    </ul>
                  </div>
                </div>
              </div>


              {/* Shopping & Amenities */}
              <h3 className="text-2xl font-bold text-slate-900 mt-12 mb-6">Shopping, Dining & Healthcare</h3>
              <div className="not-prose grid md:grid-cols-2 gap-6">
                <div className="bg-slate-50 rounded-xl p-6">
                  <h5 className="font-bold text-slate-900 mb-3">Shopping & Entertainment</h5>
                  <ul className="text-slate-600 text-sm space-y-2">
                    <li><strong>Mountains Edge Marketplace:</strong> Smith's, CVS, restaurants, services within community</li>
                    <li><strong>Town Square Las Vegas:</strong> outdoor mall with shops, dining, and a movie theater</li>
                    <li><strong>Las Vegas Premium Outlets South:</strong> outlet shopping</li>
                    <li><strong>M Resort Spa Casino:</strong> gaming, dining, spa, entertainment</li>
                  </ul>
                </div>
                <div className="bg-slate-50 rounded-xl p-6">
                  <h5 className="font-bold text-slate-900 mb-3">Healthcare & Services</h5>
                  <ul className="text-slate-600 text-sm space-y-2">
                    <li><strong>Southern Hills Hospital:</strong> full-service hospital with an emergency room</li>
                    <li><strong>St. Rose Dominican - Siena:</strong> hospital</li>
                    <li><strong>Southwest Medical:</strong> Multiple clinics throughout southwest valley</li>
                    <li><strong>Dignity Health:</strong> Urgent care and primary care locations</li>
                  </ul>
                </div>
              </div>

              {/* Parks & Recreation */}
              <h3 className="text-2xl font-bold text-slate-900 mt-12 mb-6">Parks & Recreation</h3>
              <div className="not-prose bg-green-50 border border-green-200 rounded-xl p-6">
                <p className="text-slate-700 mb-4">
                  Mountains Edge features exceptional outdoor amenities centered around Exploration Peak Park:
                </p>
                <div className="grid md:grid-cols-2 gap-4">
                  <ul className="text-slate-600 text-sm space-y-2">
                    <li><strong>Exploration Peak Park:</strong> Hiking trails to the summit with views of the Strip and mountains.</li>
                    <li><strong>Mountains Edge Regional Park:</strong> Sports fields, playground, splash pad, walking trails</li>
                    <li><strong>Community Pools:</strong> Multiple pool facilities throughout the community</li>
                  </ul>
                  <ul className="text-slate-600 text-sm space-y-2">
                    <li><strong>Trail System:</strong> Miles of walking/biking trails connecting neighborhoods</li>
                    <li><strong>Dog Parks:</strong> Multiple off-leash areas for pets</li>
                    <li><strong>Golf:</strong> Rhodes Ranch Golf Club and Southern Highlands Golf Club nearby</li>
                  </ul>
                </div>
              </div>

              <p className="mt-8">
                In November 2026 the median Mountains Edge sale price was $482,450, up 7.4% from November 2025, with 14 homes sold, 38 days on market and 139 homes listed for sale (Rechat market data). 375 homes sold there from December 2025 through November 2026. Monthly figures move around, so Dr. Jan prices from recent sales of similar homes nearby.
              </p>
              <p>
                Working with <strong>Homes by Dr. Jan Duffy</strong> in Mountains Edge means
                getting honest guidance about where the community offers the best value. Dr. Jan Duffy
                helps buyers compare neighborhoods using recent sales, homes
                with the best views, and properties that represent genuine value rather than
                superficial appeal. That expertise—combined with Dr. Jan's commitment to client
                service—ensures Mountains Edge buyers make informed decisions.
              </p>
            </div>
          </section>

          {/* Expert Quote */}
          <section className="mb-16 max-w-4xl mx-auto">
            <div className="bg-blue-50 border-l-4 border-blue-600 rounded-lg p-8">
              <blockquote className="text-lg text-slate-700 italic mb-4">
                "Mountains Edge is where I send buyers who want master-planned living without the
                Summerlin price tag. The park is incredible, the homes are modern, and the value
                is undeniable. As your Iron Mountain Ranch REALTOR®, I help clients see
                that finding the right home isn't about spending the most—it's about spending wisely."
              </blockquote>
              <cite className="text-slate-900 font-semibold">
                — Dr. Jan Duffy | Homes by Dr. Jan Duffy
              </cite>
            </div>
          </section>

          {/* FAQ Section */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Frequently Asked Questions About Mountains Edge
            </h2>
            <div className="space-y-6">
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2">
                  What is the current median home price in Mountains Edge?
                </h3>
                <p className="text-slate-600">
                  In November 2026 the median Mountains Edge sale price was $482,450, up 7.4% from November 2025, with 14 homes sold, 38 days on market and 139 homes listed for sale (Rechat market data). 375 homes sold there from December 2025 through November 2026.
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2">
                  What makes Mountains Edge different from other Las Vegas communities?
                </h3>
                <p className="text-slate-600">
                  Mountains Edge has Exploration Peak Park with its summit trail and views, plus neighborhood parks and trails. Its November 2026 median sale price was $482,450 from 14 sales (Rechat market data).
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2">
                  How is the commute from Mountains Edge?
                </h3>
                <p className="text-slate-600">
                  Mountains Edge has quick access to I-215 and I-15 for trips to the Strip, the airport, and Henderson. Drive times depend on where you start and on traffic.
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2">
                  Is new construction available in Mountains Edge?
                </h3>
                <p className="text-slate-600">
                  Yes, several builders offer new construction in Mountains Edge's expanding areas.
                  Dr. Jan provides free buyer representation on new construction purchases, helping
                  buyers navigate builder contracts and negotiate upgrades.
                </p>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="text-center bg-blue-600 text-white rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Discover Mountains Edge Value
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Contact Dr. Jan Duffy, your Mountains Edge Homes specialist,
              for expert guidance in finding exceptional value in southwest Las Vegas.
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
