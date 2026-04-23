import Link from "next/link";
import LeagueCard from "@/components/LeagueCard";
import { LEAGUES, CURRENT_SEASON, getStandings, getFixtures } from "@/lib/api";

export const revalidate = 300;

async function getLeaguePreview(leagueId: number) {
  try {
    const [standings, fixtures] = await Promise.all([
      getStandings(leagueId, CURRENT_SEASON),
      getFixtures(leagueId, CURRENT_SEASON),
    ]);
    return { standings: standings.slice(0, 5), fixtures: fixtures.slice(0, 3) };
  } catch {
    return { standings: [], fixtures: [] };
  }
}

export default async function Home() {
  const premierLeague = await getLeaguePreview(39);

  return (
    <div style={{ maxWidth: 1200, margin: "0 auto", padding: "32px 16px" }}>
      {/* Hero */}
      <div style={{
        background: "linear-gradient(135deg, #0d1b2e 0%, #162540 100%)",
        border: "1px solid var(--border)",
        borderRadius: 16,
        padding: "48px 40px",
        marginBottom: 40,
        position: "relative",
        overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", top: -40, right: -40,
          width: 200, height: 200, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(0,230,118,0.08) 0%, transparent 70%)",
        }} />
        <h1 style={{
          fontFamily: "Barlow Condensed, sans-serif",
          fontSize: 52,
          fontWeight: 800,
          color: "var(--text)",
          lineHeight: 1,
          marginBottom: 12,
        }}>
          FOOTBALL STATS<br />
          <span style={{ color: "var(--accent)" }}>& ANALYSIS</span>
        </h1>
        <p style={{ color: "var(--muted)", fontSize: 16, maxWidth: 500, marginBottom: 28 }}>
          Live standings, fixtures, top scorers and deep team statistics across all major leagues.
        </p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          {LEAGUES.map(l => (
            <Link key={l.id} href={`/league/${l.id}`} style={{
              background: "var(--card)",
              border: "1px solid var(--border)",
              color: "var(--text)",
              padding: "8px 18px",
              borderRadius: 8,
              textDecoration: "none",
              fontSize: 13,
              fontWeight: 600,
              fontFamily: "Barlow Condensed, sans-serif",
              letterSpacing: 0.5,
              transition: "border-color 0.2s",
            }}>
              {l.logo} {l.name}
            </Link>
          ))}
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
        {/* Standings Preview */}
        <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 12, overflow: "hidden" }}>
          <div style={{ padding: "16px 20px", borderBottom: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <h2 style={{ fontFamily: "Barlow Condensed, sans-serif", fontSize: 20, fontWeight: 700 }}>🏴󠁧󠁢󠁥󠁮󠁧󠁿 Premier League</h2>
            <Link href="/league/39" style={{ color: "var(--accent)", fontSize: 13, textDecoration: "none" }}>View all →</Link>
          </div>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid var(--border)" }}>
                {["#", "Team", "P", "W", "D", "L", "Pts"].map(h => (
                  <th key={h} style={{ padding: "8px 12px", textAlign: h === "Team" ? "left" : "center", fontSize: 11, color: "var(--muted)", fontWeight: 600, textTransform: "uppercase" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {premierLeague.standings.length > 0 ? premierLeague.standings.map((team: any, i: number) => (
                <tr key={team.team.id} style={{ borderBottom: "1px solid var(--border)", transition: "background 0.15s" }}>
                  <td style={{ padding: "10px 12px", textAlign: "center", fontSize: 13, color: i < 4 ? "var(--accent)" : "var(--muted)", fontWeight: 700 }}>{team.rank}</td>
                  <td style={{ padding: "10px 12px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <img src={team.team.logo} alt="" width={20} height={20} style={{ objectFit: "contain" }} />
                      <span style={{ fontSize: 14, fontWeight: 500 }}>{team.team.name}</span>
                    </div>
                  </td>
                  <td style={{ padding: "10px 12px", textAlign: "center", fontSize: 13, color: "var(--muted)" }}>{team.all.played}</td>
                  <td style={{ padding: "10px 12px", textAlign: "center", fontSize: 13, color: "var(--muted)" }}>{team.all.win}</td>
                  <td style={{ padding: "10px 12px", textAlign: "center", fontSize: 13, color: "var(--muted)" }}>{team.all.draw}</td>
                  <td style={{ padding: "10px 12px", textAlign: "center", fontSize: 13, color: "var(--muted)" }}>{team.all.lose}</td>
                  <td style={{ padding: "10px 12px", textAlign: "center", fontSize: 14, fontWeight: 700, color: "var(--text)" }}>{team.points}</td>
                </tr>
              )) : (
                <tr><td colSpan={7} style={{ padding: 24, textAlign: "center", color: "var(--muted)" }}>Loading standings...</td></tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Upcoming Fixtures */}
        <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 12, overflow: "hidden" }}>
          <div style={{ padding: "16px 20px", borderBottom: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <h2 style={{ fontFamily: "Barlow Condensed, sans-serif", fontSize: 20, fontWeight: 700 }}>📅 Upcoming Fixtures</h2>
            <Link href="/league/39" style={{ color: "var(--accent)", fontSize: 13, textDecoration: "none" }}>View all →</Link>
          </div>
          <div style={{ padding: 16, display: "flex", flexDirection: "column", gap: 12 }}>
            {premierLeague.fixtures.length > 0 ? premierLeague.fixtures.map((f: any) => (
              <div key={f.fixture.id} style={{
                background: "var(--bg2)",
                border: "1px solid var(--border)",
                borderRadius: 10,
                padding: "14px 16px",
              }}>
                <div style={{ fontSize: 11, color: "var(--muted)", marginBottom: 10, textTransform: "uppercase", letterSpacing: 0.5 }}>
                  {new Date(f.fixture.date).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" })} · {new Date(f.fixture.date).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, flex: 1 }}>
                    <img src={f.teams.home.logo} alt="" width={24} height={24} style={{ objectFit: "contain" }} />
                    <span style={{ fontSize: 14, fontWeight: 600 }}>{f.teams.home.name}</span>
                  </div>
                  <span style={{ fontSize: 13, fontWeight: 700, color: "var(--muted)", padding: "4px 12px", background: "var(--card)", borderRadius: 6 }}>VS</span>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, flex: 1, justifyContent: "flex-end" }}>
                    <span style={{ fontSize: 14, fontWeight: 600 }}>{f.teams.away.name}</span>
                    <img src={f.teams.away.logo} alt="" width={24} height={24} style={{ objectFit: "contain" }} />
                  </div>
                </div>
              </div>
            )) : (
              <div style={{ padding: 24, textAlign: "center", color: "var(--muted)" }}>No upcoming fixtures</div>
            )}
          </div>
        </div>
      </div>

      {/* League Cards */}
      <div style={{ marginTop: 40 }}>
        <h2 style={{ fontFamily: "Barlow Condensed, sans-serif", fontSize: 28, fontWeight: 700, marginBottom: 20 }}>ALL LEAGUES</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
          {LEAGUES.map(league => (
            <LeagueCard key={league.id} league={league} />
          ))}
        </div>
      </div>
    </div>
  );
}
