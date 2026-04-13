const steps = [
  {
    step: "01",
    title: "Monitor transactions",
    body: "Revenue, cancellations, discounts and payment status are scanned from connected business systems."
  },
  {
    step: "02",
    title: "Detect anomalies",
    body: "Guardrails flag sudden revenue drops, cancellation spikes, excess discounts and settlement delays."
  },
  {
    step: "03",
    title: "Execute action",
    body: "The agent chooses a response, calls an analytics API, creates a report or alerts finance."
  },
  {
    step: "04",
    title: "Log to Kite",
    body: "Every detection and action receives a verifiable attestation for audit and accountability."
  }
];

export function HowItWorks() {
  return (
    <section className="bg-white px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase text-signal">How it works</p>
          <h2 className="mt-3 text-3xl font-semibold text-ink sm:text-4xl">
            The agent moves from signal to action without losing the audit trail.
          </h2>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-4">
          {steps.map((item) => (
            <article
              key={item.step}
              className="rounded-lg border border-line bg-fog p-6 shadow-sm"
            >
              <div className="mb-6 inline-flex rounded-md bg-ink px-3 py-1 text-xs font-semibold text-white">
                {item.step}
              </div>
              <h3 className="text-lg font-semibold text-ink">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-graphite">{item.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
