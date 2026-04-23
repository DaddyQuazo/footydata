"use client";
"use client";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav style={{
      background: "var(--card)",
      borderBottom: "1px solid var(--border)",
      position: "sticky", top: 0, zIndex: 100,
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 16px", display: "flex", alignItems: "center", height: 56, gap: 32 }}>
        {/* Logo */}
        <Link href="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 22, fontFamily: "Barlow Condensed, sans-serif", fontWeight: 800, color: "var(--accent)", letterSpacing: 1 }}>
            ⚽ FOOTYDATA
          </span>
        </Link>

        {/* Desktop Nav */}
        <div style={{ display: "flex", gap: 4, flex: 1 }} className="desktop-nav">
          {[
            { href: "/", label: "Home" },
            { href: "/league/39", label: "Premier League" },
            { href: "/league/140", label: "La Liga" },
            { href: "/league/135", label: "Serie A" },
            { href: "/league/78", label: "Bundesliga" },
            { href: "/live", label: "🔴 Live" },
          ].map(({ href, label }) => (
            <Link key={href} href={href} style={{
              color: "var(--muted)",
              textDecoration: "none",
              padding: "6px 12px",
              borderRadius: 6,
              fontSize: 14,
              fontWeight: 500,
              transition: "color 0.2s, background 0.2s",
            }}
            onMouseEnter={e => { (e.target as HTMLElement).style.color = "var(--text)"; (e.target as HTMLElement).style.background = "var(--border)"; }}
            onMouseLeave={e => { (e.target as HTMLElement).style.color = "var(--muted)"; (e.target as HTMLElement).style.background = "transparent"; }}
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
