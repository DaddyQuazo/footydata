import { getStandings, getFixtures, getTopScorers, LEAGUES, CURRENT_SEASON } from "@/lib/api";
import Link from "next/link";

export const revalidate = 300;

export default async function LeaguePage({ params }: { params: { id: string } }) {
  const leagueId = parseInt(params.id);
  const league = LEAGUES.find(l => l.id === leagueId) ?? { name: "League", logo: "⚽", country: "" };

  let standings: any[] = [];
  let fixtures: any[] = [];
  let topScorers: any[] = [];

  try {
    [standings, fixtures, topScorers] = await Promise.all([
      getStandings(leagueId, CURRENT_SEASON),
      getFixtures(leagueId, CURRENT_SEASON),
      getTopScorers(leagueId, CURRENT_SEASON),
    ]);
  } catch (e) {
    console.error(e);
  }

  return (
    <div style={{ maxWidth: 1200, margin: "0 auto", padding: "32px 16px" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 32 }}>
        <span style={{ fontSize: 48 }}>{league.logo}</span>
        <div>
          <h1 style={{ fontFamily: "Barlow Condensed, sans-serif", fontSize: 40, fontWeight: 800 }}>{league.name}</h1>
          <p style={{ color: "var(--muted)", fontSize: 14 }}>{league.country} · {CURRENT_SEASON}/{CURRENT_SEASON + 1} Season</p>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 24 }}>
        {/* LEFT: Standings + Fixtures */}
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          {/* Standings */}
          <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 12, overflow: "hidden" }}>
            <div style={{ padding: "16px 20px", borderBottom: "1px solid var(--border)" }}>
              <h2 style={{ fontFamily: "Barlow Condensed, sans-serif", fontSize: 22, fontWeight: 700 }}>STANDINGS</h2>
            </div>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ borderBottom: "1px solid var(--border)" }}>
                  {["#", "Team", "P", "W", "D", "L", "GF", "GA", "GD", "Pts", "Form"].map(h => (
                    <th key={h} style={{ padding: "10px 10px", textAlign: h === "Team" ? "left" : "center", fontSize: 11, color: "var(--muted)", fontWeight: 600, textTransform: "uppercase", whiteSpace: "nowrap" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {standings.map((team: any, i: number) => {
                  const isTop4 = i < 4;
                  const isRelegation = i >= standings.length - 3;
                  return (
                    <tr key={team.team.id} style={{ borderBottom: "1px solid var(--border)", borderLeft: `3px solid ${isTop4 ? "var(--accent)" : isRelegation ? "var(--red)" : "transparent"}` }}>
                      <td style={{ padding: "10px 10px", textAlign: "center", fontSize: 13, fontWeight: 700, color: isTop4 ? "var(--accent)" : isRelegation ? "var(--red)" : "var(--muted)" }}>{team.rank}</td>
                      <td style={{ padding: "10px 10px" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          <img src={team.team.logo} alt="" width={22} height={22} style={{ objectFit: "contain" }} />
                          <span style={{ fontSize: 14, fontWeight: 500 }}>{team.team.name}</span>
                        </div>
                      </td>
                      <td style={{ padding: "10px 10px", textAlign: "center", fontSize: 13, color: "var(--muted)" }}>{team.all.played}</td>
                      <td style={{ padding: "10px 10px", textAlign: "center", fontSize: 13, color: "var(--muted)" }}>{team.all.win}</td>
                      <td style={{ padding: "10px 10px", textAlign: "center", fontSize: 13, color: "var(--muted)" }}>{team.all.draw}</td>
                      <td style={{ padding: "10px 10px", textAlign: "center", fontSize: 13, color: "var(--muted)" }}>{team.all.lose}</td>
                      <td style={{ padding: "10px 10px", textAlign: "center", fontSize: 13, color: "var(--muted)" }}>{team.all.goals.for}</td>
                      <td style={{ padding: "10px 10px", textAlign: "center", fontSize: 13, color: "var(--muted)" }}>{team.all.goals.against}</td>
                      <td style={{ padding: "10px 10px", textAlign: "center", fontSize: 13, color: parseInt(team.goalsDiff) > 0 ? "var(--accent)" : parseInt(team.goalsDiff) < 0 ? "var(--red)" : "var(--muted)" }}>{parseInt(team.goalsDiff) > 0 ? "+" : ""}{team.goalsDiff}</td>
                      <td style={{ padding: "10px 10px", textAlign: "center", fontSize: 14, fontWeight: 700, color: "var(--text)" }}>{team.points}</td>
                      <td style={{ padding: "10px 10px", textAlign: "center" }}>
                        <div style={{ display: "flex", gap: 2, justifyContent: "center" }}>
                          {(team.form ?? "").split("").slice(-5).map((r: string, ri: number) => (
                            <span key={ri} style={{
                              width: 16, height: 16, borderRadius: 3,
                              background: r === "W" ? "var(--accent)" : r === "L" ? "var(--red)" : "var(--yellow)",
                              fontSize: 9, fontWeight: 700, color: "#000",
                              display: "flex", alignItems: "center", justifyContent: "center"
                            }}>{r}</span>
                          ))}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <div style={{ padding: "12px 16px", borderTop: "1px solid var(--border)", display: "flex", gap: 20, fontSize: 12, color: "var(--muted)" }}>
              <span><span style={{ color: "var(--accent)" }}>■</span> Champions League</span>
              <span><span style={{ color: "var(--red)" }}>■</span> Relegation</span>
            </div>
          </div>

          {/* Fixtures */}
          <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 12, overflow: "hidden" }}>
            <div style={{ padding: "16px 20px", borderBottom: "1px solid var(--border)" }}>
              <h2 style={{ fontFamily: "Barlow Condensed, sans-serif", fontSize: 22, fontWeight: 700 }}>UPCOMING FIXTURES</h2>
            </div>
            <div style={{ padding: 16, display: "flex", flexDirection: "column", gap: 10 }}>
              {fixtures.slice(0, 8).map((f: any) => (
                <div key={f.fixture.id} style={{ background: "var(--bg2)", border: "1px solid var(--border)", borderRadius: 10, padding: "12px 16px" }}>
                  <div style={{ fontSize: 11, color: "var(--muted)", marginBottom: 8, textTransform: "uppercase", letterSpacing: 0.5 }}>
                    {new Date(f.fixture.date).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" })} · {new Date(f.fixture.date).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })} · {f.fixture.venue?.name ?? ""}
                  </div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, flex: 1 }}>
                      <img src={f.teams.home.logo} alt="" width={26} height={26} style={{ objectFit: "contain" }} />
                      <span style={{ fontSize: 15, fontWeight: 600 }}>{f.teams.home.name}</span>
                    </div>
                    <span style={{ fontSize: 13, fontWeight: 700, color: "var(--muted)", padding: "4px 14px", background: "var(--card)", borderRadius: 6, margin: "0 8px" }}>VS</span>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, flex: 1, justifyContent: "flex-end" }}>
                      <span style={{ fontSize: 15, fontWeight: 600 }}>{f.teams.away.name}</span>
                      <img src={f.teams.away.logo} alt="" width={26} height={26} style={{ objectFit: "contain" }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT: Top Scorers */}
        <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 12, overflow: "hidden", alignSelf: "start" }}>
          <div style={{ padding: "16px 20px", borderBottom: "1px solid var(--border)" }}>
            <h2 style={{ fontFamily: "Barlow Condensed, sans-serif", fontSize: 22, fontWeight: 700 }}>TOP SCORERS</h2>
          </div>
          <div style={{ padding: "8px 0" }}>
            {topScorers.slice(0, 15).map((entry: any, i: number) => (
              <div key={entry.player.id} style={{
                display: "flex", alignItems: "center", gap: 12,
                padding: "10px 16px",
                borderBottom: "1px solid var(--border)",
              }}>
                <span style={{ fontSize: 13, fontWeight: 700, color: "var(--muted)", width: 20, textAlign: "center" }}>{i + 1}</span>
                <img src={entry.player.photo} alt="" width={32} height={32} style={{ borderRadius: "50%", objectFit: "cover" }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 600 }}>{entry.player.name}</div>
                  <div style={{ fontSize: 12, color: "var(--muted)" }}>
                    <img src={entry.statistics[0]?.team?.logo} alt="" width={14} height={14} style={{ objectFit: "contain", verticalAlign: "middle", marginRight: 4 }} />
                    {entry.statistics[0]?.team?.name}
                  </div>
                </div>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontSize: 20, fontWeight: 800, fontFamily: "Barlow Condensed, sans-serif", color: "var(--accent)" }}>{entry.statistics[0]?.goals?.total ?? 0}</div>
                  <div style={{ fontSize: 10, color: "var(--muted)", textTransform: "uppercase" }}>Goals</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
