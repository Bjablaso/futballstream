import type {
    FutballStore,
    League,
    Match,
    Team,
    MatchStatus,
    GameResult
} from "./types.ts";

import { data } from "./data.ts";


/* ============================================================
   MOCK TEAM DATA
   ============================================================ */

function createTeam(
    id: number,
    code: string,
    name: string,
    color: string,
    gamePlayed: number,
    goalDifference: number,
    pointAccumulated: number,
    lastFiveGames: GameResult[]
): Team {

    return {
        teamInfo: {
            id,
            code,
            name,
            logoUrl: null,
            color
        },

        gamePlayed,
        goalDifference,
        pointAccumulated,
        lastFiveGames
    };
}


/* ============================================================
   MOCK MATCH DATA
   ============================================================ */

function createMatch(
    fixtureId: string,
    home: Team,
    away: Team,
    homeScore: number,
    awayScore: number,
    minutes: string,
    status: MatchStatus
): Match {

    return {
        fixtureId,
        kickoffUtc: new Date().toISOString(),
        status,
        elapsed: Number(minutes),
        minutes,

        home,
        away,

        score: {
            home: homeScore,
            away: awayScore
        },

        homeLineup: null,
        awayLineup: null,

        events: []
    };
}


/* ============================================================
   PREMIER LEAGUE
   ============================================================ */

const arsenal = createTeam(
    1, "ARS", "Arsenal", "#D7263D",
    17, 24, 40, ["W", "W", "D", "W", "W"]
);

const chelsea = createTeam(
    2, "CHE", "Chelsea", "#034694",
    17, 15, 32, ["W", "D", "W", "L", "W"]
);

const liverpool = createTeam(
    3, "LIV", "Liverpool", "#C8102E",
    17, 21, 38, ["W", "W", "W", "D", "L"]
);

const manCity = createTeam(
    4, "MCI", "Manchester City", "#6CABDD",
    17, 19, 35, ["D", "W", "W", "W", "L"]
);

const manUnited = createTeam(
    5, "MUN", "Manchester United", "#DA291C",
    17, 8, 29, ["L", "W", "D", "W", "W"]
);

const tottenham = createTeam(
    6, "TOT", "Tottenham Hotspur", "#FFFFFF",
    17, 6, 26, ["W", "L", "W", "D", "L"]
);

const newcastle = createTeam(
    7, "NEW", "Newcastle United", "#CCCCCC",
    17, 10, 30, ["W", "W", "L", "D", "W"]
);

const astonVilla = createTeam(
    8, "AVL", "Aston Villa", "#670E36",
    17, 12, 31, ["D", "W", "W", "W", "L"]
);

const brighton = createTeam(
    9, "BHA", "Brighton", "#0057B8",
    17, 4, 24, ["W", "L", "D", "D", "W"]
);

const everton = createTeam(
    10, "EVE", "Everton", "#003399",
    17, -3, 20, ["L", "D", "W", "L", "W"]
);

const westHam = createTeam(
    11, "WHU", "West Ham", "#7A263A",
    17, -6, 18, ["L", "W", "L", "D", "L"]
);

const fulham = createTeam(
    12, "FUL", "Fulham", "#FFFFFF",
    17, 2, 23, ["W", "D", "L", "W", "D"]
);


const premierLeagueMatches: Match[] = [

    createMatch("1001", arsenal, chelsea, 1, 0, "63", "2H"),

    createMatch("1002", liverpool, manCity, 1, 1, "38", "1H"),

    createMatch("1003", manUnited, tottenham, 2, 0, "75", "2H"),

    createMatch("1004", newcastle, astonVilla, 0, 1, "24", "1H"),

    createMatch("1005", brighton, everton, 3, 2, "90", "FT"),

    createMatch("1006", westHam, fulham, 0, 0, "08", "1H")
];


/* ============================================================
   LA LIGA
   ============================================================ */

const realMadrid = createTeam(
    13, "RMA", "Real Madrid", "#FFFFFF",
    17, 28, 42, ["W", "W", "W", "D", "W"]
);

const barcelona = createTeam(
    14, "BAR", "Barcelona", "#A50044",
    17, 25, 40, ["W", "D", "W", "W", "W"]
);

const sevilla = createTeam(
    15, "SEV", "Sevilla", "#D50032",
    17, 3, 22, ["L", "W", "D", "L", "W"]
);

const atleticoMadrid = createTeam(
    16, "ATM", "Atletico Madrid", "#CB3524",
    17, 18, 36, ["W", "W", "D", "L", "W"]
);

const valencia = createTeam(
    17, "VAL", "Valencia", "#FF8200",
    17, -2, 19, ["L", "L", "W", "D", "W"]
);

const villarreal = createTeam(
    18, "VIL", "Villarreal", "#FFE667",
    17, 11, 30, ["W", "D", "W", "L", "W"]
);


const laLigaMatches: Match[] = [

    createMatch("2001", realMadrid, sevilla, 1, 1, "71", "2H"),

    createMatch("2002", barcelona, valencia, 3, 0, "54", "2H"),

    createMatch("2003", atleticoMadrid, villarreal, 2, 1, "90", "FT")
];


/* ============================================================
   BUNDESLIGA
   ============================================================ */

const bayernMunich = createTeam(
    19, "BAY", "Bayern Munich", "#DC052D",
    15, 32, 39, ["W", "W", "W", "W", "W"]
);

const dortmund = createTeam(
    20, "BVB", "Borussia Dortmund", "#FDE100",
    15, 17, 31, ["W", "D", "W", "L", "W"]
);

const leverkusen = createTeam(
    21, "B04", "Bayer Leverkusen", "#E32221",
    15, 20, 34, ["W", "W", "D", "W", "W"]
);

const leipzig = createTeam(
    22, "RBL", "RB Leipzig", "#DD0741",
    15, 14, 28, ["D", "W", "L", "W", "W"]
);


const bundesligaMatches: Match[] = [

    createMatch("3001", bayernMunich, dortmund, 2, 1, "54", "2H"),

    createMatch("3002", leverkusen, leipzig, 0, 0, "17", "1H")
];


/* ============================================================
   SERIE A
   ============================================================ */

const interMilan = createTeam(
    23, "INT", "Inter Milan", "#0068A8",
    17, 23, 39, ["W", "W", "W", "D", "W"]
);

const acMilan = createTeam(
    24, "MIL", "AC Milan", "#FB090B",
    17, 16, 34, ["W", "L", "W", "W", "D"]
);

const juventus = createTeam(
    25, "JUV", "Juventus", "#FFFFFF",
    17, 18, 36, ["W", "D", "W", "W", "W"]
);

const napoli = createTeam(
    26, "NAP", "Napoli", "#12A0D7",
    17, 21, 38, ["W", "W", "L", "W", "W"]
);

const roma = createTeam(
    27, "ROM", "AS Roma", "#8E1F2F",
    17, 10, 29, ["D", "W", "L", "W", "D"]
);

const lazio = createTeam(
    28, "LAZ", "Lazio", "#87D8F7",
    17, 7, 27, ["W", "L", "D", "W", "L"]
);

const atalanta = createTeam(
    29, "ATA", "Atalanta", "#1E71B8",
    17, 14, 32, ["W", "W", "D", "L", "W"]
);

const fiorentina = createTeam(
    30, "FIO", "Fiorentina", "#482E92",
    17, 5, 24, ["L", "W", "D", "W", "D"]
);


const serieAMatches: Match[] = [

    createMatch("4001", interMilan, acMilan, 2, 2, "82", "2H"),

    createMatch("4002", juventus, napoli, 1, 0, "33", "1H"),

    createMatch("4003", roma, lazio, 0, 1, "67", "2H"),

    createMatch("4004", atalanta, fiorentina, 3, 1, "90", "FT")
];


/* ============================================================
   LIGUE 1
   ============================================================ */

const psg = createTeam(
    31, "PSG", "Paris Saint-Germain", "#004170",
    16, 30, 42, ["W", "W", "W", "W", "D"]
);

const marseille = createTeam(
    32, "MAR", "Marseille", "#2FAEE0",
    16, 15, 33, ["W", "D", "W", "L", "W"]
);


const ligueOneMatches: Match[] = [

    createMatch("5001", psg, marseille, 2, 0, "46", "2H")
];


/* ============================================================
   CHAMPIONS LEAGUE
   ============================================================ */

const championsLeagueMatches: Match[] = [

    createMatch("6001", realMadrid, manCity, 2, 2, "66", "2H"),

    createMatch("6002", bayernMunich, psg, 0, 0, "20", "1H"),

    createMatch("6003", arsenal, interMilan, 1, 0, "35", "1H"),

    createMatch("6004", barcelona, dortmund, 3, 1, "79", "2H"),

    createMatch("6005", liverpool, juventus, 2, 1, "90", "FT")
];


/* ============================================================
   ASSOCIATE MATCHES WITH LEAGUES
   ============================================================ */

const leagueMatches: Record<string, Match[]> = {

    "010": premierLeagueMatches,
    "020": laLigaMatches,
    "030": bundesligaMatches,
    "040": serieAMatches,
    "050": ligueOneMatches,
    "000": championsLeagueMatches
};


/* ============================================================
   BUILD INITIAL LEAGUE DATA
   ============================================================ */

const leagues: League[] = data.map(league => {

    const todayMatches = leagueMatches[league.internalId] ?? [];

    // Generate sample standings from participating teams.
    const leagueTable = todayMatches
        .flatMap(match => [match.home, match.away])
        .sort((a, b) =>
            b.pointAccumulated - a.pointAccumulated ||
            b.goalDifference - a.goalDifference
        );

    return {
        id: Number(league.id),
        internalId: league.internalId,
        name: league.name,
        code: league.code,
        country: league.country,
        type: league.type,
        color: league.color,

        todayMatches,
        leagueTable
    };
});


/* ============================================================
   INITIAL APPLICATION STATE
   ============================================================ */

export const initialState: FutballStore = {

    leagues,

    selectedLeagueId: null,
    selectedMatchId: null,

    alert: null,

    // delayed: false,

    loading: false,
    error: null
};




//import type { FutballStore } from "../shared/types";

// // @ts-ignore
// /**
//  * Defines the initial application state before
//  * receiving football information from the backend.
//  */
//
// export const initialState: FutballStore = {
//
//     leagues: [],
//
//     selectedLeagueId: null,
//     selectedMatchId: null,
//
//     alert: null,
//
//     // delayed: false,
//     loading: false,
//     error: null
// };
