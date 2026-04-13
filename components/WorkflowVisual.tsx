const workflowSteps = [
  "Ingest transaction data",
  "Detect issue",
  "Decide best action",
  "Execute tool or paid API",
  "Write Kite attestation"
];

export function WorkflowVisual() {
  return (
    <section id="workflow" className="soft-grid bg-fog px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase text-signal">Autonomous loop</p>
            <h2 className="mt-3 text-3xl font-semibold text-ink sm:text-4xl">
              RevenueGuard AI does not stop at analysis.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-graphite">
              The MVP demonstrates a complete agent path: monitor live revenue data, detect
              leakage, choose a workflow, pay for an external action when needed and prove
              the decision through Kite.
            </p>
          </div>

          <div className="rounded-lg border border-line bg-white p-4 shadow-panel">
            <div className="grid gap-3 md:grid-cols-5">
              {workflowSteps.map((step, index) => (
                <div key={step} className="relative rounded-lg border border-line bg-fog p-4">
                  <div className="mb-5 flex h-9 w-9 items-center justify-center rounded-md bg-white text-sm font-semibold text-signal shadow-sm">
                    {index + 1}
                  </div>
                  <p className="text-sm font-semibold leading-5 text-ink">{step}</p>
                  {index < workflowSteps.length - 1 ? (
                    <span className="absolute -right-3 top-1/2 hidden h-6 w-6 -translate-y-1/2 items-center justify-center rounded-md border border-line bg-white text-xs font-semibold text-graphite md:flex">
                      -&gt;
                    </span>
                  ) : null}
                </div>
              ))}
            </div>
            <div className="mt-4 grid gap-3 border-t border-line pt-4 text-sm text-graphite md:grid-cols-3">
              <div>
                <span className="font-semibold text-ink">Decision engine</span>
                <p className="mt-1">Rule-based anomaly thresholds for a believable demo.</p>
              </div>
              <div>
                <span className="font-semibold text-ink">Tool execution</span>
                <p className="mt-1">Mock analytics and finance workflows with cost tracking.</p>
              </div>
              <div>
                <span className="font-semibold text-ink">Kite audit</span>
                <p className="mt-1">Structured event hashes for reviewable attestations.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
