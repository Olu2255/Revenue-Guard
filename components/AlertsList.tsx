import type { Anomaly, Severity } from "@/types/revenue";

const severityStyles: Record<Severity, string> = {
  critical: "bg-[#fff0ee] text-coral border-red-200",
  high: "bg-[#fff7e8] text-amber border-amber-200",
  medium: "bg-mint text-signal border-emerald-200",
  low: "bg-fog text-graphite border-line"
};

export function AlertsList({
  anomalies,
  selectedId,
  onSelect
}: {
  anomalies: Anomaly[];
  selectedId?: string;
  onSelect: (anomaly: Anomaly) => void;
}) {
  return (
    <section className="rounded-lg border border-line bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase text-signal">Detected anomalies</p>
          <h2 className="mt-2 text-2xl font-semibold text-ink">Issues requiring action</h2>
        </div>
        <span className="rounded-md bg-ink px-3 py-1 text-sm font-semibold text-white">
          {anomalies.length} open
        </span>
      </div>

      <div className="mt-5 divide-y divide-line">
        {anomalies.map((anomaly) => (
          <button
            key={anomaly.id}
            type="button"
            onClick={() => onSelect(anomaly)}
            className={`grid w-full gap-3 py-4 text-left transition hover:bg-fog sm:grid-cols-[1fr_auto] ${
              selectedId === anomaly.id ? "bg-fog" : ""
            }`}
          >
            <span>
              <span className="flex flex-wrap items-center gap-2">
                <span
                  className={`rounded-md border px-2 py-1 text-xs font-semibold uppercase ${severityStyles[anomaly.severity]}`}
                >
                  {anomaly.severity}
                </span>
                <span className="text-base font-semibold text-ink">{anomaly.title}</span>
              </span>
              <span className="mt-2 block text-sm leading-6 text-graphite">
                {anomaly.description}
              </span>
              <span className="mt-3 block text-sm font-medium text-ink">
                Recommended: {anomaly.recommendedAction}
              </span>
            </span>
            <span className="flex flex-row gap-3 text-sm sm:flex-col sm:items-end">
              <span className="rounded-md bg-mint px-2 py-1 font-semibold text-signal">
                {Math.round(anomaly.confidence * 100)}% confidence
              </span>
              <span className="text-graphite">{anomaly.metric}</span>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
