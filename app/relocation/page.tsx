import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import Link from "next/link";
import ImrHyperlocalBand from "@/components/sections/ImrHyperlocalBand";
import { 
  Phone, 
  Plane, 
  MapPin, 
  Users, 
  CheckCircle, 
  Sun, 
  DollarSign, 
  Building,
  Home,
  School,
  ArrowRight,
  Car,
  Shield,
  Globe,
} from "lucide-react";
import type { Metadata } from "next";
import PageHeroImage from "@/components/sections/PageHeroImage";

export const metadata: Metadata = {
  alternates: { canonical: "/relocation" },
  title: "Relocating to Iron Mountain Ranch & Las Vegas | Homes by Dr. Jan Duffy",
  description:
    "Moving to Las Vegas? Dr. Jan Duffy provides comprehensive relocation services with local expertise in Iron Mountain Ranch and northwest Las Vegas — schools, neighborhoods, cost of living. Call (702) 500-1955.",
  keywords: [
    "relocating to Iron Mountain Ranch",
    "moving to northwest Las Vegas",
    "relocating to Las Vegas",
    "moving to Las Vegas 89131",
    "California to Las Vegas",
    "Las Vegas relocation agent",
    "moving from California to Nevada",
    "Las Vegas real estate relocation",
  ],
};

const relocationSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Las Vegas Relocation Services",
  provider: {
    "@type": "RealEstateAgent",
    name: "Iron Mountain Ranch | Homes by Dr. Jan Duffy",
    telephone: "+17025001955",
  },
  areaServed: "Las Vegas, Henderson, Summerlin, Clark County NV",
  serviceType: "Relocation Services",
};

const popularRelocationAreas = [
  {
    name: "Summerlin",
    best: "Master plan, parks and trails, Red Rock Canyon nearby",
    highlights: "22,500-acre master plan with 300+ parks and 200+ miles of trails (Summerlin.com). Check school zoning with CCSD.",
    from: "$472,500",
  },
  {
    name: "Henderson",
    best: "Many neighborhoods and price points",
    highlights: "City southeast of Las Vegas with resale and new homes, parks and trails. Check school zoning with CCSD.",
    from: "$472,375",
  },
  {
    name: "Green Valley",
    best: "Mature landscaping, golf, shopping nearby",
    highlights: "Older Henderson neighborhoods with grown trees, golf, and shopping and dining close by",
    from: "$415,000",
  },
  {
    name: "Skye Canyon",
    best: "Newer homes, community park and trails",
    highlights: "Master plan off US-95 at Skye Canyon Park Dr, with the 15-acre Skye Canyon Park (skyecanyon.com)",
    from: "$549,000",
  },
  {
    name: "Southern Highlands",
    best: "Golf, guard-gated sections, mountain views",
    highlights: "Master plan in the southwest valley with guard-gated sections and golf",
    from: "$637,500",
  },
  {
    name: "Inspirada",
    best: "Newer homes, pools and trails",
    highlights: "Henderson master plan with community pools, trails and newer homes",
    from: "$500,000",
  },
];

const relocationServices = [
  "Personalized neighborhood matching based on your priorities",
  "School district research and tour coordination",
  "Virtual home tours before you arrive",
  "Coordination with your current local agent",
  "Cost of living and budget comparison",
  "Commute time analysis to your workplace",
  "Community and lifestyle matching",
  "Moving company referrals and coordination",
  "Utility setup assistance and provider recommendations",
  "Local service provider recommendations",
  "HOA and community fee analysis",
  "Property tax comparison by area",
];

export default function RelocationPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(relocationSchema) }}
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
              Relocating to Iron Mountain Ranch & Las Vegas?
            </h1>
            <p className="text-xl text-slate-600 mb-8">
              <strong>Homes by Dr. Jan Duffy</strong> makes your move seamless. With
              hands-on relocation guidance, we coordinate your relocation from anywhere in the country.
              Whether you're moving from California, the Midwest, or across the globe, Dr. Jan Duffy 
              provides comprehensive relocation services to ensure your transition is stress-free.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-slate-500">
              <span className="flex items-center"><CheckCircle className="h-4 w-4 text-green-500 mr-1" /> Personal Relocation Help</span>
              <span className="flex items-center"><CheckCircle className="h-4 w-4 text-green-500 mr-1" /> Virtual Home Tours</span>
              <span className="flex items-center"><CheckCircle className="h-4 w-4 text-green-500 mr-1" /> School Research</span>
            </div>
          </div>

          <PageHeroImage pathname="/relocation" />

          {/* Why Las Vegas */}
          <section className="mb-16 bg-slate-900 text-white rounded-2xl p-8 md:p-12 max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold mb-4 text-center">Why People Are Moving to Las Vegas</h2>
            <p className="text-slate-300 text-center max-w-3xl mx-auto mb-8">
              People move to Southern Nevada from across the country for work, retirement and a
              change of pace. Here are the reasons buyers mention most.
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center">
                <DollarSign className="h-12 w-12 text-green-400 mx-auto mb-3" />
                <h3 className="font-bold mb-1">No State Income Tax</h3>
                <p className="text-slate-400 text-sm">Nevada has no state personal income tax. Federal taxes still apply.</p>
              </div>
              <div className="text-center">
                <Sun className="h-12 w-12 text-yellow-400 mx-auto mb-3" />
                <h3 className="font-bold mb-1">Desert Climate</h3>
                <p className="text-slate-400 text-sm">Year-round outdoor lifestyle with golf, hiking, and recreation</p>
              </div>
              <div className="text-center">
                <Building className="h-12 w-12 text-blue-400 mx-auto mb-3" />
                <h3 className="font-bold mb-1">Home Prices</h3>
                <p className="text-slate-400 text-sm">Las Vegas Valley single-family median: $476,000, November 2026 (Las Vegas REALTORS®)</p>
              </div>
              <div className="text-center">
                <Users className="h-12 w-12 text-purple-400 mx-auto mb-3" />
                <h3 className="font-bold mb-1">Growing Economy</h3>
                <p className="text-slate-400 text-sm">Sports, tech, healthcare, and entertainment job growth</p>
              </div>
            </div>
          </section>

          {/* Expert Quote */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-6 text-center">
              Expert Relocation Guidance
            </h2>
            <div className="bg-slate-50 rounded-lg p-8">
              <blockquote className="text-lg text-slate-700 italic mb-4">
                "Moving to a new city is stressful enough. I handle everything from neighborhood
                tours to school research to contractor referrals so you can focus on your new
                beginning. And because Homes by Dr. Jan Duffy has agents nationwide, I can
                coordinate with your agent back home to make the transition seamless. My goal is to 
                make Las Vegas feel like home before you even arrive."
              </blockquote>
              <cite className="text-slate-900 font-semibold">
                — Dr. Jan Duffy, Homes by Dr. Jan Duffy | Licensed Since 2008
              </cite>
            </div>
          </section>

          {/* Relocation Services */}
          <section className="mb-16 max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 text-center">
              Comprehensive Relocation Services
            </h2>
            <p className="text-slate-600 text-center max-w-3xl mx-auto mb-8">
              Relocating involves much more than just finding a home. Dr. Jan Duffy provides 
              end-to-end relocation services that address every aspect of your move, from 
              neighborhood selection to utility setup and local provider recommendations.
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {relocationServices.map((service) => (
                <div key={service} className="flex items-center bg-white p-4 rounded-lg border border-slate-200">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-slate-700 text-sm">{service}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Neighborhoods */}
          <section className="mb-16 bg-slate-50 rounded-2xl p-8 md:p-12 max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 text-center">
              Popular Relocation Destinations
            </h2>
            <p className="text-slate-600 text-center max-w-3xl mx-auto mb-8">
              Choosing the right neighborhood is crucial for a successful relocation. Each Las 
              Vegas community offers a unique lifestyle, price point, and amenities. Dr. Jan 
              helps you identify which area matches your priorities—whether that's schools, 
              commute times, outdoor access, or community feel.
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {popularRelocationAreas.map((area) => (
                <div
                  key={area.name}
                  className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-lg transition-shadow"
                >
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-lg text-slate-900">{area.name}</h3>
                    <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-1 rounded">
                      {area.from} median
                    </span>
                  </div>
                  <p className="text-sm text-blue-600 mb-3">Features: {area.best}</p>
                  <p className="text-slate-600 text-sm">{area.highlights}</p>
                </div>
              ))}
            </div>
            <p className="text-center text-xs text-slate-500 mt-4">
              Median sale price, all residential, November 2026. Source: Rechat market data, each area as Rechat names it.
            </p>
            <div className="text-center mt-8">
              <Link href="/neighborhoods" className="text-blue-600 hover:text-blue-700 font-semibold inline-flex items-center">
                Explore All Neighborhoods <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </div>
          </section>

          {/* School Information */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 text-center">
              Las Vegas Schools & Education
            </h2>
            <p className="text-slate-600 text-center max-w-3xl mx-auto mb-8">
              Many buyers ask about schools; check current CCSD and state ratings when 
              relocating. Las Vegas offers a range of public, charter, and private school 
              options. Dr. Jan provides detailed school research to help you make informed decisions.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white border border-slate-200 rounded-xl p-6">
                <h3 className="font-bold text-lg text-slate-900 mb-4 flex items-center">
                  <School className="h-5 w-5 text-blue-600 mr-2" />
                  School Attendance Zones
                </h3>
                <ul className="space-y-2 text-slate-700">
                  <li className="flex items-start">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-1 flex-shrink-0" />
                    <span><strong>Summerlin:</strong> Palo Verde HS, West Career & Tech Academy</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-1 flex-shrink-0" />
                    <span><strong>Henderson:</strong> Coronado HS, Green Valley HS, The Meadows</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-1 flex-shrink-0" />
                    <span><strong>Private:</strong> The Meadows, Bishop Gorman, Faith Lutheran</span>
                  </li>
                </ul>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-6">
                <h3 className="font-bold text-lg text-slate-900 mb-4 flex items-center">
                  <Home className="h-5 w-5 text-blue-600 mr-2" />
                  School Research Services
                </h3>
                <ul className="space-y-2 text-slate-700">
                  <li className="flex items-start">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-1 flex-shrink-0" />
                    <span>Public school directory and CCSD zoning lookups</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-1 flex-shrink-0" />
                    <span>Zoned school identification for specific addresses</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-1 flex-shrink-0" />
                    <span>Magnet and charter school options</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-4 w-4 text-green-500 mr-2 mt-1 flex-shrink-0" />
                    <span>Private school recommendations</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Coming From California */}
          <section className="mb-16 bg-blue-600 text-white rounded-2xl p-8 md:p-12 max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold mb-4 text-center">Moving from California?</h2>
            <p className="text-blue-100 text-center max-w-3xl mx-auto mb-8">
              California to Nevada is one of the most popular relocation routes in the country. 
              Many California buyers move to Las Vegas for lower home prices and no state personal
              income tax. Compare your own numbers with these.
            </p>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-bold text-lg mb-3">What You'll Save</h3>
                <ul className="space-y-2 text-blue-100">
                  <li>• <strong>State income tax:</strong> Nevada has none</li>
                  <li>• <strong>Valley median:</strong> $476,000 single-family, $263,500 condo (Nov 2026, Las Vegas REALTORS®)</li>
                  <li>• <strong>FHA loan limit:</strong> $541,287 in Clark County (2026)</li>
                  <li>• <strong>30-year rate:</strong> 7.21%, week of Dec 24, 2026 (Freddie Mac)</li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-3">What You'll Gain</h3>
                <ul className="space-y-2 text-blue-100">
                  <li>• <strong>Outdoor recreation:</strong> Red Rock, Lake Mead, skiing</li>
                  <li>• <strong>Entertainment:</strong> World-class dining, shows, sports</li>
                  <li>• <strong>Easy visits back:</strong> drive or fly to Southern California</li>
                </ul>
              </div>
            </div>
            <div className="text-center mt-8">
              <Link 
                href="/buyers/california-relocator" 
                className="inline-flex items-center bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
              >
                California Relocator Guide <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </div>
          </section>

          {/* local Network */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 text-center">
              The Homes by Dr. Jan Duffy Advantage
            </h2>
            <p className="text-slate-600 text-center max-w-3xl mx-auto mb-8">
              With focused northwest Las Vegas representation, Homes by Dr. Jan Duffy 
              provides seamless coordination for relocations. Your agent back home can connect 
              directly with Dr. Jan to ensure a smooth transition—no gaps, no miscommunication.
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center p-6 bg-slate-50 rounded-xl">
                <Globe className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <h3 className="font-bold text-lg mb-2">Nationwide Network</h3>
                <p className="text-slate-600 text-sm">
                  Seamless referrals from any local agent in the country directly to Dr. Jan
                </p>
              </div>
              <div className="text-center p-6 bg-slate-50 rounded-xl">
                <Shield className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <h3 className="font-bold text-lg mb-2">Coordinated Transactions</h3>
                <p className="text-slate-600 text-sm">
                  Sell your current home and buy in Las Vegas with coordinated timelines
                </p>
              </div>
              <div className="text-center p-6 bg-slate-50 rounded-xl">
                <Users className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <h3 className="font-bold text-lg mb-2">Trusted Referrals</h3>
                <p className="text-slate-600 text-sm">
                  Not using local? Dr. Jan can recommend a trusted agent in your area
                </p>
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 text-center">
              Relocation Frequently Asked Questions
            </h2>
            <p className="text-slate-600 text-center max-w-3xl mx-auto mb-8">
              Moving to a new city raises many questions. Here are answers to the most common 
              concerns from people relocating to Las Vegas.
            </p>
            <div className="space-y-4">
              {[
                {
                  q: "Can you help me find a home before I move?",
                  a: "Absolutely. Dr. Jan provides virtual tours, video walkthroughs, and detailed neighborhood analysis so you can purchase confidently before relocating. Many clients buy their Las Vegas home without ever visiting in person until closing day.",
                },
                {
                  q: "How do I pick an area before I move?",
                  a: "List what matters to you: price, square footage, bedrooms, lot size, parks, commute times and the names of nearby schools (check zoning with CCSD). Dr. Jan can compare Summerlin, Henderson, Skye Canyon, Iron Mountain Ranch and other areas against that list.",
                },
                {
                  q: "How does the cost of living compare to California?",
                  a: "Nevada has no state personal income tax, and the Las Vegas Valley single-family median was $476,000 in November 2026 (Las Vegas REALTORS®). Compare those numbers with your own California costs; a tax adviser can estimate your tax difference.",
                },
                {
                  q: "Do you help coordinate the sale of my current home too?",
                  a: "Yes. Dr. Jan can help you coordinate timelines with your current-city sale and keep your Las Vegas purchase on track so both ends stay synchronized.",
                },
                {
                  q: "What's the job market like in Las Vegas?",
                  a: "Las Vegas has jobs well beyond gaming and hospitality, including healthcare, technology, pro sports, logistics and professional services. Check current openings in your field before you move.",
                },
                {
                  q: "Where can I find crime data for an area?",
                  a: "Crime data is public. The Henderson Police Department and the Las Vegas Metropolitan Police Department (LVMPD) both publish crime maps online, so you can look up any area you are considering.",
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
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Planning Your Move to Las Vegas?</h2>
            <p className="text-xl text-slate-300 mb-8">
              Let Dr. Jan Duffy and Homes by Dr. Jan Duffy make your relocation stress-free.
              Whether you're moving next month or exploring options, a free consultation can help 
              you understand the Las Vegas market and plan your transition.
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
      <ImrHyperlocalBand topic="relocate" />
      <Footer />
    </>
  );
}
