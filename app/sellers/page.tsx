import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import Link from "next/link";
import ImrHyperlocalBand from "@/components/sections/ImrHyperlocalBand";
import {
  Phone,
  Camera,
  Globe,
  DollarSign,
  TrendingUp,
  CheckCircle,
  BarChart,
  Users,
  Home,
  Clock,
  Shield,
  ArrowRight,
  Award,
} from "lucide-react";
import type { Metadata } from "next";
import PageHeroImage from "@/components/sections/PageHeroImage";

export const metadata: Metadata = {
  alternates: { canonical: "/sellers" },
  title: "Sell Your Iron Mountain Ranch Home | Homes by Dr. Jan Duffy Las Vegas",
  description:
    "Sell your Iron Mountain Ranch or northwest Las Vegas home for top dollar with Dr. Jan Duffy. Village-specific pricing, free valuation, world-class local marketing. Call (702) 500-1955.",
  keywords: [
    "sell home Iron Mountain Ranch",
    "Iron Mountain Ranch listing agent",
    "what is my Iron Mountain Ranch home worth",
    "sell home Las Vegas 89131",
    "northwest Las Vegas listing agent",
    "sell house",
    "Las Vegas real estate agent",
  ],
};

const sellerSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Home Selling Services Las Vegas",
  provider: {
    "@type": "RealEstateAgent",
    name: "Iron Mountain Ranch | Homes by Dr. Jan Duffy",
    telephone: "+17025001955",
  },
  areaServed: "Iron Mountain Ranch, Centennial Hills, Las Vegas, Henderson, Clark County NV",
  serviceType: "Seller Representation",
};

const sellingBenefits = [
  {
    icon: Globe,
    title: "World-Class Marketing",
    description:
      "Your home gets maximum exposure through professional MLS syndication, digital marketing, professional photography, virtual tours, drone video, and syndication to 100+ websites—ensuring visibility to qualified buyers.",
  },
  {
    icon: Users,
    title: "Qualified Buyer Outreach",
    description:
      "Dr. Jan's direct, personal service means your listing reaches qualified buyers from across the globe—especially important for Las Vegas's strong relocation and international buyer markets.",
  },
  {
    icon: BarChart,
    title: "Expert Pricing Strategy",
    description:
      "Dr. Jan has been licensed since 2008 · 35 years in Las Vegas, which means accurate pricing that attracts buyers without leaving money on the table. Overpriced homes sit and lose value; well-priced homes generate competition and sell for more.",
  },
  {
    icon: DollarSign,
    title: "Skilled Negotiation",
    description:
      "From offer review to closing negotiations, Dr. Jan protects your interests and maximizes your net proceeds. $127M+ in closed transactions means she knows how to handle any situation and close deals successfully.",
  },
];

const sellingProcess = [
  {
    step: 1,
    title: "Free Home Valuation",
    description: "Dr. Jan analyzes comparable sales, market conditions, and your home's unique features to determine optimal pricing. You'll understand exactly what your home could sell for before making any decisions.",
  },
  {
    step: 2,
    title: "Preparation & Staging",
    description: "Receive a customized preparation checklist to maximize your home's appeal. Dr. Jan provides staging consultations and can recommend contractors for any needed repairs or updates.",
  },
  {
    step: 3,
    title: "Professional Marketing",
    description: "Your home is photographed professionally, with virtual tours and drone video. It's listed on the MLS and syndicated to 100+ websites, plus promoted through social media and targeted digital advertising.",
  },
  {
    step: 4,
    title: "Showings & Open Houses",
    description: "Dr. Jan coordinates all showings and open houses, gathering feedback from every visit. You'll receive regular updates on activity and market response.",
  },
  {
    step: 5,
    title: "Offer Review & Negotiation",
    description: "When offers come in, Dr. Jan analyzes each one for price, terms, contingencies, and buyer qualification. She negotiates on your behalf to get the best possible outcome.",
  },
  {
    step: 6,
    title: "Contract to Close",
    description: "Dr. Jan manages every detail from accepted offer to closing—inspections, appraisals, repairs, and coordination with title, escrow, and the buyer's agent. You'll close with confidence.",
  },
];

const includedServices = [
  "Professional photography & virtual tour",
  "Drone video for properties with views or large lots",
  "Comprehensive market analysis & pricing strategy",
  "MLS listing syndicated to 100+ websites",
  "Buyer and agent outreach",
  "Social media marketing campaign",
  "Targeted digital advertising",
  "Open house coordination",
  "Showing feedback & regular updates",
  "Expert negotiation on all offers",
  "Transaction coordination through closing",
  "Staging consultation with recommendations",
];

export default function SellersPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(sellerSchema) }}
      />
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Hero */}
          <div className="max-w-4xl mx-auto text-center mb-16">
            <div className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              Iron Mountain Ranch | Homes by Dr. Jan Duffy
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
              Sell Your Iron Mountain Ranch Home for Top Dollar
            </h1>
            <p className="text-xl text-slate-600 mb-8">
              When you list with <strong>Homes by Dr. Jan Duffy</strong>, you get
              world-class marketing, expert pricing, and a name that buyers trust. Dr. Jan Duffy
              specializes in <strong>Iron Mountain Ranch</strong> and northwest Las Vegas — pricing
              your home against real Iron Mountain Ranch comps, not ZIP-code averages, and marketing it to
              buyers already searching this community.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-slate-500">
              <span className="flex items-center"><CheckCircle className="h-4 w-4 text-green-500 mr-1" /> Free Home Valuation</span>
              <span className="flex items-center"><CheckCircle className="h-4 w-4 text-green-500 mr-1" /> World-Class Marketing</span>
              <span className="flex items-center"><CheckCircle className="h-4 w-4 text-green-500 mr-1" /> Expert Negotiation</span>
            </div>
          </div>

          <PageHeroImage pathname="/sellers" />

          {/* Market Stats */}
          <section className="mb-16 bg-slate-900 text-white rounded-2xl p-8 md:p-12 max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold mb-4 text-center">
              Iron Mountain Ranch Home Sales, 12 Months to November 2026
            </h2>
            <p className="text-slate-300 text-center max-w-3xl mx-auto mb-8">
              From December 2025 through November 2026, 64 homes sold in Iron Mountain Ranch at an
              average of $496,700. In November 2026, 26 homes were listed for sale and 8 new listings
              came on. Across the valley, buyers had nearly 7 months of supply (Las Vegas REALTORS&reg;).
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-green-400 mb-1">$496,700</div>
                <div className="text-slate-300 text-sm">Average Sale Price (12 mo)</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-1">45 Days</div>
                <div className="text-slate-300 text-sm">Average Days on Market (12 mo)</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-1">64</div>
                <div className="text-slate-300 text-sm">Homes Sold (12 mo)</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-1">$214</div>
                <div className="text-slate-300 text-sm">Average Price per Sq Ft (12 mo)</div>
              </div>
            </div>
            <p className="text-center text-slate-400 text-xs mt-6">
              Source: Rechat market data, &ldquo;Iron Mountain Ranch, Las Vegas Valley&rdquo;, December 2025&ndash;November 2026 (all residential).
            </p>
          </section>

          {/* Benefits */}
          <section className="mb-16 max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 text-center">
              The Homes by Dr. Jan Duffy Selling Advantage
            </h2>
            <p className="text-slate-600 text-center max-w-3xl mx-auto mb-8">
              Not all real estate agents can deliver the same results. When you choose a 
              Homes by Dr. Jan Duffy agent, you're choosing world-class marketing, 
              motivated buyers, and street-level pricing strategy.
            </p>
            <div className="grid md:grid-cols-2 gap-8">
              {sellingBenefits.map((benefit) => {
                const Icon = benefit.icon;
                return (
                  <div
                    key={benefit.title}
                    className="bg-white border border-slate-200 rounded-xl p-8 hover:shadow-lg transition-shadow"
                  >
                    <div className="bg-blue-100 rounded-full p-4 w-16 h-16 flex items-center justify-center mb-6">
                      <Icon className="h-8 w-8 text-blue-600" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-3">{benefit.title}</h3>
                    <p className="text-slate-600">{benefit.description}</p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Selling Process */}
          <section className="mb-16 bg-slate-50 rounded-2xl p-8 md:p-12 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 text-center">
              The Home Selling Process
            </h2>
            <p className="text-slate-600 text-center max-w-3xl mx-auto mb-8">
              Selling a home involves many steps, but you don't have to navigate them alone. 
              Dr. Jan Duffy manages every detail from initial valuation to closing day, keeping 
              you informed and in control throughout the process.
            </p>
            <div className="space-y-6">
              {sellingProcess.map((item) => (
                <div
                  key={item.step}
                  className="flex gap-6 items-start bg-white rounded-lg p-6 border border-slate-200"
                >
                  <div className="bg-blue-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold flex-shrink-0">
                    {item.step}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 mb-2">{item.title}</h3>
                    <p className="text-slate-600 text-sm">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Seller Types */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 text-center">
              Specialized Services for Every Seller
            </h2>
            <p className="text-slate-600 text-center max-w-3xl mx-auto mb-8">
              Every seller's situation is unique. Whether you're upgrading, downsizing, dealing 
              with a life change, or relocating for work, Dr. Jan provides customized strategies 
              that address your specific needs and timeline.
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Link
                href="/sellers/move-up"
                className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-lg transition-shadow group"
              >
                <div className="text-3xl mb-4">🏡</div>
                <h3 className="font-bold text-lg text-slate-900 mb-2 group-hover:text-blue-600">
                  Move-Up Sellers
                </h3>
                <p className="text-slate-600 text-sm mb-3">
                  Leverage your equity into your dream home. Coordinated buy & sell strategies.
                </p>
                <span className="text-blue-600 font-semibold text-sm">Learn More →</span>
              </Link>
              <Link
                href="/sellers/downsizing"
                className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-lg transition-shadow group"
              >
                <div className="text-3xl mb-4">🌴</div>
                <h3 className="font-bold text-lg text-slate-900 mb-2 group-hover:text-blue-600">
                  Downsizing
                </h3>
                <p className="text-slate-600 text-sm mb-3">
                  Extract equity, simplify life. 55+ communities and low-maintenance options.
                </p>
                <span className="text-blue-600 font-semibold text-sm">Learn More →</span>
              </Link>
              <Link
                href="/sellers/divorce-probate"
                className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-lg transition-shadow group"
              >
                <div className="text-3xl mb-4">⚖️</div>
                <h3 className="font-bold text-lg text-slate-900 mb-2 group-hover:text-blue-600">
                  Divorce & Probate
                </h3>
                <p className="text-slate-600 text-sm mb-3">
                  Sensitive situations handled with discretion and professionalism.
                </p>
                <span className="text-blue-600 font-semibold text-sm">Learn More →</span>
              </Link>
              <Link
                href="/sellers/relocation"
                className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-lg transition-shadow group"
              >
                <div className="text-3xl mb-4">✈️</div>
                <h3 className="font-bold text-lg text-slate-900 mb-2 group-hover:text-blue-600">
                  Relocation
                </h3>
                <p className="text-slate-600 text-sm mb-3">
                  Moving for work? Remote listing management keeps your sale on track.
                </p>
                <span className="text-blue-600 font-semibold text-sm">Learn More →</span>
              </Link>
            </div>
          </section>

          {/* Expert Quote */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-6 text-center">
              Expert Selling Advice
            </h2>
            <div className="bg-slate-50 rounded-lg p-8">
              <blockquote className="text-lg text-slate-700 italic mb-4">
                "Pricing your home correctly from day one is the single most important factor in
                getting top dollar. Overpriced homes sit on the market, and every day on market costs 
                you money—both in carrying costs and buyer perception. That's why I use comprehensive 
                market analysis and my experience licensed since 2008 · 35 years in Las Vegas to price homes right 
                the first time. The result? My listings typically sell within 2% of asking price."
              </blockquote>
              <cite className="text-slate-900 font-semibold">
                — Dr. Jan Duffy, Homes by Dr. Jan Duffy | Licensed Since 2008
              </cite>
            </div>
          </section>

          {/* What's Included */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 text-center">
              What's Included When You List with local
            </h2>
            <p className="text-slate-600 text-center max-w-3xl mx-auto mb-8">
              When you list with Dr. Jan Duffy at Homes by Dr. Jan Duffy, you receive 
              comprehensive marketing and support services designed to maximize your home's 
              exposure and sale price.
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {includedServices.map((item) => (
                <div key={item} className="flex items-center bg-white p-4 rounded-lg border border-slate-200">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-slate-700 text-sm">{item}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Home Valuation CTA */}
          <section className="mb-16 bg-blue-600 text-white rounded-2xl p-8 md:p-12 max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-4">What's Your Home Worth?</h2>
                <p className="text-blue-100 mb-6">
                  Get a free, no-obligation home valuation from Dr. Jan Duffy. Using current MLS
                  data and expertise from a career licensed since 2008 · 35 years in Las Vegas, you'll know exactly what your 
                  home could sell for in today's market. No algorithms—just real analysis from 
                  a local expert.
                </p>
                <Link
                  href="/home-valuation"
                  className="inline-block bg-white text-blue-600 px-8 py-3 rounded-md font-bold hover:bg-blue-50 transition-colors"
                >
                  Get Free Valuation
                </Link>
              </div>
              <div className="text-center">
                <TrendingUp className="h-24 w-24 text-blue-200 mx-auto mb-4" />
                <p className="text-2xl font-bold">$476,000</p>
                <p className="text-blue-200">Valley Single-Family Median (Nov 2026)</p>
                <p className="text-blue-300 text-sm mt-2">Down 2.7% from a year ago · Las Vegas REALTORS&reg;</p>
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 text-center">
              Frequently Asked Questions About Selling in Las Vegas
            </h2>
            <p className="text-slate-600 text-center max-w-3xl mx-auto mb-8">
              Selling your home raises many questions. Here are answers to the most common 
              concerns from Las Vegas home sellers.
            </p>
            <div className="space-y-4">
              {[
                {
                  q: "How long will it take to sell my Las Vegas home?",
                  a: "In November 2026, 69.2% of Las Vegas Valley homes sold within 60 days (Las Vegas REALTORS®). In Iron Mountain Ranch, homes that sold from December 2025 through November 2026 were on the market an average of 45 days (Rechat market data). Pricing right from day one matters most.",
                },
                {
                  q: "What do I need to do to prepare my home for sale?",
                  a: "Dr. Jan provides a personalized preparation checklist for every listing. Generally, decluttering, minor repairs, fresh paint, and professional staging consultation yield the highest ROI. She'll walk through your home and identify exactly what improvements will generate the best return.",
                },
                {
                  q: "How does Dr. Jan market my home?",
                  a: "Your home gets professional photography, virtual tours, drone video (when appropriate), MLS syndication to 100+ websites, social media promotion, and targeted digital advertising—plus direct outreach to active buyers and agents.",
                },
                {
                  q: "What are your commission rates?",
                  a: "Commission structures are negotiable and competitive with other full-service brokerages. Dr. Jan offers transparent pricing and will walk you through all costs during your listing consultation. The value of local marketing and negotiation typically results in higher sale prices that more than offset commission.",
                },
                {
                  q: "Should I wait for prices to go higher?",
                  a: "The Las Vegas Valley single-family median was $476,000 in November 2026, down 2.7% from a year earlier, with nearly 7 months of supply (Las Vegas REALTORS®). Timing the market is hard; most sellers do better listing when they are ready. Dr. Jan can prepare a comparative market analysis (CMA), a report of recent nearby sales, to help you decide.",
                },
                {
                  q: "Do I need to be moved out before listing?",
                  a: "Not necessarily. Many homes sell while occupied. However, vacant homes are easier to show and stage. Dr. Jan will help you develop a strategy based on your specific situation and timeline.",
                },
              ].map((faq, index) => (
                <div key={index} className="bg-slate-50 rounded-lg p-6">
                  <h3 className="font-bold text-slate-900 mb-2">{faq.q}</h3>
                  <p className="text-slate-600">{faq.a}</p>
                </div>
              ))}
            </div>
          </section>

          {/* CTA */}
          <section className="text-center bg-slate-900 text-white rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Sell Your Las Vegas Home?</h2>
            <p className="text-xl text-slate-300 mb-8">
              Schedule a free listing consultation with Dr. Jan Duffy and discover what your home
              could sell for with Homes by Dr. Jan Duffy. No obligation, no pressure—just 
              honest advice and expert analysis.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+17025001955"
                className="inline-flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-md font-bold text-lg transition-colors"
              >
                <Phone className="h-5 w-5 mr-2" />
                Call (702) 500-1955
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center bg-slate-700 hover:bg-slate-600 text-white px-8 py-4 rounded-md font-bold text-lg transition-colors"
              >
                Schedule Consultation
              </Link>
            </div>
            <p className="mt-4 text-slate-400 text-sm">
              Iron Mountain Ranch | Homes by Dr. Jan Duffy
            </p>
          </section>
        </div>

        {/* Last Updated */}
        <div className="text-center text-sm text-slate-500 mt-8">Last Updated: December 26, 2026</div>
      </main>
      <ImrHyperlocalBand topic="sell" />
      <Footer />
    </>
  );
}
