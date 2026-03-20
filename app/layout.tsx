import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Project Asterion — VaR Exam Simulator",
  description: "Supervisory examination simulation: VaR review at NorthBridge Global Bank",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <body className="h-full overflow-hidden">{children}</body>
    </html>
  );
}
