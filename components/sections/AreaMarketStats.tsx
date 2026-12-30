import { AREA_MARKET, areaSourceLine } from "@/lib/area-market";

/** Dated, sourced market block for a neighborhood page (Rechat market data). */
export default function AreaMarketStats({ area }: { area: keyof typeof AREA_MARKET | string }) {
  const a = AREA_MARKET[area];
  if (!a) return null;
  const cards = [
    { value: a.price, label: a.priceLabel },
    { value: a.homesSold12mo.toLocaleString("en-US"), label: "Homes sold, Dec 2025 – Nov 2026" },
    { value: `${a.daysOnMarket} days`, label: a.daysLabel },
    { value: a.activeListingsNov2026.toLocaleString("en-US"), label: "Homes listed for sale, November 2026" },
  ];
  return (
    <section className="mb-16 bg-slate-900 text-white rounded-2xl p-8 md:p-12 max-w-5xl mx-auto">
      <h2 className="text-2xl font-bold mb-8 text-center">
        {a.name} Home Sales | {a.basis === "twelveMonth" ? "12 Months to November 2026" : "November 2026"}
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {cards.map((c) => (
          <div key={c.label} className="text-center">
            <div className="text-3xl font-bold text-blue-400 mb-1">{c.value}</div>
            <div className="text-slate-300 text-sm">{c.label}</div>
          </div>
        ))}
      </div>
      <p className="text-center text-slate-400 text-xs mt-6">
        {areaSourceLine(a)}. Price per square foot: {a.pricePerSqFt}. Figures come from a
        third-party data provider and can differ from MLS counts.
      </p>
    </section>
  );
}
