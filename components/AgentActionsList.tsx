import type { AgentAction, Anomaly } from "@/types/revenue";

const formatCurrency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
});

const formatTime = (timestamp: string) =>
  new Intl.DateTimeFormat("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false
  }).format(new Date(timestamp));

export function AgentActionsList({
  actions,
  anomalies
}: {
  actions: AgentAction[];
  anomalies: Anomaly[];
}) {
  const anomalyById = new Map(anomalies.map((anomaly) => [anomaly.id, anomaly]));

  return (
    <section className="rounded-lg border border-line bg-white p-5 shadow-sm">
      <div>
        <p className="text-sm font-semibold uppercase text-signal">Agent actions</p>
        <h2 className="mt-2 text-2xl font-semibold text-ink">Autonomous execution log</h2>
        <p className="mt-2 text-sm text-graphite">
          Each action is linked to an anomaly and settled or attested after execution.
        </p>
      </div>

      <div className="mt-5 space-y-3">
        {actions.map((action) => (
          <article key={action.id} className="rounded-lg border border-line bg-fog p-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-semibold text-ink">{action.label}</h3>
                <p className="mt-1 text-sm text-graphite">
                  Related: {anomalyById.get(action.anomalyId)?.title ?? action.anomalyId}
                </p>
              </div>
              <span className="rounded-md bg-mint px-2 py-1 text-xs font-semibold uppercase text-signal">
                {action.status}
              </span>
            </div>
            <div className="mt-4 grid gap-3 text-sm text-graphite sm:grid-cols-3">
              <p>
                <span className="block font-semibold text-ink">{formatTime(action.executedAt)}</span>
                executed
              </p>
              <p>
                <span className="block font-semibold text-ink">{action.provider}</span>
                provider
              </p>
              <p>
                <span className="block font-semibold text-ink">
                  {action.cost > 0 ? formatCurrency.format(action.cost) : "No fee"}
                </span>
                {action.paymentStatus.replace("_", " ")}
              </p>
            </div>
            <p className="mt-4 text-sm leading-6 text-graphite">{action.resultSummary}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
