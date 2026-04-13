import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { HowItWorks } from "@/components/HowItWorks";
import { Navbar } from "@/components/Navbar";
import { WorkflowVisual } from "@/components/WorkflowVisual";
import Image from "next/image";

const valueCards = [
  {
    title: "Detect revenue leakage before it compounds",
    body: "Surface revenue drops, cancellation spikes, payment delays and discount drift while teams can still intervene."
  },
  {
    title: "Turn insight into execution",
    body: "The agent triggers analytics, report generation and finance alerts instead of handing operators another static dashboard."
  },
  {
    title: "Make autonomy auditable",
    body: "Kite logging gives each detection and action a structured decision trail for finance, security and governance review."
  }
];

export default function Home() {
  return (
    <main>
      <Navbar active="home" />
      <HeroSection />

      <section className="bg-fog px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_0.82fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase text-signal">Revenue operations</p>
            <h2 className="mt-3 text-3xl font-semibold text-ink sm:text-4xl">
              A revenue intelligence agent built for the moments dashboards miss.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-7 text-graphite">
              Finance and growth teams need faster answers than weekly reporting cycles.
              RevenueGuard AI watches transaction streams, detects material risk and
              initiates the next best workflow with a verifiable audit trail.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {valueCards.map((card) => (
                <article key={card.title} className="rounded-lg border border-line bg-white p-5">
                  <h3 className="text-base font-semibold text-ink">{card.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-graphite">{card.body}</p>
                </article>
              ))}
            </div>
          </div>
          <div className="overflow-hidden rounded-lg border border-line bg-white shadow-panel">
            <Image
              src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85"
              alt="Business intelligence workspace"
              width={1200}
              height={800}
              className="h-80 w-full object-cover"
            />
            <div className="grid grid-cols-3 gap-px bg-line text-center">
              {[
                ["25%", "revenue drop found"],
                ["4", "actions executed"],
                ["12", "Kite logs written"]
              ].map(([value, label]) => (
                <div key={label} className="bg-white p-4">
                  <p className="text-2xl font-semibold text-ink">{value}</p>
                  <p className="mt-1 text-xs text-graphite">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <HowItWorks />
      <WorkflowVisual />
      <Footer />
    </main>
  );
}
