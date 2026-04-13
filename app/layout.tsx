import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RevenueGuard AI",
  description:
    "Autonomous revenue intelligence that detects anomalies, acts on risk, and logs decisions to Kite."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
