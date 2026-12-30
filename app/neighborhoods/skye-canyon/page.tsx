import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import Link from "next/link";
import { Phone, Mountain, Users, Home as HomeIcon, GraduationCap } from "lucide-react";
import type { Metadata } from "next";
import ImrHyperlocalBand from "@/components/sections/ImrHyperlocalBand";
import PageHeroImage from "@/components/sections/PageHeroImage";
import AreaMarketStats from "@/components/sections/AreaMarketStats";

export const metadata: Metadata = {
  alternates: { canonical: "/neighborhoods/skye-canyon" },
  title: "Skye Canyon Homes | Northwest Las Vegas",
  description:
    "Find Skye Canyon homes — Homes by Dr. Jan Duffy. Dr. Jan Duffy specializes in this premier northwest community. Call (702) 500-1955.",
  keywords: [
    "Skye Canyon Homes",
    "Skye Canyon homes for sale",
    "Skye Canyon Las Vegas",
    "northwest Las Vegas homes",
    "new construction Skye Canyon",
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is the current median home price in Skye Canyon?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "In November 2026 the median Skye Canyon sale price was $549,000, up 4.9% from November 2025, with 15 homes sold, 41 days on market and 136 homes listed for sale (Rechat market data). 317 homes sold there from December 2025 through November 2026.",
      },
    },
    {
      "@type": "Question",
      name: "What amenities does Skye Canyon offer?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Skye Canyon Park (15 acres) holds Skye Center and Skye Fitness, which has a Junior Olympic pool, sports field, basketball court, tot lot and splash pad. Eagle Canyon Park and Skye View Park add play areas, splash pads, tennis and pickleball courts and a dog park, and Floyd Lamb Park is nearby (skyecanyon.com).",
      },
    },
    {
      "@type": "Question",
      name: "Which schools are near Skye Canyon?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "skyecanyon.com lists Scherkenbach, Bilbray and Divich elementary schools, Cadwallader and Escobedo middle schools, Arbor View High School and Somerset Academy (charter) near the community. Schools are assigned by address, so check zoning for any home with CCSD.",
      },
    },
    {
      "@type": "Question",
      name: "Why use Homes by Dr. Jan Duffy for Skye Canyon new construction?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Dr. Jan provides free buyer representation on new construction purchases—the builder pays our commission. Dr. Jan Duffy can negotiate upgrades, review contracts, and ensure your interests are protected when builder sales agents work for the builder.",
      },
    },
  ],
};

export default function SkyeCanyonPage() {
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
              <span className="text-slate-900">Skye Canyon</span>
            </nav>
          </div>

          {/* Hero */}
          <div className="max-w-4xl mx-auto text-center mb-16">
            <div className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              Iron Mountain Ranch | Homes by Dr. Jan Duffy
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
              Skye Canyon Homes
            </h1>
            <p className="text-xl text-slate-600">
              Northwest Las Vegas's fastest-growing community. Discover Skye Canyon with{" "}
              <strong>Homes by Dr. Jan Duffy</strong>.
            </p>
          </div>

          <PageHeroImage pathname="/neighborhoods/skye-canyon" />

          {/* Market Stats — Rechat market data */}
          <AreaMarketStats area="skye-canyon" />

          {/* Main Content */}
          <section className="mb-16 max-w-5xl mx-auto">
            <div className="prose prose-lg max-w-none text-slate-700">
              <h2 className="text-3xl font-bold text-slate-900 mb-6">
                Skye Canyon: Newer Homes at U.S. 95 and Skye Canyon Park Drive
              </h2>
              <p>
                <strong>Skye Canyon</strong> is a 1,000-acre master-planned community in northwest Las
                Vegas at U.S. Highway 95 and Skye Canyon Park Drive, planned for 6,500 entry-level,
                move-up and luxury homes (skyecanyon.com). <strong>Homes by Dr. Jan Duffy</strong> helps
                buyers compare its new and resale homes.
              </p>
              <p>
                The center of the community is 15-acre Skye Canyon Park, home to the 8,142-square-foot
                Skye Center and the 9,663-square-foot Skye Fitness, with a Junior Olympic pool, fitness
                studio, sports field, basketball court, tot lot and splash pad. Skye Canyon Marketplace
                adds 250,000 square feet of shops and restaurants, including a Smith&apos;s Marketplace
                (skyecanyon.com).
              </p>
              <p>
                <strong>Homes by Dr. Jan Duffy</strong> offers free buyer
                representation on all Skye Canyon new construction purchases. This is crucial because
                when you walk into a builder's sales center, those agents work for the builder—not you.
                Dr. Jan Duffy represents your interests, negotiates upgrades, reviews contracts for
                hidden pitfalls, and ensures you're getting fair value. This service costs buyers
                nothing—builders pay the commission.
              </p>

              {/* Community Highlights */}
              <h3 className="text-2xl font-bold text-slate-900 mt-12 mb-6">Community Highlights</h3>
              <div className="grid md:grid-cols-2 gap-8 not-prose">
                <div className="bg-slate-50 p-6 rounded-xl">
                  <div className="flex items-center mb-4">
                    <Users className="h-8 w-8 text-blue-600 mr-3" />
                    <h4 className="font-bold text-slate-900 text-lg">Skye Center Amenities</h4>
                  </div>
                  <p className="text-slate-600">
                    Skye Center and Skye Fitness sit in Skye Canyon Park: a Junior Olympic pool, fitness
                    classes, a sports field, a basketball court, a tot lot and a splash pad.
                  </p>
                </div>
                <div className="bg-slate-50 p-6 rounded-xl">
                  <div className="flex items-center mb-4">
                    <Mountain className="h-8 w-8 text-blue-600 mr-3" />
                    <h4 className="font-bold text-slate-900 text-lg">Mountain Views & Open Space</h4>
                  </div>
                  <p className="text-slate-600">
                    Skye Canyon's position at the base of the mountains provides stunning views and
                    easy access to outdoor recreation. Nearby Floyd Lamb Park at Tule Springs is a
                    680-acre City of Las Vegas park with fishing ponds, trails, and the historic Tule
                    Springs Ranch. Skye Canyon has bike lanes and walking paths.
                  </p>
                </div>
              </div>

              {/* Schools */}
              <h3 className="text-2xl font-bold text-slate-900 mt-12 mb-6">Skye Canyon Schools</h3>
              <div className="not-prose bg-white border border-slate-200 rounded-xl p-6">
                <p className="text-slate-700 mb-4">
                  Schools near Skye Canyon, as listed on skyecanyon.com. Schools are assigned by address,
                  so check zoning for any home with CCSD:
                </p>
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <h5 className="font-bold text-slate-900 mb-2">Elementary</h5>
                    <ul className="text-slate-600 text-sm space-y-1">
                      <li>• William and Mary Scherkenbach Elementary</li>
                      <li>• James Bilbray Elementary</li>
                      <li>• Kenneth Divich Elementary</li>
                    </ul>
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-900 mb-2">Middle & High</h5>
                    <ul className="text-slate-600 text-sm space-y-1">
                      <li>• Ralph Cadwallader Middle School</li>
                      <li>• Escobedo Sr. Middle School</li>
                      <li>• Arbor View High School</li>
                    </ul>
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-900 mb-2">Charter/Private</h5>
                    <ul className="text-slate-600 text-sm space-y-1">
                      <li>• Somerset Academy (elementary and middle)</li>
                    </ul>
                  </div>
                </div>
              </div>


              {/* Builders */}
              <h3 className="text-2xl font-bold text-slate-900 mt-12 mb-6">Builders in Skye Canyon</h3>
              <div className="not-prose bg-slate-50 rounded-xl p-6">
                <p className="text-slate-600 text-sm">
                  skyecanyon.com listed Century Communities as a builder in December 2026. Builders and
                  floor plans change, so ask Dr. Jan for the current list and price sheets before you
                  visit a sales office.
                </p>
              </div>

              {/* Amenities */}
              <h3 className="text-2xl font-bold text-slate-900 mt-12 mb-6">Skye Canyon Amenities</h3>
              <div className="not-prose grid md:grid-cols-2 gap-6">
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
                  <h5 className="font-bold text-slate-900 mb-3">Skye Canyon Park (15 acres)</h5>
                  <ul className="text-slate-600 text-sm space-y-2">
                    <li>• Skye Center (8,142 sq ft) with Skye Bistro</li>
                    <li>• Skye Fitness (9,663 sq ft) with a Junior Olympic pool</li>
                    <li>• Fitness class studio and kids programming studio</li>
                    <li>• Sports field and basketball court</li>
                    <li>• Tot lot and splash pad</li>
                  </ul>
                </div>
                <div className="bg-green-50 border border-green-200 rounded-xl p-6">
                  <h5 className="font-bold text-slate-900 mb-3">Outdoor Recreation</h5>
                  <ul className="text-slate-600 text-sm space-y-2">
                    <li>• Eagle Canyon Park: tot lot, splash pad, sports field, basketball</li>
                    <li>• Skye View Park: playground, splash pad, tennis, pickleball, dog park</li>
                    <li>• Bike lanes and walking paths</li>
                    <li>• Floyd Lamb Park at Tule Springs (680 acres) nearby</li>
                  </ul>
                </div>
              </div>

              <p className="mt-8">
                In November 2026 the median Skye Canyon sale price was $549,000, up 4.9% from November 2025, with 15 homes sold, 41 days on market and 136 homes listed for sale (Rechat market data). 317 homes sold there from December 2025 through November 2026. Monthly figures move around, so Dr. Jan prices from recent sales of similar homes nearby.
              </p>
              <p>
                Choosing <strong>Homes by Dr. Jan Duffy</strong> for your Skye Canyon purchase
                means working with agents who know which builders offer the best quality, which lots
                have the best views, and which upgrades deliver the best value.
              </p>
            </div>
          </section>

          {/* Expert Quote */}
          <section className="mb-16 max-w-4xl mx-auto">
            <div className="bg-blue-50 border-l-4 border-blue-600 rounded-lg p-8">
              <blockquote className="text-lg text-slate-700 italic mb-4">
                "Skye Canyon is where buyers want to be right now. The amenities are incredible,
                the homes are modern and energy-efficient, and the community vibe is exactly what people
                are looking for. As your Iron Mountain Ranch REALTOR®, I make sure my clients get
                the best value—whether that's negotiating builder upgrades or finding a resale with
                features already included."
              </blockquote>
              <cite className="text-slate-900 font-semibold">
                — Dr. Jan Duffy | Homes by Dr. Jan Duffy
              </cite>
            </div>
          </section>

          {/* FAQ Section */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Frequently Asked Questions About Skye Canyon
            </h2>
            <div className="space-y-6">
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2">
                  What is the current median home price in Skye Canyon?
                </h3>
                <p className="text-slate-600">
                  In November 2026 the median Skye Canyon sale price was $549,000, up 4.9% from November 2025, with 15 homes sold, 41 days on market and 136 homes listed for sale (Rechat market data). 317 homes sold there from December 2025 through November 2026.
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2">
                  What amenities does Skye Canyon offer?
                </h3>
                <p className="text-slate-600">
                  Skye Canyon Park (15 acres) holds Skye Center and Skye Fitness, which has a Junior Olympic pool, sports field, basketball court, tot lot and splash pad. Eagle Canyon Park and Skye View Park add play areas, splash pads, tennis and pickleball courts and a dog park, and Floyd Lamb Park is nearby (skyecanyon.com).
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2">
                  Which schools are near Skye Canyon?
                </h3>
                <p className="text-slate-600">
                  skyecanyon.com lists Scherkenbach, Bilbray and Divich elementary schools, Cadwallader
                  and Escobedo middle schools, Arbor View High School and Somerset Academy (charter) near
                  the community. Schools are assigned by address, so check zoning for any home with CCSD.
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2">
                  Why use Homes by Dr. Jan Duffy for Skye Canyon new construction?
                </h3>
                <p className="text-slate-600">
                  Dr. Jan provides free buyer representation on new construction purchases—the builder pays
                  our commission. Dr. Jan Duffy can negotiate upgrades, review contracts, and ensure
                  your interests are protected when builder sales agents work for the builder.
                </p>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="text-center bg-blue-600 text-white rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Discover Skye Canyon Living
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Contact Dr. Jan Duffy, your Skye Canyon Homes specialist,
              for expert guidance on new construction and resale homes.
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
