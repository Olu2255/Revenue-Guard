import { DashboardShell } from "@/components/DashboardShell";
import { Navbar } from "@/components/Navbar";

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-fog">
      <Navbar active="dashboard" />
      <DashboardShell />
    </main>
  );
}
