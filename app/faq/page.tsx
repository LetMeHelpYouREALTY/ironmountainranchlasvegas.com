import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import Link from "next/link";
import { Phone } from "lucide-react";
import type { Metadata } from "next";
import SchemaScript from "@/components/SchemaScript";
import ImrHyperlocalBand from "@/components/sections/ImrHyperlocalBand";
import {
  generateFAQSchema,
  generateWebPageSchema,
  combineSchemas,
} from "@/lib/schema";
import PageHeroImage from "@/components/sections/PageHeroImage";

export const metadata: Metadata = {
  alternates: { canonical: "/faq" },
  title: "FAQ | Iron Mountain Ranch & Las Vegas Real Estate | Homes by Dr. Jan Duffy",
  description:
    "Frequently asked questions about Iron Mountain Ranch and Las Vegas real estate — buying, selling, association dues, gated sections, and working with Dr. Jan Duffy at Homes by Dr. Jan Duffy.",
  keywords: [
    "Iron Mountain Ranch FAQ",
    "Iron Mountain Ranch HOA questions",
    "Homes by Dr. Jan Duffy FAQ",
    "Las Vegas real estate questions",
    "buying a home 89131",
    "local agent questions",
  ],
};

const faqCategories = [
  {
    title: "Iron Mountain Ranch — Our Home Base",
    faqs: [
      {
        q: "What do homes sell for in Iron Mountain Ranch?",
        a: "Rechat market data shows 64 Iron Mountain Ranch sales from December 2025 through November 2026, at an average of $496,700, or about $214 a square foot. Only a few homes sell each month, so call (702) 500-1955 for recent sales near a specific home.",
      },
      {
        q: "Where is Iron Mountain Ranch located?",
        a: "Iron Mountain Ranch is in northwest Las Vegas (ZIP codes 89131 and 89143), near Iron Mountain Road and N. Decatur Blvd. The Iron Mountain Ranch Landscape Maintenance Association, established in 2002, covers 1,703 homes (association portal, FirstService Residential).",
      },
      {
        q: "Does Iron Mountain Ranch have an HOA?",
        a: "Yes. Every home is in the Iron Mountain Ranch Landscape Maintenance Association, and many sections also have their own association with separate dues, so totals differ by street. Under Nevada law (NRS 116.4109) the seller must give you the resale package with current fees, and you can cancel in writing within five days of receiving it.",
      },
      {
        q: "Are Iron Mountain Ranch neighborhoods gated?",
        a: "Some sections have gated streets and others do not. The community has one- and two-story homes, and many look north toward Gass Peak. Dr. Jan confirms gate access for any address before you offer.",
      },
    ],
  },
  {
    title: "About Homes by Dr. Jan Duffy",
    faqs: [
      {
        q: "Why should I choose your Iron Mountain Ranch REALTOR®?",
        a: "Iron Mountain Ranch had 26 homes listed for sale in November 2026 (Rechat market data). Section-by-section comps, gate details, and association dues knowledge protect your offer — that is what Dr. Jan tracks.",
      },
      {
        q: "What makes Homes by Dr. Jan Duffy different?",
        a: "This site is focused on Iron Mountain Ranch and northwest Las Vegas (89131 & 89143) — not a generic valley-wide brand pitch. You get local guidance and direct access to Dr. Jan Duffy.",
      },
      {
        q: "What areas does Homes by Dr. Jan Duffy serve?",
        a: "Dr. Jan Duffy's home base is Iron Mountain Ranch and the surrounding northwest Las Vegas corridor (89131 and 89143), including Centennial Hills, Providence, and Skye Canyon. She also serves Las Vegas, Henderson, and North Las Vegas.",
      },
      {
        q: "Does using Dr. Jan Duffy cost more?",
        a: "No. Commission rates are negotiable and comparable to other brokerages. Precise village-level pricing and marketing often help homes sell faster and for stronger numbers.",
      },
    ],
  },
  {
    title: "Buying a Home in Las Vegas",
    faqs: [
      {
        q: "How long does the home buying process take?",
        a: "Typically 30-45 days from offer acceptance to closing. Cash purchases can close in as little as 7-14 days. The timeline depends on financing, inspections, and contingencies.",
      },
      {
        q: "Do I need a pre-approval before looking at homes?",
        a: "Yes, a pre-approval letter is essential. It shows sellers you're serious and gives you a clear budget. Dr. Jan can connect you with trusted local lenders who offer competitive rates.",
      },
      {
        q: "How much do I need for a down payment?",
        a: "Down payment requirements vary: FHA loans require 3.5%, conventional loans typically 3-20%, and VA/USDA loans may require 0% down. Dr. Jan can connect you with lenders who specialize in various loan programs.",
      },
      {
        q: "Is now a good time to buy in Las Vegas?",
        a: "Yes. With more inventory, returning negotiating power, and stable interest rates, buyers have more options than they've had in years. Well-priced homes still move quickly, but you won't face the bidding wars of 2021-2022.",
      },
      {
        q: "Does local help with new construction homes?",
        a: "Yes! experienced agents provide free buyer representation for new construction purchases from builders like Toll Brothers, Lennar, and Century Communities—the builder pays the commission, not you. Having representation protects your interests.",
      },
    ],
  },
  {
    title: "Selling Your Home",
    faqs: [
      {
        q: "What is my home worth in today's market?",
        a: "Home values depend on location, condition, size, and recent comparable sales. Dr. Jan provides free, comprehensive home valuations using current MLS data and her expertise from a career licensed since 2008 · 35 years in Las Vegas.",
      },
      {
        q: "How long will it take to sell my home?",
        a: "In November 2026, 69.2% of Las Vegas Valley homes that sold went under contract within 60 days (Las Vegas REALTORS®), and Iron Mountain Ranch homes averaged about 45 days on market over the 12 months to November (Rechat market data). Overpriced homes sit longer.",
      },
      {
        q: "What do I need to do to prepare my home for sale?",
        a: "Dr. Jan provides a personalized preparation checklist for every listing. Generally, decluttering, minor repairs, fresh paint, and professional photography are the highest-ROI improvements.",
      },
      {
        q: "How does Dr. Jan market my home?",
        a: "Dr. Jan provides professional photography, virtual tours, MLS syndication to major home-search websites, social media promotion, buyer outreach, and targeted digital advertising.",
      },
      {
        q: "Should I wait for prices to go higher?",
        a: "No one can promise where prices go. In November 2026 the Las Vegas Valley single-family median was $476,000, down 2.7% from a year earlier, with nearly 7 months of supply (Las Vegas REALTORS®). Most sellers do better listing when they are ready. Dr. Jan can provide a personalized market analysis.",
      },
    ],
  },
  {
    title: "Investment Properties",
    faqs: [
      {
        q: "Is Las Vegas good for real estate investing?",
        a: "It can be. Nevada has no state income tax, but rents, prices, HOA rules and dues vary a lot by area. Dr. Jan can run the numbers for specific properties.",
      },
      {
        q: "What kind of returns can I expect?",
        a: "Returns depend on the price, rent, dues, taxes and financing of each property, so there is no typical number to rely on. Dr. Jan can analyze specific opportunities with current rents.",
      },
      {
        q: "Does local help with rental properties?",
        a: "Yes. Dr. Jan specializes in investment properties and can help identify opportunities, analyze returns, and connect you with property management resources.",
      },
    ],
  },
  {
    title: "Relocating to Las Vegas",
    faqs: [
      {
        q: "Can local help with relocations?",
        a: "Absolutely! Dr. Jan makes relocations to northwest Las Vegas seamless. Dr. Jan can coordinate with experienced agents in your current city while providing expert guidance on Las Vegas neighborhoods, schools, and communities.",
      },
      {
        q: "How do I choose a Las Vegas neighborhood?",
        a: "Start with what you need: home size and bedrooms, commute, parks and trails, HOA dues, and the schools assigned to the address (check zoning with CCSD). Summerlin, Henderson (Green Valley, Inspirada), Centennial Hills and Iron Mountain Ranch differ on each. Dr. Jan can compare them for your priorities.",
      },
      {
        q: "How is the cost of living in Las Vegas?",
        a: "Las Vegas offers lower costs than most major metros, especially California. No state income tax, affordable housing compared to coastal cities, and reasonable utility costs make it attractive for relocators.",
      },
    ],
  },
  {
    title: "Working with Dr. Jan Duffy",
    faqs: [
      {
        q: "What is Dr. Jan Duffy's experience?",
        a: "Dr. Jan has been licensed since 2008 · 35 years in Las Vegas, backed by $127M+ in Dr. Duffy Group career sales and 500+ satisfied clients. She specializes in residential, luxury, investment, and relocation services throughout Southern Nevada.",
      },
      {
        q: "How do I contact Dr. Jan Duffy?",
        a: "Call or text (702) 500-1955 or email DrDuffy@IronMountainRanchLasVegas.com (general) or DrDuffySells@IronMountainRanchLasVegas.com (selling). Office located at 7960 N Decatur Blvd, Suite B, North Las Vegas, NV 89085.",
      },
      {
        q: "What areas does Dr. Jan cover?",
        a: "Dr. Jan serves all of Las Vegas, Henderson, Summerlin, Green Valley, North Las Vegas, Southern Highlands, Skye Canyon, Centennial Hills, The Ridges, and surrounding communities.",
      },
    ],
  },
];

// Flatten all FAQs for schema generation
const allFaqs = faqCategories.flatMap((category) =>
  category.faqs.map((faq) => ({
    question: faq.q,
    answer: faq.a,
  }))
);

// Combined page schemas including all FAQs
const pageSchemas = combineSchemas(
  generateWebPageSchema({
    name: "Iron Mountain Ranch & Las Vegas Real Estate FAQ | Iron Mountain Ranch | Homes by Dr. Jan Duffy",
    description:
      "Comprehensive FAQ about Las Vegas real estate, buying, selling, investing, and working with Dr. Jan Duffy — Homes by Dr. Jan Duffy.",
    url: "/faq",
    dateModified: "2026-01-25",
  }),
  generateFAQSchema(allFaqs)
);

export default function FAQPage() {
  return (
    <>
      {/* Combined JSON-LD Schema: Breadcrumb + WebPage + FAQPage (all categories) */}
      <SchemaScript schema={pageSchemas} id="faq-page-schema" />
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Hero */}
          <div className="max-w-4xl mx-auto text-center mb-16">
            <div className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              Iron Mountain Ranch | Homes by Dr. Jan Duffy
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
              Frequently Asked Questions
            </h1>
            <p className="text-xl text-slate-600">
              Everything you need to know about working with{" "}
              <strong>Homes by Dr. Jan Duffy</strong> in Las Vegas
            </p>
          </div>

          <PageHeroImage pathname="/faq" />

          {/* FAQ Categories */}
          <div className="max-w-4xl mx-auto space-y-12">
            {faqCategories.map((category) => (
              <section key={category.title}>
                <h2 className="text-2xl font-bold text-slate-900 mb-6 pb-2 border-b border-slate-200">
                  {category.title}
                </h2>
                <div className="space-y-4">
                  {category.faqs.map((faq, index) => (
                    <div key={index} className="bg-slate-50 rounded-lg p-6">
                      <h3 className="font-bold text-slate-900 mb-2">{faq.q}</h3>
                      <p className="text-slate-600">{faq.a}</p>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>

          {/* CTA */}
          <section className="mt-16 text-center bg-blue-600 text-white rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Still Have Questions?</h2>
            <p className="text-xl text-blue-100 mb-8">
              Dr. Jan Duffy is happy to answer any questions about Las Vegas real estate or working
              with Homes by Dr. Jan Duffy.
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
      <ImrHyperlocalBand topic="general" />
      <Footer />
    </>
  );
}
