import { getLiveFixtures } from "@/lib/api";

export const revalidate = 30; // refresh every 30s

export default async function LivePage() {
  let matches: any[] = [];
  try {
    matches = await getLiveFixtures();
  } catch (e) {
    console.error(e);
  }

  return (
    <div style={{ maxWidth: 1200, margin: "0 auto", padding: "32px 16px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 32 }}>
        <span style={{ width: 10, height: 10, borderRadius: "50%", background: "var(--red)", boxShadow: "0 0 8px var(--red)", display: "inline-block", animation: "pulse 1s infinite" }} />
        <h1 style={{ fontFamily: "Barlow Condensed, sans-serif", fontSize: 40, fontWeight: 800 }}>LIVE MATCHES</h1>
        <span style={{ background: "var(--red)", color: "#fff", fontSize: 12, fontWeight: 700, padding: "3px 10px", borderRadius: 20 }}>{matches.length} LIVE</span>
      </div>

      {matches.length === 0 ? (
        <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 12, padding: "60px 20px", textAlign: "center" }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>⚽</div>
          <h2 style={{ fontFamily: "Barlow Condensed, sans-serif", fontSize: 28, marginBottom: 8 }}>No live matches right now</h2>
          <p style={{ color: "var(--muted)" }}>Check back later for live action</p>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(360px, 1fr))", gap: 16 }}>
          {matches.map((f: any) => (
            <div key={f.fixture.id} style={{
              background: "var(--card)",
              border: "1px solid var(--border)",
              borderRadius: 12,
              overflow: "hidden",
            }}>
              <div style={{
                background: "linear-gradient(135deg, #1a0a0a, #2a1010)",
                padding: "8px 16px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}>
                <span style={{ fontSize: 11, color: "var(--muted)", textTransform: "uppercase", letterSpacing: 1 }}>{f.league.name}</span>
                <span style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, fontWeight: 700, color: "var(--red)" }}>
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--red)", display: "inline-block" }} />
                  {f.fixture.status.elapsed}&apos;
                </span>
              </div>
              <div style={{ padding: "20px 20px" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, flex: 1 }}>
                    <img src={f.teams.home.logo} alt="" width={48} height={48} style={{ objectFit: "contain" }} />
                    <span style={{ fontSize: 14, fontWeight: 600, textAlign: "center" }}>{f.teams.home.name}</span>
                  </div>
                  <div style={{ textAlign: "center", padding: "0 16px" }}>
                    <div style={{
                      fontFamily: "Barlow Condensed, sans-serif",
                      fontSize: 42,
                      fontWeight: 800,
                      lineHeight: 1,
                    }}>
                      {f.goals.home ?? 0} - {f.goals.away ?? 0}
                    </div>
                    <div style={{ fontSize: 11, color: "var(--muted)", textTransform: "uppercase", marginTop: 4 }}>HT: {f.score.halftime.home ?? 0} - {f.score.halftime.away ?? 0}</div>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, flex: 1 }}>
                    <img src={f.teams.away.logo} alt="" width={48} height={48} style={{ objectFit: "contain" }} />
                    <span style={{ fontSize: 14, fontWeight: 600, textAlign: "center" }}>{f.teams.away.name}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
      `}</style>
    </div>
  );
}
