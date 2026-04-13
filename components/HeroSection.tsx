import Link from "next/link";
import Image from "next/image";

const heroImage =
  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1800&q=85";

export function HeroSection() {
  return (
    <section className="relative isolate min-h-[74vh] overflow-hidden bg-ink text-white">
      <Image
        src={heroImage}
        alt="Analytics dashboard with revenue charts"
        fill
        priority
        sizes="100vw"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(20,22,26,0.88),rgba(20,22,26,0.62),rgba(20,22,26,0.24))]" />
      <div className="relative mx-auto flex min-h-[74vh] max-w-7xl items-center px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="mb-5 inline-flex rounded-md border border-white/25 bg-white/10 px-3 py-2 text-sm font-medium text-white backdrop-blur">
            Autonomous revenue intelligence for modern businesses
          </div>
          <h1 className="max-w-3xl text-5xl font-semibold leading-tight sm:text-6xl lg:text-7xl">
            Detect leakage, execute action, attest every decision.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/80">
            RevenueGuard AI monitors transaction data, identifies revenue risk, triggers
            paid workflows and analytics APIs, then logs the decision trail to Kite.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/dashboard"
              className="rounded-lg bg-signal px-5 py-3 text-center text-sm font-semibold text-white shadow-lg shadow-black/20 transition hover:bg-[#00795b]"
            >
              Launch live demo
            </Link>
            <a
              href="#workflow"
              className="rounded-lg border border-white/30 bg-white/10 px-5 py-3 text-center text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20"
            >
              See autonomous flow
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
