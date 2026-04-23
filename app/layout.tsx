import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "FootyStats - Football Statistics & Analysis",
  description: "Live football stats, standings, fixtures, and team analysis",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ background: "var(--bg)", minHeight: "100vh" }}>
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}
