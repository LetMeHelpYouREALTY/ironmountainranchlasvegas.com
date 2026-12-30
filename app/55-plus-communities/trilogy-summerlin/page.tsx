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
  alternates: { canonical: "/55-plus-communities/trilogy-summerlin" },
  title: "Trilogy at Summerlin Homes for Sale | Summerlin 55+ | Dr. Jan Duffy",
  description:
    "Trilogy at Summerlin: a guard-gated Shea Homes 55+ community with 354 attached homes and the Outlook Club. Dr. Jan Duffy. Call (702) 500-1955.",
  keywords: [
    "Trilogy at Summerlin homes for sale",
    "Trilogy Summerlin Las Vegas",
    "luxury 55+ community Las Vegas",
    "resort style 55+ Las Vegas",
    "Shea Homes Trilogy",
    "Trilogy Summerlin",
  ],
  openGraph: {
    title: "Trilogy at Summerlin - 55+ Homes in Summerlin",
    description:
      "354 attached Shea Homes residences and the 9,600 sq ft Outlook Club in Summerlin. Dr. Jan Duffy.",
    type: "website",
  },
};

const communitySchema = {
  "@context": "https://schema.org",
  "@type": "Place",
  name: "Trilogy at Summerlin",
  description:
    "Guard-gated 55+ community by Shea Homes in Summerlin with 354 attached homes",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Las Vegas",
    addressRegion: "NV",
    postalCode: "89135",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 36.1523,
    longitude: -115.3456,
  },
};

export default function TrilogySummerlinPage() {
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
              <span className="text-slate-900">Trilogy at Summerlin</span>
            </nav>
          </div>

          {/* Hero */}
          <div className="max-w-4xl mx-auto text-center mb-16">
            <div className="inline-flex items-center bg-rose-100 text-rose-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <HomeIcon className="h-4 w-4 mr-2" />
              55+ Community in Summerlin
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
              Trilogy at Summerlin
            </h1>
            <p className="text-xl text-slate-600">
              Attached Shea Homes residences near Town Center Drive and Flamingo Road, built around the Outlook Club.
            </p>
          </div>

          <PageHeroImage pathname="/55-plus-communities/trilogy-summerlin" />

          {/* Quick Facts */}
          <section className="mb-16 bg-slate-900 text-white rounded-2xl p-8 md:p-12 max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold mb-8 text-center">
              Trilogy at Summerlin at a Glance
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-rose-400 mb-1">354</div>
                <div className="text-slate-300 text-sm">Attached Homes</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-rose-400 mb-1">54</div>
                <div className="text-slate-300 text-sm">Acres</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-rose-400 mb-1">13</div>
                <div className="text-slate-300 text-sm">Floor Plans</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-rose-400 mb-1">9,600</div>
                <div className="text-slate-300 text-sm">Sq Ft Club (Indoor)</div>
              </div>
            </div>
            <p className="text-center text-slate-300 text-sm mt-6">
              For recent sale prices, ask Dr. Jan Duffy for the closed sales of the floor plan you want.
            </p>
            <p className="text-center text-slate-400 text-xs mt-2">
              Sources: Summerlin (The Howard Hughes Corporation) age-qualified neighborhood overview and its Shea Homes and Outlook Club articles. No Rechat area matched this community by name.
            </p>
          </section>

          {/* About */}
          <section className="mb-16 max-w-4xl mx-auto">
            <div className="prose prose-lg max-w-none text-slate-700">
              <h2 className="text-3xl font-bold text-slate-900 mb-6">
                About Trilogy at Summerlin
              </h2>
              <p>
                <strong>Trilogy at Summerlin</strong> is a guard-gated 55+ community built by Shea Homes in
                the South Square village of Summerlin, near Town Center Drive and Flamingo Road.
                Summerlin's developer lists 354 attached homes on 54 acres.
              </p>
              <p>
                The homes come in three collections with 13 floor plans: paired, courtyard and vertical
                duplex plans. The main living areas and the primary suite are on one level.
              </p>
              <p>
                <strong>Homes by Dr. Jan Duffy</strong> helps buyers compare Trilogy with the other 55+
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
                  354 attached homes in three collections, according to Summerlin.
                </p>
              </div>
              <div className="bg-white rounded-xl p-6 border border-slate-200">
                <h3 className="font-bold text-slate-900 mb-2">Entry</h3>
                <p className="text-slate-600 text-sm">
                  Summerlin describes Trilogy as guard-gated.
                </p>
              </div>
              <div className="bg-white rounded-xl p-6 border border-slate-200">
                <h3 className="font-bold text-slate-900 mb-2">Outlook Club</h3>
                <p className="text-slate-600 text-sm">
                  9,600 sq ft of indoor space and 2,100 sq ft of outdoor space.
                </p>
              </div>
              <div className="bg-white rounded-xl p-6 border border-slate-200">
                <h3 className="font-bold text-slate-900 mb-2">Builder</h3>
                <p className="text-slate-600 text-sm">
                  Shea Homes, which runs a national Trilogy lifestyle program across its communities.
                </p>
              </div>
            </div>
          </section>

          {/* Amenities */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-6 text-center">
              Outlook Club Amenities
            </h2>
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <div className="flex items-start">
                <Dumbbell className="h-6 w-6 text-rose-600 mr-3 flex-shrink-0" />
                <ul className="text-slate-600 space-y-1">
                  <li>• Amelia's Kitchen culinary studio</li>
                  <li>• The Overlook, a second-floor lounge with Strip views</li>
                  <li>• Resort-style pool</li>
                  <li>• Fitness studio</li>
                  <li>• Bocce and pickleball courts</li>
                  <li>• Zen garden and dog park</li>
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
                  Ask about the club membership and the current dues, and compare closed sales for the same collection.
                </p>
              </div>
            </div>
          </section>

          {/* Expert Quote */}
          <section className="mb-16 max-w-4xl mx-auto">
            <div className="bg-blue-50 border-l-4 border-blue-600 rounded-r-xl p-8">
              <blockquote className="text-lg text-slate-700 italic mb-4">
                "Trilogy at Summerlin is for buyers who want more than a 55+
                community—they want a lifestyle. The on-site restaurant, spa, and
                contemporary homes create an experience you simply can't find
                elsewhere. As a{" "}
                <strong>Homes by Dr. Jan Duffy</strong> agent serving
                luxury 55+ buyers, I recommend Trilogy to those who appreciate
                quality and won't settle for ordinary."
              </blockquote>
              <cite className="text-slate-900 font-semibold">
                — Dr. Jan Duffy | Homes by Dr. Jan Duffy
              </cite>
            </div>
          </section>

          {/* CTA */}
          <section className="text-center bg-gradient-to-r from-rose-600 to-pink-600 text-white rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              See Trilogy at Summerlin
            </h2>
            <p className="text-xl text-rose-100 mb-8">
              Tour Trilogy at Summerlin and the Outlook Club. Private tours available
              with Dr. Jan Duffy.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
              <a
                href="tel:+17025001955"
                className="inline-flex items-center justify-center bg-white text-rose-600 px-8 py-4 rounded-md font-bold text-lg hover:bg-rose-50 transition-colors"
              >
                <Phone className="h-5 w-5 mr-2" />
                Call (702) 500-1955
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center bg-rose-500 text-white px-8 py-4 rounded-md font-bold text-lg hover:bg-rose-400 transition-colors"
              >
                Schedule a Tour
              </Link>
            </div>
            <p className="text-rose-200">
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
