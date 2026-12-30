import Navbar from "@/components/layouts/Navbar";
import RealScoutListings from "@/components/realscout/RealScoutListings";
import ReviewsSection from "@/components/sections/ReviewsSection";
import FAQSection from "@/components/sections/FAQSection";
import Footer from "@/components/layouts/Footer";
import Link from "next/link";
import Image from "next/image";
import { Phone, Trees, MapPin, GraduationCap, Home as HomeIcon } from "lucide-react";
import { getPageDomainConfig } from "@/lib/get-domain-config";
import { getFaqsForDomain } from "@/lib/faq-config";
import { agentInfo, agentStats, marketStats, officeInfo, siteConfig } from "@/lib/site-config";
import { generateFAQSchema } from "@/lib/schema";
import ImrHyperlocalBand from "@/components/sections/ImrHyperlocalBand";
import { HOME_HERO } from "@/lib/page-images";
import HeroBrandPortrait from "@/components/sections/HeroBrandPortrait";

// Maps pageType → human-readable FAQ section title/subtitle
const FAQ_SECTION_COPY: Record<
  string,
  { title: string; subtitle: string }
> = {
  community: {
    title: "Community Real Estate FAQ",
    subtitle: "Common questions from buyers and sellers in this neighborhood",
  },
  luxury: {
    title: "Luxury Las Vegas Real Estate FAQ",
    subtitle: "What high-end buyers and sellers ask Dr. Jan most",
  },
  "55plus": {
    title: "55+ Community FAQ",
    subtitle: "Everything active-adult buyers need to know before moving",
  },
  search: {
    title: "Las Vegas Home Search FAQ",
    subtitle: "Straight answers from a Las Vegas market expert licensed since 2008 · 35 years in Las Vegas",
  },
  lifestyle: {
    title: "Moving to Las Vegas FAQ",
    subtitle: "What relocating buyers ask Dr. Jan most often",
  },
  investment: {
    title: "Las Vegas Investment Property FAQ",
    subtitle: "Numbers, strategy, and market insight for investors",
  },
};

export default async function Home() {
  const config = await getPageDomainConfig();

  const faqs = getFaqsForDomain(config.pageType, config.domain);
  const faqCopy = FAQ_SECTION_COPY[config.pageType] ?? FAQ_SECTION_COPY["search"];

  const faqTitle =
    config.pageType === "community" || config.pageType === "55plus"
      ? `${config.neighborhood} FAQ`
      : faqCopy.title;

  const siteUrl =
    config.domain !== "default"
      ? `https://www.${config.domain}`
      : siteConfig.url;

  const isIMR = config.neighborhood === "Iron Mountain Ranch";
  const imr = marketStats.ironMountainRanch;
  const lv = marketStats.lasVegas;

  const marketStatCards = isIMR
    ? [
        { value: String(imr.homesSold12mo), label: "Homes sold", sub: "Dec 2025 – Nov 2026" },
        { value: imr.avgSalePriceFormatted, label: "Average sale price", sub: "12 months" },
        { value: `${imr.avgDaysOnMarket12mo} days`, label: "Average days on market", sub: "12 months" },
        { value: String(imr.activeListingsNov2026), label: "Homes listed for sale", sub: "November 2026" },
      ]
    : [
        { value: lv.singleFamilyMedianFormatted, label: "Single-family median", sub: lv.singleFamilyYoY },
        { value: lv.condoMedianFormatted, label: "Condo/townhome median", sub: lv.condoYoY },
        { value: lv.singleFamilyWithoutOffers, label: "Single-family homes without offers", sub: "up 10.2%" },
        { value: lv.monthsSupply, label: "Of supply", sub: "5 months a year ago" },
      ];

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    "@id": `${siteUrl}#local-agent`,
    name: isIMR
      ? `${siteConfig.name} | ${siteConfig.byline}`
      : `Dr. Jan Duffy - ${config.neighborhood} Real Estate`,
    url: siteUrl,
    telephone: agentInfo.phoneTel.replace("tel:", ""),
    email: agentInfo.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: officeInfo.address.street,
      addressLocality: officeInfo.address.city,
      addressRegion: officeInfo.address.state,
      postalCode: officeInfo.address.zip,
      addressCountry: "US",
    },
    areaServed: {
      "@type": "Place",
      name: `${config.neighborhood}, Las Vegas, NV`,
    },
  };

  const faqSchema = generateFAQSchema(faqs);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Navbar />
      <main>
        {/* Domain-Aware Hero — full-opacity photo, light scrim only for text contrast */}
        <section className="relative bg-slate-900 text-white py-24 md:py-32 overflow-hidden">
          <Image
            src={HOME_HERO.src}
            alt={HOME_HERO.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/25 to-black/15"
            aria-hidden
          />
          <div className="relative z-10 container mx-auto px-4 text-center">
            {/* Agent portrait — brand awareness for Homes by Dr. Jan Duffy */}
            <HeroBrandPortrait
              size="lg"
              showByline={false}
              onDark
              priority
              className="mb-6"
            />
            {/* Brand-first hero: site name is the hero signal; byline sits under it */}
            {!isIMR && config.ctaBadge ? (
              <p className="text-sm md:text-base font-medium tracking-[0.18em] uppercase text-white/80 mb-4">
                {config.ctaBadge}
              </p>
            ) : null}
            <h1
              id="tldr"
              className="text-5xl md:text-6xl lg:text-7xl font-bold mb-3 leading-[1.05] tracking-tight"
            >
              {isIMR ? siteConfig.name : config.heroHeadline}
            </h1>
            <p
              className={`text-xl md:text-2xl text-white/90 font-medium ${
                isIMR ? "mb-4" : "mb-10"
              }`}
            >
              {isIMR ? siteConfig.byline : config.heroSubheadline}
            </p>
            {isIMR ? (
              <p className="text-lg md:text-xl text-white/75 mb-10 max-w-2xl mx-auto">
                {config.heroSubheadline}
              </p>
            ) : null}

            {/* RealScout Search Widget */}
            <div className="mb-8 flex justify-center">
              <div
                dangerouslySetInnerHTML={{
                  __html: `<realscout-simple-search agent-encoded-id="${config.realscoutAgentId}"></realscout-simple-search>`,
                }}
              />
            </div>

            {/* Trust Indicators — aligned with agentStats for E-E-A-T */}
            <div className="flex flex-wrap justify-center gap-6 text-white/80 text-sm">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-white">{agentStats.transactionsClosed}+</span>
                <span>Families Helped</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-white">Since {agentStats.servingSince}</span>
                <span>Las Vegas Experience</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-white">{agentStats.averageRating.toFixed(1)}★</span>
                <span>Client Rating</span>
              </div>
            </div>
          </div>
        </section>

        {/* RealScout MLS carousel — directly below hero on every page */}
        <RealScoutListings compact />

        {/* Iron Mountain Ranch at a glance — sourced local facts */}
        <section className="py-16 md:py-20 bg-white" aria-labelledby="imr-glance">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center mb-12">
              <h2 id="imr-glance" className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                Iron Mountain Ranch at a Glance
              </h2>
              <p className="text-lg text-slate-600">
                A resale community of {imr.totalHomes} homes in northwest Las Vegas, ZIP codes{" "}
                {imr.zipCodes.join(" and ")}, near Iron Mountain Road and N. Decatur Blvd.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
              <div className="rounded-xl border border-slate-200 p-6">
                <div className="flex items-center gap-3 mb-3">
                  <HomeIcon className="h-6 w-6 text-blue-600" aria-hidden />
                  <h3 className="font-bold text-lg text-slate-900">The community</h3>
                </div>
                <ul className="space-y-2 text-slate-700 text-sm">
                  <li>
                    • {imr.totalHomes} homes under the Iron Mountain Ranch Landscape Maintenance
                    Association, established in {imr.lmaEstablished}. The association, managed by
                    FirstService Residential, looks after the shared landscaping and parks.
                  </li>
                  <li>
                    • Many sections also have their own association and dues, and some have gated
                    streets. Gate access and dues differ from street to street.
                  </li>
                  <li>
                    • Before you buy, the seller must give you the association resale package. Under
                    Nevada law (NRS 116.4109) you can cancel in writing within five days of receiving it.
                  </li>
                </ul>
                <p className="text-xs text-slate-500 mt-4">
                  Source: Iron Mountain Ranch Landscape Maintenance Association resident portal;
                  Nevada Revised Statutes 116.4109.
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 p-6">
                <div className="flex items-center gap-3 mb-3">
                  <Trees className="h-6 w-6 text-blue-600" aria-hidden />
                  <h3 className="font-bold text-lg text-slate-900">Parks and open space nearby</h3>
                </div>
                <ul className="space-y-2 text-slate-700 text-sm">
                  <li>
                    • <strong>Floyd Lamb Park at Tule Springs</strong>, 9200 Tule Springs Rd., about
                    2.7 miles away: a 680-acre City of Las Vegas park with fishing ponds, walking and
                    jogging paths, horse trails, mountain bike trails, a BMX pump track, reservable
                    picnic areas and the historic Tule Springs Ranch. Entry is $6 per vehicle, card only.
                  </li>
                  <li>
                    • <strong>Tule Springs Fossil Beds National Monument</strong>, about 3.6 miles
                    away, run by the National Park Service.
                  </li>
                  <li>
                    • <strong>Centennial Hills Park</strong>, 7101 N. Buffalo Dr., about 2.7 miles away.
                  </li>
                </ul>
                <p className="text-xs text-slate-500 mt-4">
                  Source: City of Las Vegas, Floyd Lamb Park page. Distances are straight-line from
                  map coordinates, checked December 26, 2026, not drive times.
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 p-6">
                <div className="flex items-center gap-3 mb-3">
                  <GraduationCap className="h-6 w-6 text-blue-600" aria-hidden />
                  <h3 className="font-bold text-lg text-slate-900">Public schools within about a mile</h3>
                </div>
                <ul className="space-y-2 text-slate-700 text-sm">
                  <li>• Kitty McDonough Ward Elementary, 5555 Horse Dr.</li>
                  <li>• Howard Heckethorn Elementary, 5150 Whispering Sands Dr.</li>
                  <li>• Anthony Saville Middle School, 8101 N. Torrey Pines Dr.</li>
                  <li>• Shadow Ridge High School, 5050 Brent Ln.</li>
                </ul>
                <p className="text-xs text-slate-500 mt-4">
                  Clark County School District assigns schools by address. Check zoning for any
                  home with CCSD before you rely on it.
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 p-6">
                <div className="flex items-center gap-3 mb-3">
                  <MapPin className="h-6 w-6 text-blue-600" aria-hidden />
                  <h3 className="font-bold text-lg text-slate-900">Distances (straight line)</h3>
                </div>
                <ul className="space-y-2 text-slate-700 text-sm">
                  <li>• Centennial Hills Hospital, 6900 N. Durango Dr.: about 3.9 miles</li>
                  <li>• Fremont Street, downtown Las Vegas: about 10.8 miles</li>
                  <li>• Harry Reid International Airport: about 16.3 miles</li>
                </ul>
                <p className="text-xs text-slate-500 mt-4">
                  Measured from map coordinates on December 26, 2026. Driving distance and time
                  are longer and depend on route and traffic.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Market Stats — IMR-accurate when primary area is Iron Mountain Ranch */}
        <section className="py-16 bg-slate-900 text-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold mb-3">
                {isIMR
                  ? "Iron Mountain Ranch Home Sales, 12 Months to November 2026"
                  : "Las Vegas Valley Home Sales, November 2026"}
              </h2>
              <p className="text-slate-400">
                {isIMR
                  ? "Only a few homes sell here each month, so these are 12-month totals and averages."
                  : lv.sourceLine}
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
              {marketStatCards.map(({ value, label, sub }) => (
                <div key={label} className="text-center">
                  <div className="text-4xl font-bold text-blue-400 mb-1">{value}</div>
                  <div className="text-slate-300 text-sm">{label}</div>
                  {sub && <div className="text-green-400 text-xs mt-1">{sub}</div>}
                </div>
              ))}
            </div>
            {isIMR && (
              <div className="text-center text-slate-400 text-sm mt-8 max-w-2xl mx-auto space-y-2">
                <p>
                  Price per square foot averaged {imr.avgPricePerSqFtFormatted.replace("/sq ft", "")}.
                  For the wider valley: the Las Vegas Valley single-family median was{" "}
                  {lv.singleFamilyMedianFormatted} in November 2026, {lv.singleFamilyYoY}, with{" "}
                  {lv.monthsSupply} of supply ({lv.sourceLine.replace("Las Vegas Valley, November 2026 · ", "")}).
                </p>
                <p className="text-slate-500 text-xs">
                  {imr.sourceLine}. Rechat figures come from a third-party data provider and can
                  differ from MLS counts. Updated {marketStats.lastUpdated}.{" "}
                  <Link href="/neighborhoods/iron-mountain-ranch" className="text-blue-400 hover:underline">
                    Full community guide
                  </Link>
                  .
                </p>
              </div>
            )}
            <div className="text-center mt-8">
              <Link href="/market-report" className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md font-semibold transition-colors">
                Full Market Report
              </Link>
            </div>
          </div>
        </section>

        <ReviewsSection />

        <div id="faq">
          <FAQSection
            faqs={faqs}
            title={faqTitle}
            subtitle={faqCopy.subtitle}
          />
        </div>

        {/* Domain-Specific CTA — NAP phone from site-config */}
        <section className="py-16 md:py-20 bg-blue-600 text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {config.ctaHeadline}
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              {config.ctaSubheadline}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={agentInfo.phoneTel}
                className="inline-flex items-center justify-center bg-white text-blue-600 px-8 py-4 rounded-md font-bold text-lg hover:bg-blue-50 transition-colors"
              >
                <Phone className="h-5 w-5 mr-2" />
                Call {agentInfo.phone}
              </a>
              <Link
                href="/contact"
                className="inline-block bg-blue-700 hover:bg-blue-800 text-white px-8 py-4 rounded-md font-bold text-lg transition-colors"
              >
                Send a Message
              </Link>
            </div>
            <p className="mt-6 text-blue-200 text-sm">
              Dr. Jan Duffy | Iron Mountain Ranch | Homes by Dr. Jan Duffy
            </p>
            <p className="mt-2 text-blue-200/80 text-xs">
              {officeInfo.address.full} · {agentInfo.phone}
            </p>
          </div>
        </section>
      </main>
      <ImrHyperlocalBand topic="general" />
      <Footer />
    </>
  );
}
