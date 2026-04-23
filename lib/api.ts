const API_KEY = process.env.FOOTBALL_API_KEY!;
const BASE_URL = "https://v3.football.api-sports.io";

async function apiFetch(endpoint: string) {
  const res = await fetch(`${BASE_URL}${endpoint}`, {
    headers: {
      "x-apisports-key": API_KEY,
    },
    next: { revalidate: 300 }, // cache 5 mins
  });
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json();
}

export async function getStandings(leagueId: number, season: number) {
  const data = await apiFetch(`/standings?league=${leagueId}&season=${season}`);
  return data.response?.[0]?.league?.standings?.[0] ?? [];
}

export async function getFixtures(leagueId: number, season: number) {
  const data = await apiFetch(`/fixtures?league=${leagueId}&season=${season}&next=10`);
  return data.response ?? [];
}

export async function getLiveFixtures() {
  const data = await apiFetch(`/fixtures?live=all`);
  return data.response ?? [];
}

export async function getTopScorers(leagueId: number, season: number) {
  const data = await apiFetch(`/players/topscorers?league=${leagueId}&season=${season}`);
  return data.response ?? [];
}

export async function getTeamStats(teamId: number, leagueId: number, season: number) {
  const data = await apiFetch(`/teams/statistics?team=${teamId}&league=${leagueId}&season=${season}`);
  return data.response ?? {};
}

// Popular leagues
export const LEAGUES = [
  { id: 39, name: "Premier League", country: "England", logo: "🏴󠁧󠁢󠁥󠁮󠁧󠁿" },
  { id: 140, name: "La Liga", country: "Spain", logo: "🇪🇸" },
  { id: 135, name: "Serie A", country: "Italy", logo: "🇮🇹" },
  { id: 78, name: "Bundesliga", country: "Germany", logo: "🇩🇪" },
  { id: 61, name: "Ligue 1", country: "France", logo: "🇫🇷" },
  { id: 2, name: "Champions League", country: "Europe", logo: "⭐" },
];

export const CURRENT_SEASON = 2024;
