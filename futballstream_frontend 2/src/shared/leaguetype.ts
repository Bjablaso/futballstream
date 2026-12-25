


export type LeagueType =
    | 'Premier League'
    | 'La Liga'
    | 'Bundesliga'
    | 'Serie A'
    | 'Ligue 1';
// Add champions League



/** API-Football league IDs, matching the backend's enum (SCH-02). */
export const LEAGUE_IDS: Record<LeagueType, number> = {
    'Premier League': 39,
    'La Liga': 140,
    'Bundesliga': 78,
    'Serie A': 135,
    'Ligue 1': 61,
};
