import type { KiteLog } from "@/types/revenue";

const formatTime = (timestamp: string) =>
  new Intl.DateTimeFormat("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false
  }).format(new Date(timestamp));

export function KiteAuditTimeline({ logs }: { logs: KiteLog[] }) {
  return (
    <section className="rounded-lg border border-line bg-white p-5 shadow-sm">
      <div>
        <p className="text-sm font-semibold uppercase text-signal">Kite audit log</p>
        <h2 className="mt-2 text-2xl font-semibold text-ink">Verifiable decision trail</h2>
        <p className="mt-2 text-sm text-graphite">
          Mock attestations show how each detection, action and paid workflow is recorded.
        </p>
      </div>

      <div className="mt-6 space-y-4">
        {logs.slice(0, 9).map((log) => (
          <article key={log.id} className="relative border-l-2 border-line pl-5">
            <span className="absolute -left-[7px] top-1 h-3 w-3 rounded-md bg-signal" />
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-fog px-2 py-1 text-xs font-semibold uppercase text-ink">
                {log.eventType}
              </span>
              <span className="text-xs font-medium text-graphite">{formatTime(log.timestamp)}</span>
              <span className="rounded-md bg-mint px-2 py-1 text-xs font-semibold text-signal">
                {log.status}
              </span>
            </div>
            <p className="mt-2 text-sm leading-6 text-graphite">{log.summary}</p>
            <p className="mt-2 break-all font-mono text-xs text-graphite">{log.attestationHash}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
