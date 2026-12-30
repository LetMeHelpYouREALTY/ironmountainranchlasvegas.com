import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import Link from "next/link";
import ImrHyperlocalBand from "@/components/sections/ImrHyperlocalBand";
import {
  Phone,
  TrendingUp,
  Home as HomeIcon,
  ArrowRight,
  DollarSign,
  CheckCircle,
  Calendar,
  Shield,
} from "lucide-react";
import type { Metadata } from "next";
import PageHeroImage from "@/components/sections/PageHeroImage";

export const metadata: Metadata = {
  alternates: { canonical: "/sellers/move-up" },
  title: "Move-Up Sellers Iron Mountain Ranch & Las Vegas | Homes by Dr. Jan Duffy",
  description:
    "Ready for your next chapter? Dr. Jan Duffy helps Iron Mountain Ranch and Las Vegas homeowners use their equity to move up, including to a larger home inside Iron Mountain Ranch. Call (702) 500-1955.",
  keywords: [
    "move up seller Iron Mountain Ranch",
    "move up buyer Las Vegas",
    "sell and buy Las Vegas",
    "home equity 89131",
    "upgrade home northwest Las Vegas",
    "Homes by Dr. Jan Duffy seller",
  ],
};

export default function MoveUpSellerPage() {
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
              <Link href="/sellers" className="hover:text-blue-600">Sellers</Link>
              {" / "}
              <span className="text-slate-900">Move-Up Sellers</span>
            </nav>
          </div>

          {/* Hero */}
          <div className="max-w-4xl mx-auto text-center mb-16">
            <div className="inline-flex items-center bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <TrendingUp className="h-4 w-4 mr-2" />
              Your Equity Unlocks Your Dream Home
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
              Sell & Move Up in Iron Mountain Ranch
            </h1>
            <p className="text-xl text-slate-600 mb-8">
              Your home's equity unlocks your dream home. Let's make the upgrade seamless.
            </p>
            <a
              href="tel:+17025001955"
              className="inline-flex items-center bg-blue-600 text-white px-8 py-4 rounded-md font-bold text-lg hover:bg-blue-700 transition-colors"
            >
              <Phone className="h-5 w-5 mr-2" />
              Start Your Upgrade → (702) 500-1955
            </a>
          </div>

          <PageHeroImage pathname="/sellers/move-up" />

          {/* Equity Section */}
          <section className="mb-16 bg-green-600 text-white rounded-2xl p-8 md:p-12 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center">
              The Market You Are Moving In
            </h2>
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="text-center bg-white/10 rounded-xl p-6">
                <div className="text-4xl font-bold mb-2">$476,000</div>
                <div className="text-green-100">Valley Single-Family Median</div>
                <div className="text-sm text-green-200 mt-2">November 2026, down 2.7%</div>
              </div>
              <div className="text-center bg-white/10 rounded-xl p-6">
                <div className="text-4xl font-bold mb-2">~7 Months</div>
                <div className="text-green-100">Valley Supply</div>
                <div className="text-sm text-green-200 mt-2">More choice when you buy</div>
              </div>
              <div className="text-center bg-white/10 rounded-xl p-6">
                <div className="text-4xl font-bold mb-2">69.2%</div>
                <div className="text-green-100">Sold Within 60 Days</div>
                <div className="text-sm text-green-200 mt-2">Single-family homes</div>
              </div>
            </div>
            <p className="text-center text-green-100 text-lg">
              Las Vegas Valley, November 2026 · Source: Las Vegas REALTORS&reg;. Dr. Jan can prepare a
              comparative market analysis (CMA), a report of recent nearby sales, to show your equity.
              <strong> We help you plan both moves.</strong>
            </p>
          </section>

          {/* Upgrade Path */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Common Upgrade Paths We Help With
            </h2>
            <div className="space-y-6">
              <div className="bg-white border border-slate-200 rounded-xl p-6 flex items-center">
                <div className="flex-shrink-0 mr-6">
                  <div className="bg-blue-100 rounded-full p-3">
                    <HomeIcon className="h-6 w-6 text-blue-600" />
                  </div>
                </div>
                <div className="flex-grow">
                  <h3 className="font-bold text-slate-900 mb-1">Centennial Hills → Summerlin</h3>
                  <p className="text-slate-600 text-sm">
                    Centennial Hills median $470,000; Summerlin $472,500 (Nov 2026, Rechat market data).
                    Compare floor plans, Downtown Summerlin shopping and Red Rock views.
                  </p>
                </div>
                <ArrowRight className="h-6 w-6 text-blue-600 flex-shrink-0 ml-4" />
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-6 flex items-center">
                <div className="flex-shrink-0 mr-6">
                  <div className="bg-green-100 rounded-full p-3">
                    <HomeIcon className="h-6 w-6 text-green-600" />
                  </div>
                </div>
                <div className="flex-grow">
                  <h3 className="font-bold text-slate-900 mb-1">Green Valley → MacDonald Ranch</h3>
                  <p className="text-slate-600 text-sm">
                    Green Valley median $415,000 (Nov 2026, Rechat market data). Move to larger lots,
                    custom features and mountain views.
                  </p>
                </div>
                <ArrowRight className="h-6 w-6 text-green-600 flex-shrink-0 ml-4" />
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-6 flex items-center">
                <div className="flex-shrink-0 mr-6">
                  <div className="bg-purple-100 rounded-full p-3">
                    <HomeIcon className="h-6 w-6 text-purple-600" />
                  </div>
                </div>
                <div className="flex-grow">
                  <h3 className="font-bold text-slate-900 mb-1">Inspirada → Southern Highlands</h3>
                  <p className="text-slate-600 text-sm">
                    Inspirada median $500,000; Southern Highlands $637,500 (Nov 2026, Rechat market data).
                    Golf and guard-gated sections.
                  </p>
                </div>
                <ArrowRight className="h-6 w-6 text-purple-600 flex-shrink-0 ml-4" />
              </div>
            </div>
          </section>

          {/* How We Handle Both */}
          <section className="mb-16 bg-slate-50 rounded-2xl p-8 md:p-12 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              We Handle Both Transactions Seamlessly
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-bold text-lg text-slate-900 mb-4 flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                  The Sell Side
                </h3>
                <ul className="space-y-3 text-slate-700">
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">•</span>
                    Strategic pricing to maximize your equity
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">•</span>
                    Professional staging and photography
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">•</span>
                    Negotiate contingencies that protect your purchase
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">•</span>
                    Coordinate closing timelines
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-lg text-slate-900 mb-4 flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                  The Buy Side
                </h3>
                <ul className="space-y-3 text-slate-700">
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">•</span>
                    Priority access to new listings in target neighborhoods
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">•</span>
                    Competitive offers backed by pre-approval
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">•</span>
                    Bridge financing options if timing doesn't align
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">•</span>
                    Negotiate seller credits and contingencies
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Timing Strategies */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Timing Your Move-Up: Three Proven Strategies
            </h2>
            <div className="prose prose-lg max-w-none text-slate-700 mb-8">
              <p>
                The biggest concern move-up buyers have is timing. What happens if you sell before
                finding your next home? What if you find your dream home but can't sell in time?
                <strong> Homes by Dr. Jan Duffy</strong> agents like Dr. Jan Duffy have
                strategies for every scenario, ensuring you never end up homeless or paying two
                mortgages unnecessarily.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white border border-slate-200 rounded-xl p-6">
                <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                  <span className="text-blue-600 font-bold text-xl">1</span>
                </div>
                <h3 className="font-bold text-slate-900 mb-2">Sell First, Then Buy</h3>
                <p className="text-slate-600 text-sm mb-4">
                  The safest approach: sell your home, secure your equity, then purchase with
                  confidence and negotiating power.
                </p>
                <div className="text-sm">
                  <p className="text-green-600 font-medium">Best for:</p>
                  <p className="text-slate-500">Risk-averse buyers; competitive purchase markets</p>
                  <p className="text-amber-600 font-medium mt-2">Consider:</p>
                  <p className="text-slate-500">May need temporary housing; rent-back negotiation possible</p>
                </div>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-6">
                <div className="bg-green-100 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                  <span className="text-green-600 font-bold text-xl">2</span>
                </div>
                <h3 className="font-bold text-slate-900 mb-2">Buy First, Then Sell</h3>
                <p className="text-slate-600 text-sm mb-4">
                  Lock in your dream home before listing. Requires bridge financing or sufficient
                  reserves to carry two properties temporarily.
                </p>
                <div className="text-sm">
                  <p className="text-green-600 font-medium">Best for:</p>
                  <p className="text-slate-500">Buyers with strong equity or savings; hot seller's markets</p>
                  <p className="text-amber-600 font-medium mt-2">Consider:</p>
                  <p className="text-slate-500">Bridge loan costs; carrying costs if sale delays</p>
                </div>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-6">
                <div className="bg-purple-100 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                  <span className="text-purple-600 font-bold text-xl">3</span>
                </div>
                <h3 className="font-bold text-slate-900 mb-2">Simultaneous Close</h3>
                <p className="text-slate-600 text-sm mb-4">
                  Sell and buy on the same day. Requires precise coordination and contingency
                  management, but eliminates double-moving and temporary housing.
                </p>
                <div className="text-sm">
                  <p className="text-green-600 font-medium">Best for:</p>
                  <p className="text-slate-500">Experienced buyers; balanced markets; strong coordination</p>
                  <p className="text-amber-600 font-medium mt-2">Consider:</p>
                  <p className="text-slate-500">Higher stress; requires flexible closing dates</p>
                </div>
              </div>
            </div>
          </section>

          {/* Financing Options */}
          <section className="mb-16 bg-slate-900 text-white rounded-2xl p-8 md:p-12 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center">
              Financing Your Move-Up Purchase
            </h2>
            <p className="text-slate-300 text-center mb-8 max-w-3xl mx-auto">
              Understanding your financing options is crucial for a successful move-up transaction.
              Dr. Jan works with trusted local lenders who specialize in helping Las Vegas homeowners
              leverage their equity into their next home.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white/10 rounded-xl p-6">
                <DollarSign className="h-8 w-8 text-green-400 mb-4" />
                <h3 className="font-bold text-lg mb-2">Bridge Loans</h3>
                <p className="text-slate-300 text-sm">
                  Short-term financing that lets you use your current home's equity as a down payment
                  before selling. Typically 6-12 month terms with interest-only payments. Rates are
                  higher than traditional mortgages but provide flexibility.
                </p>
              </div>
              <div className="bg-white/10 rounded-xl p-6">
                <DollarSign className="h-8 w-8 text-blue-400 mb-4" />
                <h3 className="font-bold text-lg mb-2">Home Equity Line of Credit (HELOC)</h3>
                <p className="text-slate-300 text-sm">
                  Access your equity before selling to fund your down payment. Must be established
                  in advance (typically 30-45 days). Lower rates than bridge loans but requires
                  planning ahead.
                </p>
              </div>
              <div className="bg-white/10 rounded-xl p-6">
                <Shield className="h-8 w-8 text-purple-400 mb-4" />
                <h3 className="font-bold text-lg mb-2">Sale Contingency</h3>
                <p className="text-slate-300 text-sm">
                  Make your purchase offer contingent on selling your current home. Less common in
                  competitive markets, but can work with motivated sellers or longer closing windows.
                  Dr. Jan knows how to structure these offers effectively.
                </p>
              </div>
              <div className="bg-white/10 rounded-xl p-6">
                <Calendar className="h-8 w-8 text-amber-400 mb-4" />
                <h3 className="font-bold text-lg mb-2">Rent-Back Agreement</h3>
                <p className="text-slate-300 text-sm">
                  Sell your home but remain as a renter for 30-60 days while you close on your new
                  property. Provides breathing room without needing temporary housing. Common and
                  often negotiable in today's market.
                </p>
              </div>
            </div>
          </section>

          {/* Expert Quote */}
          <section className="mb-16 max-w-4xl mx-auto">
            <div className="bg-blue-50 border-l-4 border-blue-600 rounded-r-xl p-8">
              <blockquote className="text-lg text-slate-700 italic mb-4">
                "Move-up transactions are like a chess game—every move matters. I coordinate both
                sides so you don't end up homeless or paying two mortgages. With{" "}
                <strong>Homes by Dr. Jan Duffy</strong>, I have the resources to make
                complex transactions smooth. That's why clients trust me with their biggest
                financial moves."
              </blockquote>
              <cite className="text-slate-900 font-semibold">
                — Dr. Jan Duffy | Homes by Dr. Jan Duffy
              </cite>
            </div>
          </section>

          {/* FAQ Section */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Move-Up Seller FAQs
            </h2>
            <div className="space-y-4">
              {[
                {
                  q: "How much equity do I need to move up?",
                  a: "It depends on what you paid, what you owe and what your home will sell for today. Dr. Jan prepares a free comparative market analysis (CMA), a report of recent nearby sales, so you can see your equity before you decide.",
                },
                {
                  q: "What if I can't find a new home before selling?",
                  a: "Several options exist: negotiate a rent-back agreement (stay in your sold home for 30-60 days), arrange temporary housing, or use a bridge loan to buy before selling. Dr. Jan helps you choose the best strategy for your situation.",
                },
                {
                  q: "Should I upgrade or just get more space?",
                  a: "It depends on your goals. Sometimes a larger home in your current neighborhood fits best; other times another area offers the lot, floor plan or commute you want. Dr. Jan compares recent sales in both to help you decide.",
                },
                {
                  q: "How should I look at schools when I move up?",
                  a: "Look up the schools near each home by name and check zoning with the Clark County School District (CCSD), since zones can change. Dr. Jan can give you the school names for any home you are considering.",
                },
                {
                  q: "What are the tax implications of selling and buying?",
                  a: "If you've lived in your home 2+ years, up to $250,000 ($500,000 for couples) in gains are tax-free. For larger gains, consult a tax advisor. Dr. Jan can refer you to trusted CPAs who specialize in real estate transactions.",
                },
              ].map((faq, index) => (
                <div key={index} className="bg-white border border-slate-200 rounded-lg p-6">
                  <h3 className="font-bold text-slate-900 mb-2">{faq.q}</h3>
                  <p className="text-slate-600">{faq.a}</p>
                </div>
              ))}
            </div>
          </section>

          {/* CTA */}
          <section className="text-center bg-blue-600 text-white rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              What's Your Home Worth Today?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Get a free equity analysis and see what your next home could look like.
              Dr. Jan will show you the numbers and create a strategic plan.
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
                href="/home-valuation"
                className="inline-flex items-center justify-center bg-blue-500 text-white px-8 py-4 rounded-md font-bold text-lg hover:bg-blue-400 transition-colors"
              >
                Get Free Home Valuation
              </Link>
            </div>
          </section>
        </div>
        <div className="text-center text-sm text-slate-500 mt-8">Last Updated: December 26, 2026</div>
      </main>
      <ImrHyperlocalBand topic="sell" />
      <Footer />
    </>
  );
}
