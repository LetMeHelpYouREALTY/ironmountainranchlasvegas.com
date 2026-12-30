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
  alternates: { canonical: "/55-plus-communities/del-webb-lake-las-vegas" },
  title: "Del Webb at Lake Las Vegas Homes | Homes by Dr. Jan Duffy",
  description:
    "Del Webb at Lake Las Vegas: a gated 55+ community in Henderson planned for about 460 single-story homes, with a 10,000 sq ft clubhouse. Dr. Jan Duffy. Call (702) 500-1955.",
  keywords: [
    "Del Webb Lake Las Vegas",
    "Lake Las Vegas 55 plus",
    "Del Webb homes Henderson",
    "Lake Las Vegas 55+ homes",
    "Del Webb",
  ],
};

export default function DelWebbLakeLasVegasPage() {
  return (
    <>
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
              <span className="text-slate-900">Del Webb at Lake Las Vegas</span>
            </nav>
          </div>

          {/* Hero */}
          <div className="max-w-4xl mx-auto text-center mb-16">
            <div className="inline-flex items-center bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <HomeIcon className="h-4 w-4 mr-2" />
              55+ Community at Lake Las Vegas
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
              Del Webb at Lake Las Vegas
            </h1>
            <p className="text-xl text-slate-600">
              Single-story Del Webb homes in Henderson, with a 10,000 sq ft clubhouse and views of the lake.
            </p>
          </div>

          <PageHeroImage pathname="/55-plus-communities/del-webb-lake-las-vegas" />

          {/* Quick Facts */}
          <section className="mb-16 bg-slate-900 text-white rounded-2xl p-8 md:p-12 max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold mb-8 text-center">
              Del Webb at Lake Las Vegas at a Glance
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400 mb-1">~460</div>
                <div className="text-slate-300 text-sm">Homes at Buildout</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400 mb-1">2020</div>
                <div className="text-slate-300 text-sm">Opened</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400 mb-1">9</div>
                <div className="text-slate-300 text-sm">Single-Story Floor Plans</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-400 mb-1">1,579+</div>
                <div className="text-slate-300 text-sm">Square Feet</div>
              </div>
            </div>
            <p className="text-center text-slate-300 text-sm mt-6">
              For recent sale prices, ask Dr. Jan Duffy for the closed sales of the floor plan you want.
            </p>
            <p className="text-center text-slate-400 text-xs mt-2">
              Sources: PulteGroup news releases (February 3, 2020 and October 4, 2021) and the Del Webb at Lake Las Vegas brochure. No Rechat area was available for this community.
            </p>
          </section>

          {/* About */}
          <section className="mb-16 max-w-4xl mx-auto">
            <div className="prose prose-lg max-w-none text-slate-700">
              <h2 className="text-3xl font-bold text-slate-900 mb-6">
                About Del Webb at Lake Las Vegas
              </h2>
              <p>
                <strong>Del Webb at Lake Las Vegas</strong> is a gated 55+ community built by Del Webb
                (PulteGroup) in Henderson. It opened on February 8, 2020, and is planned for about 460
                homes at buildout.
              </p>
              <p>
                Del Webb offered nine single-story floor plans from 1,579 to more than 2,736 square feet,
                with 2 to 4 bedrooms, 2 to 3.5 baths and 2- or 3-car garages. Some plans have
                oversized garages or golf-cart storage.
              </p>
              <p>
                <strong>Homes by Dr. Jan Duffy</strong> helps buyers compare floor plans and lots here and
                at the other 55+ communities in the valley.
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
                  About 460 single-story homes at buildout, according to Del Webb.
                </p>
              </div>
              <div className="bg-white rounded-xl p-6 border border-slate-200">
                <h3 className="font-bold text-slate-900 mb-2">Entry</h3>
                <p className="text-slate-600 text-sm">
                  Del Webb describes it as a gated community with a gatehouse monitored by a virtual concierge.
                </p>
              </div>
              <div className="bg-white rounded-xl p-6 border border-slate-200">
                <h3 className="font-bold text-slate-900 mb-2">Clubhouse</h3>
                <p className="text-slate-600 text-sm">
                  10,000 sq ft clubhouse, opened October 2, 2021.
                </p>
              </div>
              <div className="bg-white rounded-xl p-6 border border-slate-200">
                <h3 className="font-bold text-slate-900 mb-2">Setting</h3>
                <p className="text-slate-600 text-sm">
                  Walking trails with views of the 320-acre Lake Las Vegas.
                </p>
              </div>
            </div>
          </section>

          {/* Amenities */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-6 text-center">
              Clubhouse and Outdoor Amenities
            </h2>
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <div className="flex items-start">
                <Dumbbell className="h-6 w-6 text-blue-600 mr-3 flex-shrink-0" />
                <ul className="text-slate-600 space-y-1">
                  <li>• Fitness center</li>
                  <li>• Great Room, billiards, aerobics, card and multi-purpose rooms</li>
                  <li>• Lap pool and resort pool with spa</li>
                  <li>• Pickleball and bocce ball courts</li>
                  <li>• Event lawn with outdoor fire pit</li>
                  <li>• Walking trails</li>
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
                  Ask which homes back to the trails or face the lake, and compare closed sales for the same floor plan.
                </p>
              </div>
            </div>
          </section>

          {/* Expert Quote */}
          <section className="mb-16 max-w-4xl mx-auto">
            <div className="bg-blue-50 border-l-4 border-blue-600 rounded-r-xl p-8">
              <blockquote className="text-lg text-slate-700 italic mb-4">
                "Del Webb at Lake Las Vegas offers something no other 55+ community can—lakefront
                living in the desert. The homes are modern, the setting is spectacular, and the
                Del Webb programming creates instant community. As a{" "}
                <strong>Homes by Dr. Jan Duffy</strong> agent, I help buyers understand
                which lots offer the best views and which floor plans work for their lifestyle."
              </blockquote>
              <cite className="text-slate-900 font-semibold">
                — Dr. Jan Duffy | Homes by Dr. Jan Duffy
              </cite>
            </div>
          </section>

          {/* CTA */}
          <section className="text-center bg-blue-600 text-white rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              See Del Webb at Lake Las Vegas
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Tour Del Webb at Lake Las Vegas with Dr. Jan Duffy. See the homes, the clubhouse,
              and the lifestyle that makes this community special.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+17025001955"
                className="inline-flex items-center justify-center bg-white text-blue-600 px-8 py-4 rounded-md font-bold text-lg hover:bg-blue-50 transition-colors"
              >
                <Phone className="h-5 w-5 mr-2" />
                Call (702) 500-1955
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center bg-blue-500 text-white px-8 py-4 rounded-md font-bold text-lg hover:bg-blue-400 transition-colors"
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
