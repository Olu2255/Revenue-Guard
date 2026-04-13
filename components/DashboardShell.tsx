"use client";

import { useState } from "react";
import { AgentActionsList } from "@/components/AgentActionsList";
import { AlertsList } from "@/components/AlertsList";
import { IncidentDetailModal } from "@/components/IncidentDetailModal";
import { KPIGrid } from "@/components/KPIGrid";
import { KiteAuditTimeline } from "@/components/KiteAuditTimeline";
import { RevenueChart } from "@/components/RevenueChart";
import { transactions } from "@/data/transactions";
import { analyseTransactions } from "@/lib/revenue-agent";
import type { Anomaly } from "@/types/revenue";

const formatRunTime = (date: Date) =>
  new Intl.DateTimeFormat("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false
  }).format(date);

export function DashboardShell() {
  const [isRunning, setIsRunning] = useState(false);
  const [lastRun, setLastRun] = useState("09:14:00");
  const [selectedAnomaly, setSelectedAnomaly] = useState<Anomaly | null>(null);
  const analysis = analyseTransactions(transactions);

  const totalPaidSpend = analysis.agentActions.reduce((total, action) => total + action.cost, 0);

  const runAgent = () => {
    setIsRunning(true);
    window.setTimeout(() => {
      setLastRun(formatRunTime(new Date()));
      setIsRunning(false);
    }, 700);
  };

  const selectedAction = selectedAnomaly
    ? analysis.agentActions.find((action) => action.anomalyId === selectedAnomaly.id)
    : undefined;

  return (
    <>
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <section className="rounded-lg border border-line bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase text-signal">Revenue command center</p>
              <h1 className="mt-2 text-4xl font-semibold text-ink">Autonomous revenue intelligence</h1>
              <p className="mt-3 max-w-3xl text-base leading-7 text-graphite">
                The agent scanned 48 transactions, detected revenue leakage, executed paid and
                internal workflows, then wrote the decision trail to Kite.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="rounded-lg border border-line bg-fog px-4 py-3 text-sm">
                <p className="font-semibold text-ink">Last agent run</p>
                <p className="text-graphite">{lastRun} UTC</p>
              </div>
              <button
                type="button"
                onClick={runAgent}
                className="rounded-lg bg-ink px-5 py-3 text-sm font-semibold text-white transition hover:bg-graphite disabled:cursor-wait disabled:opacity-70"
                disabled={isRunning}
              >
                {isRunning ? "Running agent..." : "Run Agent"}
              </button>
            </div>
          </div>
        </section>

        <div className="mt-6">
          <KPIGrid kpis={analysis.kpis} />
        </div>

        <div className="mt-6 grid gap-6 xl:grid-cols-[1.25fr_0.75fr]">
          <RevenueChart series={analysis.revenueSeries} />
          <section className="rounded-lg border border-line bg-ink p-5 text-white shadow-sm">
            <p className="text-sm font-semibold uppercase text-mint">Autonomy summary</p>
            <h2 className="mt-2 text-2xl font-semibold">Detect, decide, act, attest</h2>
            <div className="mt-6 space-y-4">
              {[
                ["Transactions monitored", String(transactions.length)],
                ["Anomalies detected", String(analysis.anomalies.length)],
                ["Actions executed", String(analysis.agentActions.length)],
                ["Paid API spend", `$${totalPaidSpend.toFixed(2)}`],
                ["Kite attestations", String(analysis.kiteLogs.length)]
              ].map(([label, value]) => (
                <div key={label} className="flex items-center justify-between border-b border-white/10 pb-3">
                  <span className="text-sm text-white/70">{label}</span>
                  <span className="text-lg font-semibold text-white">{value}</span>
                </div>
              ))}
            </div>
            <div className="mt-5 rounded-lg border border-white/10 bg-white/10 p-4 text-sm leading-6 text-white/75">
              RevenueGuard AI selected different tools by issue type: analytics for revenue
              drops, alerts for cancellation risk, reports for discounts and a paid finance
              workflow for delayed payments.
            </div>
          </section>
        </div>

        <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_0.9fr]">
          <AlertsList
            anomalies={analysis.anomalies}
            selectedId={selectedAnomaly?.id}
            onSelect={setSelectedAnomaly}
          />
          <AgentActionsList actions={analysis.agentActions} anomalies={analysis.anomalies} />
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <section className="rounded-lg border border-line bg-white p-5 shadow-sm">
            <p className="text-sm font-semibold uppercase text-signal">Agent workflow</p>
            <h2 className="mt-2 text-2xl font-semibold text-ink">Live decision path</h2>
            <div className="mt-6 space-y-3">
              {[
                ["Ingest", "48 transaction records normalized from Stripe, Shopify and partner channels."],
                ["Detect", "Rules identified revenue drop, cancellation spike, discount exposure and payment delays."],
                ["Decide", "Action type selected from issue severity, metric, impact and operational owner."],
                ["Execute", "Analytics API and LedgerSync paid workflow simulated with cost settlement."],
                ["Attest", "Kite log entries generated with event type, entity link and pseudo hash."]
              ].map(([label, body], index) => (
                <article key={label} className="flex gap-3 rounded-lg border border-line bg-fog p-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-white text-sm font-semibold text-signal shadow-sm">
                    {index + 1}
                  </span>
                  <div>
                    <p className="font-semibold text-ink">{label}</p>
                    <p className="mt-1 text-sm leading-6 text-graphite">{body}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
          <KiteAuditTimeline logs={analysis.kiteLogs} />
        </div>
      </div>

      {selectedAnomaly ? (
        <IncidentDetailModal
          anomaly={selectedAnomaly}
          action={selectedAction}
          kiteLogs={analysis.kiteLogs.filter((log) => log.anomalyId === selectedAnomaly.id)}
          onClose={() => setSelectedAnomaly(null)}
        />
      ) : null}
    </>
  );
}
