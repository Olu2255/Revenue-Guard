import type { KPI } from "@/types/revenue";

const toneStyles: Record<KPI["tone"], string> = {
  neutral: "border-line bg-white text-ink",
  positive: "border-emerald-200 bg-mint text-ink",
  warning: "border-amber-200 bg-[#fff7e8] text-ink",
  danger: "border-red-200 bg-[#fff0ee] text-ink"
};

export function KPIGrid({ kpis }: { kpis: KPI[] }) {
  return (
    <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-6">
      {kpis.map((kpi) => (
        <article key={kpi.label} className={`rounded-lg border p-5 ${toneStyles[kpi.tone]}`}>
          <p className="text-sm font-medium text-graphite">{kpi.label}</p>
          <p className="mt-3 text-3xl font-semibold text-ink">{kpi.value}</p>
          <p className="mt-2 text-sm text-graphite">{kpi.helper}</p>
        </article>
      ))}
    </section>
  );
}
