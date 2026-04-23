"use client";

import Link from "next/link";

type League = { id: number; name: string; country: string; logo: string };

export default function LeagueCard({ league }: { league: League }) {
  return (
    <Link
      href={`/league/${league.id}`}
      style={{
        background: "var(--card)",
        border: "1px solid var(--border)",
        borderRadius: 12,
        padding: "24px 20px",
        textDecoration: "none",
        display: "flex",
        alignItems: "center",
        gap: 16,
        transition: "border-color 0.2s, transform 0.2s",
      }}
      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = "var(--accent)"; }}
      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = "var(--border)"; }}
    >
      <span style={{ fontSize: 32 }}>{league.logo}</span>
      <div>
        <div style={{ fontFamily: "Barlow Condensed, sans-serif", fontSize: 18, fontWeight: 700, color: "var(--text)" }}>{league.name}</div>
        <div style={{ fontSize: 13, color: "var(--muted)" }}>{league.country}</div>
      </div>
    </Link>
  );
}