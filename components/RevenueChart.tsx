import type { RevenuePoint } from "@/types/revenue";

const formatCurrency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  notation: "compact",
  maximumFractionDigits: 0
});

const formatDate = (date: string) =>
  new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" }).format(
    new Date(`${date}T00:00:00.000Z`)
  );

export function RevenueChart({ series }: { series: RevenuePoint[] }) {
  const safeSeries =
    series.length > 0
      ? series
      : [
          {
            date: "2026-04-12",
            revenue: 0,
            cancellations: 0,
            delayedPayments: 0,
            discountAmount: 0
          }
        ];
  const maxRevenue = Math.max(...safeSeries.map((item) => item.revenue), 1);
  const minPoint = safeSeries.reduce(
    (lowest, item, index) => (item.revenue < lowest.item.revenue ? { item, index } : lowest),
    { item: safeSeries[0], index: 0 }
  );

  const pointFor = (item: RevenuePoint, index: number) => {
    const width = 560;
    const height = 176;
    const x = 22 + (index / Math.max(safeSeries.length - 1, 1)) * width;
    const y = 214 - (item.revenue / maxRevenue) * height;

    return { x, y };
  };

  const points = safeSeries.map(pointFor);
  const line = points.map((point) => `${point.x},${point.y}`).join(" ");
  const area = `22,230 ${line} 582,230`;
  const marker = pointFor(minPoint.item, minPoint.index);

  return (
    <section className="rounded-lg border border-line bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase text-signal">Revenue trend</p>
          <h2 className="mt-2 text-2xl font-semibold text-ink">Anomaly visible in the last week</h2>
          <p className="mt-2 text-sm text-graphite">
            The agent compares current revenue against the previous seven-day baseline.
          </p>
        </div>
        <div className="rounded-lg border border-red-200 bg-[#fff0ee] px-4 py-3 text-sm">
          <p className="font-semibold text-coral">Revenue dip detected</p>
          <p className="text-graphite">Lowest point: {formatCurrency.format(minPoint.item.revenue)}</p>
        </div>
      </div>

      <div className="mt-6 overflow-hidden rounded-lg border border-line bg-fog">
        <svg viewBox="0 0 604 260" className="h-72 w-full" role="img" aria-label="Revenue trend chart">
          <defs>
            <linearGradient id="revenueArea" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#008f6b" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#008f6b" stopOpacity="0.02" />
            </linearGradient>
          </defs>
          {[50, 95, 140, 185, 230].map((y) => (
            <line key={y} x1="22" x2="582" y1={y} y2={y} stroke="#d9dee7" strokeDasharray="4 6" />
          ))}
          <polygon points={area} fill="url(#revenueArea)" />
          <polyline points={line} fill="none" stroke="#008f6b" strokeLinecap="round" strokeWidth="4" />
          {points.map((point, index) => (
            <circle key={safeSeries[index].date} cx={point.x} cy={point.y} r="4" fill="#008f6b" />
          ))}
          <circle cx={marker.x} cy={marker.y} r="8" fill="#d84f3f" stroke="#ffffff" strokeWidth="4" />
          <text x="22" y="28" fill="#2f343c" fontSize="13" fontWeight="600">
            {formatCurrency.format(maxRevenue)}
          </text>
          <text x={Math.max(marker.x - 64, 28)} y={Math.max(marker.y - 18, 30)} fill="#d84f3f" fontSize="13" fontWeight="700">
            anomaly
          </text>
        </svg>
        <div className="grid grid-cols-4 gap-px bg-line text-xs text-graphite sm:grid-cols-7">
          {safeSeries.slice(-7).map((point) => (
            <div key={point.date} className="bg-white px-3 py-2">
              <p className="font-semibold text-ink">{formatDate(point.date)}</p>
              <p>{formatCurrency.format(point.revenue)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
