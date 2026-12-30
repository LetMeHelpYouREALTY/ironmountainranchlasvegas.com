import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import Link from "next/link";
import ImrHyperlocalBand from "@/components/sections/ImrHyperlocalBand";
import {
  Phone,
  Users,
  Home as HomeIcon,
  Dumbbell,
  Calendar,
  Shield,
  DollarSign,
  MapPin,
  Heart,
  HelpCircle,
  Sun,
  Trophy,
  Palmtree,
  CheckCircle,
  Waves,
  Mountain,
  Star,
  ArrowRight,
} from "lucide-react";
import type { Metadata } from "next";
import PageHeroImage from "@/components/sections/PageHeroImage";

export const metadata: Metadata = {
  alternates: { canonical: "/55-plus-communities" },
  title:
    "55+ Active Adult Communities Las Vegas | Sun City, Del Webb, Heritage | Dr. Jan Duffy",
  description:
    "Find your perfect 55+ community in Las Vegas — including northwest options near Iron Mountain Ranch like Sun City Aliante and Trilogy at Sunstone. Sun City Summerlin, Del Webb, Heritage at Stonebridge, Solera. Dr. Jan Duffy specializes in active adult living. Call (702) 500-1955.",
  keywords: [
    "55+ communities Las Vegas",
    "active adult communities Las Vegas",
    "Sun City Summerlin",
    "Sun City Aliante",
    "Del Webb Lake Las Vegas",
    "Heritage at Stonebridge",
    "Solera at Anthem",
    "Trilogy Summerlin",
    "retirement communities Nevada",
    "55 plus homes Las Vegas",
  ],
  openGraph: {
    title: "55+ Communities Near Iron Mountain Ranch | Dr. Jan Duffy",
    description:
      "Sun City, Del Webb, Heritage at Stonebridge & more—Dr. Duffy specializes in active adult living. Iron Mountain Ranch | Homes by Dr. Jan Duffy.",
    type: "website",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What are the age requirements for 55+ communities in Las Vegas?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Per the Housing for Older Persons Act (HOPA), at least 80% of occupied units must have one resident 55 or older. The remaining 20% can be younger, but some communities require all residents to be 55+. Spouses can be younger in most communities.",
      },
    },
    {
      "@type": "Question",
      name: "Can I buy in a 55+ community if I'm under 55?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Generally no, but there are exceptions. You may purchase if you'll be 55 by close of escrow, or as an investor who will rent to 55+ tenants. Some communities allow residents 45-54 in limited circumstances. A local agent can explain each community's specific rules.",
      },
    },
    {
      "@type": "Question",
      name: "What do HOA fees cover in 55+ communities?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "It depends on the community. Dues usually pay for the clubhouse, pools, fitness rooms, activities and common-area landscaping; some homes also pay a sub-association. Nevada law (NRS 116.4109) gives you the resale package with the current dues and 5 days to cancel after you receive it.",
      },
    },
    {
      "@type": "Question",
      name: "What have homes sold for in Las Vegas 55+ communities lately?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "In the 12 months from December 2025 to November 2026, average sale prices were $504,400 in Sun City Summerlin (472 sales), $635,700 in Sun City Anthem (339), $421,600 in Solera at Anthem (92) and $380,500 in Sun City Aliante (104). Source: Rechat market data.",
      },
    },
    {
      "@type": "Question",
      name: "Can grandchildren visit or stay in 55+ communities?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Guests can visit, but each community sets its own rules on how long guests may stay and who may live there. Read the CC&Rs and rules before you buy, and Dr. Jan Duffy can help you find them.",
      },
    },
    {
      "@type": "Question",
      name: "Why do California residents move to Las Vegas 55+ communities?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Nevada has no state personal income tax, and the Las Vegas Valley single-family median was $476,000 in November 2026 (Las Vegas REALTORS®). Buyers also mention the weather and the 55+ amenities. Compare your own numbers before you decide.",
      },
    },
  ],
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  name: "Iron Mountain Ranch | Homes by Dr. Jan Duffy",
  description:
    "Dr. Jan Duffy helps active adults buy and sell in Las Vegas 55+ communities",
  telephone: "(702) 500-1955",
  url: "https://www.ironmountainranchlasvegas.com/55-plus-communities",
  areaServed: {
    "@type": "City",
    name: "Las Vegas",
    containedIn: "Nevada",
  },
  knowsAbout: [
    "55+ Communities",
    "Active Adult Living",
    "Sun City Summerlin",
    "Sun City Aliante",
    "Del Webb",
    "Heritage at Stonebridge",
  ],
};

// Sales figures: Rechat market data, 12 months December 2025 to November 2026 (all residential),
// area named as Rechat lists it. Home counts: each community association, builder or Summerlin.
const communities = [
  {
    name: "Sun City Summerlin",
    slug: "sun-city-summerlin",
    location: "Summerlin, Las Vegas",
    ageRequirement: "55+ age-restricted",
    avgSale: "$504,400",
    sales12: "472 sales",
    homes: "7,781 homes",
    amenities: ["3 golf courses", "4 community centers", "5 pools", "Clubs"],
    description:
      "Del Webb's first Las Vegas 55+ community, opened in 1989 on the west side of the valley.",
    color: "amber",
  },
  {
    name: "Sun City Anthem",
    slug: "sun-city-anthem",
    location: "Henderson",
    ageRequirement: "55+ age-restricted",
    avgSale: "$635,700",
    sales12: "339 sales",
    homes: "7,144 homes",
    amenities: ["3 community centers", "5 pools", "300-seat theater", "60+ clubs"],
    description:
      "Single-story Del Webb homes in the Anthem area of Henderson, established in 1998.",
    color: "green",
  },
  {
    name: "Sun City Aliante",
    slug: "sun-city-aliante",
    location: "North Las Vegas",
    ageRequirement: "55+ age-restricted",
    avgSale: "$380,500",
    sales12: "104 sales",
    homes: "2,028 homes",
    amenities: ["City-owned golf course", "Community center", "Tennis", "Pickleball"],
    description:
      "An age-restricted community inside the Aliante master plan on the north edge of the valley.",
    color: "blue",
  },
  {
    name: "Del Webb at Lake Las Vegas",
    slug: "del-webb-lake-las-vegas",
    location: "Henderson (Lake Las Vegas)",
    ageRequirement: "55+ age-restricted",
    avgSale: "Ask for recent sales",
    sales12: "No Rechat area",
    homes: "~460 homes",
    amenities: ["10,000 sq ft clubhouse", "Lap & resort pools", "Pickleball", "Bocce"],
    description:
      "A gated Del Webb community that opened in 2020, with trails overlooking Lake Las Vegas.",
    color: "blue",
  },
  {
    name: "Heritage at Stonebridge",
    slug: "heritage-stonebridge",
    location: "Summerlin",
    ageRequirement: "55+ age-qualified",
    avgSale: "Ask for recent sales",
    sales12: "No Rechat area",
    homes: "~420 homes",
    amenities: ["8,000 sq ft clubhouse", "Pool & spa", "Fitness", "Pickleball"],
    description:
      "A gated Lennar neighborhood of single-story homes in the Summerlin village of Stonebridge, opened in 2021.",
    color: "purple",
  },
  {
    name: "Solera at Anthem",
    slug: "solera-anthem",
    location: "Henderson",
    ageRequirement: "55+ age-restricted",
    avgSale: "$421,600",
    sales12: "92 sales",
    homes: "Ask for home count",
    amenities: ["Clubhouse", "Indoor pool", "Tennis", "Pickleball"],
    description:
      "A smaller Del Webb community next to Sun City Anthem, with one clubhouse and its own association.",
    color: "teal",
  },
  {
    name: "Trilogy at Summerlin",
    slug: "trilogy-summerlin",
    location: "Summerlin",
    ageRequirement: "55+ age-qualified",
    avgSale: "Ask for recent sales",
    sales12: "No Rechat area",
    homes: "354 homes",
    amenities: ["Outlook Club", "Culinary studio", "Resort pool", "Pickleball"],
    description:
      "A guard-gated Shea Homes community of attached homes near Town Center Drive and Flamingo Road.",
    color: "rose",
  },
];

const lifestyleBenefits = [
  {
    icon: HomeIcon,
    title: "Low-Maintenance Living",
    description:
      "Exterior maintenance handled by HOA. Spend time enjoying life, not maintaining your home.",
  },
  {
    icon: Star,
    title: "Resort-Style Amenities",
    description:
      "Golf courses, pools, fitness centers, spas, and clubhouses rivaling luxury resorts.",
  },
  {
    icon: Calendar,
    title: "Active Social Calendar",
    description:
      "Clubs, classes and events run by each community association.",
  },
  {
    icon: Shield,
    title: "Gated Entries",
    description:
      "Some communities have gated entries. Ask how each gate is staffed or monitored.",
  },
  {
    icon: DollarSign,
    title: "Nevada Tax Advantages",
    description:
      "Nevada has no state personal income tax. Federal taxes still apply.",
  },
  {
    icon: Sun,
    title: "Desert Climate",
    description:
      "Mild winters for golf, hiking and outdoor activities.",
  },
];

export default function FiftyFiveCommunitiesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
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
              <Link href="/services" className="hover:text-blue-600">
                Services
              </Link>
              {" / "}
              <span className="text-slate-900">55+ Communities</span>
            </nav>
          </div>

          {/* Hero Section */}
          <div className="max-w-4xl mx-auto text-center mb-16">
            <div className="inline-flex items-center bg-amber-100 text-amber-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <Sun className="h-4 w-4 mr-2" />
              Active Adult Living Specialist
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
              Find Your Perfect 55+ Community in Las Vegas
            </h1>
            <p className="text-xl md:text-2xl text-slate-600 mb-8">
              Sun City, Del Webb, Heritage at Stonebridge & more—
              <br className="hidden md:block" />
              <strong>Dr. Duffy specializes in active adult living</strong>
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+17025001955"
                className="inline-flex items-center justify-center bg-blue-600 text-white px-8 py-4 rounded-md font-bold text-lg hover:bg-blue-700 transition-colors"
              >
                <Phone className="h-5 w-5 mr-2" />
                Call (702) 500-1955
              </a>
              <a
                href="http://drjanduffy.realscout.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center bg-slate-100 text-slate-900 px-8 py-4 rounded-md font-bold text-lg hover:bg-slate-200 transition-colors"
              >
                Explore Communities
                <ArrowRight className="h-5 w-5 ml-2" />
              </a>
            </div>
          </div>

          <PageHeroImage pathname="/55-plus-communities" />

          {/* Quick Stats */}
          <section className="mb-16 bg-slate-900 text-white rounded-2xl p-8 md:p-12 max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold mb-8 text-center">
              Las Vegas 55+ Home Sales, 12 Months to November 2026
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-amber-400 mb-1">
                  $504,400
                </div>
                <div className="text-slate-300 text-sm">Sun City Summerlin average</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-400 mb-1">
                  $635,700
                </div>
                <div className="text-slate-300 text-sm">Sun City Anthem average</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold mb-1">$421,600</div>
                <div className="text-slate-300 text-sm">Solera at Anthem average</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-400 mb-1">
                  $380,500
                </div>
                <div className="text-slate-300 text-sm">Sun City Aliante average</div>
              </div>
            </div>
            <p className="text-center text-slate-400 text-xs mt-6">
              Average sale price, December 2025&ndash;November 2026, all residential. Source: Rechat market data,
              each area as Rechat names it.
            </p>
          </section>

          {/* California Relocator Section */}
          <section className="mb-16 max-w-5xl mx-auto">
            <div className="bg-gradient-to-r from-amber-50 to-orange-50 border-l-4 border-amber-500 rounded-r-xl p-8">
              <div className="flex items-start">
                <Palmtree className="h-10 w-10 text-amber-600 mr-4 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">
                    Relocating from California?
                  </h3>
                  <p className="text-lg text-slate-700 mb-4">
                    Many of our 55+ buyers are relocating from California—and for
                    good reason. <strong>Enjoy more home for your money</strong>{" "}
                    with no state personal income tax. Compare your own costs before
                    you decide.
                  </p>
                  <div className="grid md:grid-cols-3 gap-4 mb-4">
                    <div className="bg-white rounded-lg p-4 text-center">
                      <div className="text-2xl font-bold text-green-600">0%</div>
                      <div className="text-sm text-slate-600">
                        State Income Tax
                      </div>
                    </div>
                    <div className="bg-white rounded-lg p-4 text-center">
                      <div className="text-2xl font-bold text-green-600">
                        $476,000
                      </div>
                      <div className="text-sm text-slate-600">
                        Valley single-family median, Nov 2026 (Las Vegas REALTORS®)
                      </div>
                    </div>
                    <div className="bg-white rounded-lg p-4 text-center">
                      <div className="text-2xl font-bold text-green-600">
                        $541,287
                      </div>
                      <div className="text-sm text-slate-600">
                        2026 FHA loan limit, Clark County
                      </div>
                    </div>
                  </div>
                  <p className="text-slate-600 italic">
                    Dr. Jan Duffy can coordinate the sale of your California home
                    with your Las Vegas purchase.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Lifestyle Benefits */}
          <section className="mb-16 max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 text-center">
              Why Active Adults Choose Las Vegas
            </h2>
            <p className="text-lg text-slate-600 text-center mb-8 max-w-3xl mx-auto">
              Beyond the world-class amenities, Las Vegas 55+ communities offer a
              lifestyle that's hard to match anywhere else.
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {lifestyleBenefits.map((benefit) => (
                <div
                  key={benefit.title}
                  className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-lg transition-shadow"
                >
                  <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                    <benefit.icon className="h-6 w-6 text-blue-600" />
                  </div>
                  <h3 className="font-bold text-slate-900 mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-slate-600 text-sm">{benefit.description}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Age Requirements */}
          <section className="mb-16 max-w-5xl mx-auto">
            <div className="bg-blue-50 border-l-4 border-blue-600 rounded-r-xl p-8">
              <div className="flex items-start">
                <Users className="h-8 w-8 text-blue-600 mr-4 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-4">
                    Understanding 55+ Age Requirements
                  </h3>
                  <div className="text-slate-700 space-y-3">
                    <p>
                      <strong>Federal HOPA Guidelines:</strong> At least 80% of
                      occupied units must have one resident 55 or older. The
                      remaining 20% can include younger residents, though
                      individual communities may be more restrictive.
                    </p>
                    <p>
                      <strong>Spouse/Partner Rules:</strong> Most communities
                      allow a spouse or partner under 55 to reside with a
                      qualifying resident. Minimum ages for non-qualifying
                      residents vary (often 40-45 minimum).
                    </p>
                    <p className="text-blue-800 font-medium">
                      Each community has specific rules. Dr. Jan Duffy provides
                      detailed guidance on requirements for any community you're
                      considering.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Communities Grid */}
          <section id="communities" className="mb-16 max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 text-center">
              Las Vegas 55+ Communities
            </h2>
            <p className="text-lg text-slate-600 text-center mb-8">
              Click "View Homes" to explore each community in detail
            </p>
            <div className="grid md:grid-cols-2 gap-8">
              {communities.map((community) => (
                <div
                  key={community.name}
                  className="bg-white border border-slate-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow"
                >
                  <div className="bg-slate-900 text-white p-6">
                    <h3 className="text-xl font-bold mb-1">{community.name}</h3>
                    <div className="flex items-center text-slate-300 text-sm">
                      <MapPin className="h-4 w-4 mr-1" />
                      {community.location}
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-slate-600 mb-4">{community.description}</p>

                    {/* Key Amenities */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {community.amenities.map((amenity) => (
                        <span
                          key={amenity}
                          className="bg-slate-100 text-slate-700 px-3 py-1 rounded-full text-xs font-medium"
                        >
                          {amenity}
                        </span>
                      ))}
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <div className="text-xs text-slate-500 uppercase tracking-wide mb-1">
                          Average Sale (12 mo)
                        </div>
                        <div className="font-bold text-slate-900">
                          {community.avgSale}
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-slate-500 uppercase tracking-wide mb-1">
                          Homes Sold (12 mo)
                        </div>
                        <div className="font-bold text-slate-900">
                          {community.sales12}
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-slate-500 uppercase tracking-wide mb-1">
                          Age Requirement
                        </div>
                        <div className="font-bold text-slate-900 text-sm">
                          {community.ageRequirement}
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-slate-500 uppercase tracking-wide mb-1">
                          Community Size
                        </div>
                        <div className="font-bold text-slate-900">
                          {community.homes}
                        </div>
                      </div>
                    </div>

                    {community.slug ? (
                      <Link
                        href={`/55-plus-communities/${community.slug}`}
                        className="block text-center bg-blue-600 text-white py-3 px-4 rounded-md font-semibold hover:bg-blue-700 transition-colors"
                      >
                        View Homes in {community.name.split(" at ")[0]} →
                      </Link>
                    ) : (
                      <a
                        href="tel:+17025001955"
                        className="block text-center bg-slate-600 text-white py-3 px-4 rounded-md font-semibold hover:bg-slate-700 transition-colors"
                      >
                        Call for {community.name} Info
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Amenities Overview */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              What 55+ Community Amenities Include
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white border border-slate-200 rounded-xl p-6">
                <div className="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                  <Dumbbell className="h-6 w-6 text-green-600" />
                </div>
                <h3 className="font-bold text-slate-900 mb-2">
                  Fitness & Recreation
                </h3>
                <ul className="text-slate-600 text-sm space-y-1">
                  <li>• State-of-the-art fitness centers</li>
                  <li>• Indoor & outdoor pools</li>
                  <li>• Tennis & pickleball courts</li>
                  <li>• Golf courses (many communities)</li>
                  <li>• Walking/biking trails</li>
                </ul>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-6">
                <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                  <Calendar className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="font-bold text-slate-900 mb-2">
                  Social & Activities
                </h3>
                <ul className="text-slate-600 text-sm space-y-1">
                  <li>• Clubs run by each association</li>
                  <li>• Organized travel groups</li>
                  <li>• Classes (art, dance, computers)</li>
                  <li>• Card rooms & game nights</li>
                  <li>• Community events & parties</li>
                </ul>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-6">
                <div className="bg-purple-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                  <Shield className="h-6 w-6 text-purple-600" />
                </div>
                <h3 className="font-bold text-slate-900 mb-2">
                  Convenience
                </h3>
                <ul className="text-slate-600 text-sm space-y-1">
                  <li>• Gated entries (some communities)</li>
                  <li>• Common-area landscaping</li>
                  <li>• On-site restaurants (select)</li>
                  <li>• Healthcare facilities nearby</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Expert Quote */}
          <section className="mb-16 max-w-4xl mx-auto">
            <div className="bg-blue-50 border-l-4 border-blue-600 rounded-r-xl p-8">
              <blockquote className="text-lg text-slate-700 italic mb-4">
                "Buying in a 55+ community involves considerations beyond a
                typical purchase. You need to understand HOA rules, age
                verification processes, and how the community fits your
                lifestyle. As a{" "}
                <strong>Homes by Dr. Jan Duffy</strong> agent
                specializing in active adult communities, I guide clients through
                every step—from touring amenities to reviewing HOA documents. Many
                clients are relocating from California, and they rely on my local
                knowledge to make confident decisions."
              </blockquote>
              <cite className="text-slate-900 font-semibold">
                — Dr. Jan Duffy | Homes by Dr. Jan Duffy
              </cite>
            </div>
          </section>

          {/* FAQ Section */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              55+ Community Buying FAQs
            </h2>
            <div className="space-y-6">
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2 flex items-center">
                  <HelpCircle className="h-5 w-5 text-blue-600 mr-2" />
                  What are the age requirements for 55+ communities in Las Vegas?
                </h3>
                <p className="text-slate-600">
                  Per the Housing for Older Persons Act (HOPA), at least 80% of
                  occupied units must have one resident 55 or older. The remaining
                  20% can be younger, but some communities require all residents
                  to be 55+. Spouses can be younger in most communities.
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2 flex items-center">
                  <HelpCircle className="h-5 w-5 text-blue-600 mr-2" />
                  Can I buy in a 55+ community if I'm under 55?
                </h3>
                <p className="text-slate-600">
                  Generally no, but there are exceptions. You may purchase if
                  you'll be 55 by close of escrow, or as an investor who will rent
                  to 55+ tenants. Some communities allow residents 45-54 in
                  limited circumstances. Dr. Jan can explain each community's
                  specific rules.
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2 flex items-center">
                  <HelpCircle className="h-5 w-5 text-blue-600 mr-2" />
                  What do HOA fees cover in 55+ communities?
                </h3>
                <p className="text-slate-600">
                  It depends on the community. Dues usually pay for the clubhouse,
                  pools, fitness rooms, activities and common-area landscaping.
                  Nevada law (NRS 116.4109) gives you the resale package with the
                  current dues and 5 days to cancel after you receive it.
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2 flex items-center">
                  <HelpCircle className="h-5 w-5 text-blue-600 mr-2" />
                  Why do California residents choose Las Vegas 55+ communities?
                </h3>
                <p className="text-slate-600">
                  Nevada has no state personal income tax, and the Las Vegas
                  Valley single-family median was $476,000 in November 2026
                  (Las Vegas REALTORS&reg;). Buyers also mention the weather and
                  the 55+ amenities. Compare your own numbers before you decide.
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2 flex items-center">
                  <HelpCircle className="h-5 w-5 text-blue-600 mr-2" />
                  Can grandchildren visit or stay in 55+ communities?
                </h3>
                <p className="text-slate-600">
                  Yes, most communities allow guests of any age to visit and stay
                  temporarily (typically 30-90 days per year). However, children
                  cannot be permanent residents. Each community has specific guest
                  policies that Dr. Jan Duffy can explain.
                </p>
              </div>
            </div>
          </section>

          {/* Why Dr. Jan */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-6 text-center">
              Why Choose Dr. Jan Duffy for 55+ Communities?
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex items-start">
                <div className="bg-blue-100 p-2 rounded-full mr-4 flex-shrink-0">
                  <Heart className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-1">
                    Specialized Expertise
                  </h3>
                  <p className="text-slate-600 text-sm">
                    Dr. Jan understands the unique needs of 55+ buyers—from age
                    verification processes to evaluating HOA reserves and
                    understanding community rules.
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-blue-100 p-2 rounded-full mr-4 flex-shrink-0">
                  <Users className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-1">
                    Relocation Support
                  </h3>
                  <p className="text-slate-600 text-sm">
                    Many 55+ buyers relocate from out of state. Dr. Jan offers virtual
                    tours, clear community comparisons, and remote-friendly guidance
                    before you travel.
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-blue-100 p-2 rounded-full mr-4 flex-shrink-0">
                  <Shield className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-1">Direct Representation</h3>
                  <p className="text-slate-600 text-sm">
                    Clear guidance and integrity matter when making one of life&apos;s
                    biggest decisions—you work with Dr. Jan throughout.
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-blue-100 p-2 rounded-full mr-4 flex-shrink-0">
                  <DollarSign className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-1">
                    No-Pressure Approach
                  </h3>
                  <p className="text-slate-600 text-sm">
                    55+ buyers often take time to decide. Dr. Jan provides
                    information and guidance without pressure, letting you move at
                    your own pace.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Final CTA */}
          <section className="text-center bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Let's Find Your Ideal Lifestyle Match
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Ready to explore active adult living in Las Vegas? Contact Dr. Jan
              Duffy for a free consultation and personalized community
              recommendations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <a
                href="tel:+17025001955"
                className="inline-flex items-center justify-center bg-white text-blue-600 px-8 py-4 rounded-md font-bold text-lg hover:bg-blue-50 transition-colors"
              >
                <Phone className="h-5 w-5 mr-2" />
                Call/Text (702) 500-1955
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center bg-blue-500 text-white px-8 py-4 rounded-md font-bold text-lg hover:bg-blue-400 transition-colors"
              >
                Request Information
              </Link>
            </div>
            <p className="text-blue-200 text-lg">
              Here to make your transition smooth, Dr. Jan{" "}
              <span role="img" aria-label="sunshine">
                ☀️
              </span>
            </p>
            <p className="mt-4 text-blue-300 text-sm">
              Iron Mountain Ranch | Homes by Dr. Jan Duffy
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
