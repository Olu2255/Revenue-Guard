import Link from "next/link";

interface NavbarProps {
  active?: "home" | "dashboard";
}

export function Navbar({ active = "home" }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-black/10 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-ink text-sm font-bold text-white">
            RG
          </span>
          <span>
            <span className="block text-sm font-semibold text-ink">RevenueGuard AI</span>
            <span className="block text-xs text-graphite">Autonomous revenue agent</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 text-sm font-medium text-graphite md:flex">
          <Link className={active === "home" ? "text-ink" : "hover:text-ink"} href="/">
            Overview
          </Link>
          <Link
            className={active === "dashboard" ? "text-ink" : "hover:text-ink"}
            href="/dashboard"
          >
            Dashboard
          </Link>
          <a className="hover:text-ink" href="/#workflow">
            Agent Flow
          </a>
        </nav>

        <Link
          href="/dashboard"
          className="rounded-lg bg-signal px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#00795b]"
        >
          Open Dashboard
        </Link>
      </div>
    </header>
  );
}
