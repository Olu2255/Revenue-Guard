"use client";

import type { AgentAction, Anomaly, KiteLog } from "@/types/revenue";

const formatCurrency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
});

export function IncidentDetailModal({
  anomaly,
  action,
  kiteLogs,
  onClose
}: {
  anomaly: Anomaly;
  action?: AgentAction;
  kiteLogs: KiteLog[];
  onClose: () => void;
}) {
  const primaryLog = kiteLogs.find(
    (log) => log.relatedEntityId === action?.id || log.relatedEntityId === anomaly.id
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 px-4 py-6">
      <button
        type="button"
        className="absolute inset-0 cursor-default"
        aria-label="Close incident details"
        onClick={onClose}
      />
      <section className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-lg border border-line bg-white shadow-panel">
        <div className="border-b border-line p-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase text-signal">Incident detail</p>
              <h2 className="mt-2 text-2xl font-semibold text-ink">{anomaly.title}</h2>
              <p className="mt-2 text-sm leading-6 text-graphite">{anomaly.description}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-line px-3 py-2 text-sm font-semibold text-graphite transition hover:bg-fog"
            >
              Close
            </button>
          </div>
        </div>

        <div className="grid gap-5 p-5 md:grid-cols-2">
          <div className="rounded-lg border border-line bg-fog p-4">
            <p className="text-sm font-semibold text-ink">Why the agent flagged it</p>
            <p className="mt-2 text-sm leading-6 text-graphite">{anomaly.rootCauseHypothesis}</p>
          </div>
          <div className="rounded-lg border border-line bg-fog p-4">
            <p className="text-sm font-semibold text-ink">Affected metric</p>
            <p className="mt-2 text-2xl font-semibold text-ink">{anomaly.metric}</p>
            <p className="mt-2 text-sm text-graphite">{anomaly.impact}</p>
          </div>
          <div className="rounded-lg border border-line bg-fog p-4">
            <p className="text-sm font-semibold text-ink">Action taken</p>
            <p className="mt-2 text-base font-semibold text-ink">
              {action?.label ?? "Action queued for operator review"}
            </p>
            <p className="mt-2 text-sm leading-6 text-graphite">
              {action?.resultSummary ?? anomaly.recommendedAction}
            </p>
          </div>
          <div className="rounded-lg border border-line bg-fog p-4">
            <p className="text-sm font-semibold text-ink">Execution cost</p>
            <p className="mt-2 text-2xl font-semibold text-ink">
              {action && action.cost > 0 ? formatCurrency.format(action.cost) : "No fee"}
            </p>
            <p className="mt-2 text-sm text-graphite">
              {action ? `${action.provider} payment status: ${action.paymentStatus}` : "Awaiting execution"}
            </p>
          </div>
        </div>

        <div className="border-t border-line p-5">
          <p className="text-sm font-semibold text-ink">Kite attestation status</p>
          <div className="mt-3 rounded-lg border border-line bg-ink p-4 text-white">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="rounded-md bg-white/10 px-2 py-1 text-xs font-semibold uppercase">
                {primaryLog?.eventType ?? "attestation_written"}
              </span>
              <span className="rounded-md bg-mint px-2 py-1 text-xs font-semibold text-signal">
                {primaryLog?.status ?? "confirmed"}
              </span>
            </div>
            <p className="mt-3 text-sm leading-6 text-white/80">
              {primaryLog?.summary ?? "Kite attestation recorded for autonomous decision."}
            </p>
            <p className="mt-3 break-all font-mono text-xs text-white/70">
              {primaryLog?.attestationHash ?? "0xrgai0000000000000000000000000000"}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
