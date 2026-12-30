import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import Link from "next/link";
import ImrHyperlocalBand from "@/components/sections/ImrHyperlocalBand";
import {
  Phone,
  Home as HomeIcon,
  Dumbbell,
  CheckCircle,
} from "lucide-react";
import type { Metadata } from "next";
import PageHeroImage from "@/components/sections/PageHeroImage";

export const metadata: Metadata = {
  alternates: { canonical: "/55-plus-communities/heritage-stonebridge" },
  title: "Heritage at Stonebridge Homes for Sale | Summerlin 55+ | Dr. Jan Duffy",
  description:
    "Heritage at Stonebridge: a gated Lennar 55+ neighborhood in Summerlin with nearly 420 single-story homes and an 8,000 sq ft clubhouse. Dr. Jan Duffy. Call (702) 500-1955.",
  keywords: [
    "Heritage at Stonebridge homes for sale",
    "Heritage Stonebridge Summerlin",
    "Summerlin 55+ communities",
    "Lennar Heritage Summerlin",
    "Heritage Stonebridge",
  ],
  openGraph: {
    title: "Heritage at Stonebridge - 55+ Homes in Summerlin",
    description:
      "Nearly 420 single-story Lennar homes and an 8,000 sq ft clubhouse in the Summerlin village of Stonebridge. Dr. Jan Duffy.",
    type: "website",
  },
};

const communitySchema = {
  "@context": "https://schema.org",
  "@type": "Place",
  name: "Heritage at Stonebridge",
  description:
    "Gated 55+ neighborhood by Lennar in the Summerlin village of Stonebridge, opened in 2021",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Las Vegas",
    addressRegion: "NV",
    postalCode: "89134",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 36.1912,
    longitude: -115.3124,
  },
};

export default function HeritageAtStonebridgePage() {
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
              <span className="text-slate-900">Heritage at Stonebridge</span>
            </nav>
          </div>

          {/* Hero */}
          <div className="max-w-4xl mx-auto text-center mb-16">
            <div className="inline-flex items-center bg-purple-100 text-purple-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <HomeIcon className="h-4 w-4 mr-2" />
              55+ Community in Summerlin
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
              Heritage at Stonebridge
            </h1>
            <p className="text-xl text-slate-600">
              Single-story Lennar homes in the Summerlin village of Stonebridge, with an 8,000 sq ft clubhouse.
            </p>
          </div>

          <PageHeroImage pathname="/55-plus-communities/heritage-stonebridge" />

          {/* Quick Facts */}
          <section className="mb-16 bg-slate-900 text-white rounded-2xl p-8 md:p-12 max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold mb-8 text-center">
              Heritage at Stonebridge at a Glance
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-400 mb-1">~420</div>
                <div className="text-slate-300 text-sm">Single-Family Homes</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-400 mb-1">2021</div>
                <div className="text-slate-300 text-sm">Opened</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-400 mb-1">9</div>
                <div className="text-slate-300 text-sm">Single-Story Floor Plans</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-400 mb-1">1,232+</div>
                <div className="text-slate-300 text-sm">Square Feet</div>
              </div>
            </div>
            <p className="text-center text-slate-300 text-sm mt-6">
              For recent sale prices, ask Dr. Jan Duffy for the closed sales of the floor plan you want.
            </p>
            <p className="text-center text-slate-400 text-xs mt-2">
              Sources: Summerlin (The Howard Hughes Corporation) age-qualified neighborhood overview and its March 10, 2023 article. No Rechat area was available for this community.
            </p>
          </section>

          {/* About */}
          <section className="mb-16 max-w-4xl mx-auto">
            <div className="prose prose-lg max-w-none text-slate-700">
              <h2 className="text-3xl font-bold text-slate-900 mb-6">
                About Heritage at Stonebridge
              </h2>
              <p>
                <strong>Heritage at Stonebridge</strong> is a gated 55+ neighborhood built by Lennar in
                Stonebridge, a village of Summerlin. Summerlin's developer says it opened in August 2021
                with nearly 420 single-family homes in three collections.
              </p>
              <p>
                Lennar offered nine single-story floor plans from 1,232 to 2,873 square feet. The largest
                plan includes a NextGen suite, and RV garages were offered on select homesites.
              </p>
              <p>
                <strong>Homes by Dr. Jan Duffy</strong> helps buyers compare Heritage with the other 55+
                neighborhoods in Summerlin.
              </p>
            </div>
          </section>

          {/* Facts */}
          <section className="mb-16 bg-slate-50 rounded-2xl p-8 md:p-12 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-6 text-center">
              Community Facts
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6 border border-slate-200">
                <h3 className="font-bold text-slate-900 mb-2">Homes</h3>
                <p className="text-slate-600 text-sm">
                  Nearly 420 single-family homes in three collections, according to Summerlin.
                </p>
              </div>
              <div className="bg-white rounded-xl p-6 border border-slate-200">
                <h3 className="font-bold text-slate-900 mb-2">Entry</h3>
                <p className="text-slate-600 text-sm">
                  Summerlin describes the neighborhood as staff-gated.
                </p>
              </div>
              <div className="bg-white rounded-xl p-6 border border-slate-200">
                <h3 className="font-bold text-slate-900 mb-2">Clubhouse</h3>
                <p className="text-slate-600 text-sm">
                  8,000 sq ft clubhouse with pool, spa and fitness center.
                </p>
              </div>
              <div className="bg-white rounded-xl p-6 border border-slate-200">
                <h3 className="font-bold text-slate-900 mb-2">Location</h3>
                <p className="text-slate-600 text-sm">
                  In the Summerlin village of Stonebridge, on the west side of Las Vegas.
                </p>
              </div>
            </div>
          </section>

          {/* Amenities */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-6 text-center">
              Clubhouse Amenities
            </h2>
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <div className="flex items-start">
                <Dumbbell className="h-6 w-6 text-purple-600 mr-3 flex-shrink-0" />
                <ul className="text-slate-600 space-y-1">
                  <li>• Pool and spa</li>
                  <li>• Fitness center</li>
                  <li>• Bocce and pickleball courts</li>
                  <li>• Fire pit and picnic area</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Before You Buy */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-6 text-center">
              Before You Buy
            </h2>
            <div className="space-y-4">
              <div className="flex items-start">
                <CheckCircle className="h-6 w-6 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                <p className="text-slate-600">
                  Read the resale package. Nevada law (NRS 116.4109) gives you the current dues and
                  5 days to cancel after you receive it.
                </p>
              </div>
              <div className="flex items-start">
                <CheckCircle className="h-6 w-6 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                <p className="text-slate-600">
                  Ask whether the home has a NextGen suite or an RV garage, and compare closed sales for the same floor plan.
                </p>
              </div>
            </div>
          </section>

          {/* Expert Quote */}
          <section className="mb-16 max-w-4xl mx-auto">
            <div className="bg-blue-50 border-l-4 border-blue-600 rounded-r-xl p-8">
              <blockquote className="text-lg text-slate-700 italic mb-4">
                "Heritage at Stonebridge attracts buyers who want exclusivity and
                privacy without the sprawl of larger 55+ communities. The
                guard-gated security is genuine—not just a code anyone can get.
                And the location in Summerlin is simply unbeatable. As a{" "}
                <strong>Homes by Dr. Jan Duffy</strong> agent, I help
                buyers who prioritize quality over quantity find their perfect
                fit here."
              </blockquote>
              <cite className="text-slate-900 font-semibold">
                — Dr. Jan Duffy | Homes by Dr. Jan Duffy
              </cite>
            </div>
          </section>

          {/* CTA */}
          <section className="text-center bg-purple-600 text-white rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              See Heritage at Stonebridge
            </h2>
            <p className="text-xl text-purple-100 mb-8">
              Tour Heritage at Stonebridge and compare it with the other Summerlin
              55+ neighborhoods. Tour with Dr. Jan Duffy.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
              <a
                href="tel:+17025001955"
                className="inline-flex items-center justify-center bg-white text-purple-600 px-8 py-4 rounded-md font-bold text-lg hover:bg-purple-50 transition-colors"
              >
                <Phone className="h-5 w-5 mr-2" />
                Call (702) 500-1955
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center bg-purple-500 text-white px-8 py-4 rounded-md font-bold text-lg hover:bg-purple-400 transition-colors"
              >
                Schedule a Tour
              </Link>
            </div>
            <p className="text-purple-200">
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
