import type { FutballStore,
    League, Match, Team,
    MatchStatus,
    GameResult, Lineup } from "./types.ts";
import { data } from "./data.ts";


/* ============================================================
   MOCK TEAM DATA
   ============================================================ */

function createTeam(
    id: number, code: string, name: string, color: string,
    gamePlayed: number, goalDifference: number, pointAccumulated: number,
    lastFiveGames: GameResult[], teamFormation: string = "4-4-2"
): Team {
    return {
        teamInfo: { id, code, name, logoUrl: null, color },
        gamePlayed, goalDifference, pointAccumulated, lastFiveGames,
        tablePosition: 0,
        teamFormation
    };
}

function createMatch(
    fixtureId: string, home: Team, away: Team,
    homeScore: number, awayScore: number, minutes: string, status: MatchStatus,
    homeLineup: Lineup | null = null, awayLineup: Lineup | null = null
): Match {
    return {
        fixtureId, kickoffUtc: new Date().toISOString(),
        status, elapsed: Number(minutes), minutes, home, away,
        score: { home: homeScore, away: awayScore },
        homeLineup, awayLineup, events: []
    };
}

// Teams appearing in today's fixtures.
const arsenal = createTeam(1, "ARS", "Arsenal", "#D7263D", 17, 24, 40, ["W","W","D","W","W"], "4-3-3");
const chelsea = createTeam(2, "CHE", "Chelsea", "#034694", 17, 15, 32, ["W","D","W","L","W"], "4-2-3-1");
const liverpool = createTeam(3, "LIV", "Liverpool", "#C8102E", 17, 21, 38, ["W","W","W","D","L"], "5-4-1");
const manCity = createTeam(4, "MCI", "Manchester City", "#6CABDD", 17, 19, 35, ["D","W","W","W","L"], "4-4-2");
const manUnited = createTeam(5, "MUN", "Manchester United", "#DA291C", 17, 8, 29, ["L","W","D","W","W"],  "3-4-2-1");
const tottenham = createTeam(6, "TOT", "Tottenham Hotspur", "#FFFFFF", 17, 6, 26, ["W","L","W","D","L"], "3-5-2");
const newcastle = createTeam(7, "NEW", "Newcastle United", "#CCCCCC", 17, 10, 30, ["W","W","L","D","W"], "4-1-2-1-2");
const astonVilla = createTeam(8, "AVL", "Aston Villa", "#670E36", 17, 12, 31, ["D","W","W","W","L"]);
const brighton = createTeam(9, "BHA", "Brighton", "#0057B8", 17, 4, 24, ["W","L","D","D","W"]);
const everton = createTeam(10, "EVE", "Everton", "#003399", 17, -3, 20, ["L","D","W","L","W"]);
const westHam = createTeam(11, "WHU", "West Ham", "#7A263A", 17, -6, 18, ["L","W","L","D","L"]);
const fulham = createTeam(12, "FUL", "Fulham", "#FFFFFF", 17, 2, 23, ["W","D","L","W","D"]);
const realMadrid = createTeam(13, "RMA", "Real Madrid", "#FFFFFF", 17, 28, 42, ["W","W","W","D","W"]);
const barcelona = createTeam(14, "BAR", "Barcelona", "#A50044", 17, 25, 40, ["W","D","W","W","W"]);
const sevilla = createTeam(15, "SEV", "Sevilla", "#D50032", 17, 3, 22, ["L","W","D","L","W"]);
const atleticoMadrid = createTeam(16, "ATM", "Atletico Madrid", "#CB3524", 17, 18, 36, ["W","W","D","L","W"]);
const valencia = createTeam(17, "VAL", "Valencia", "#FF8200", 17, -2, 19, ["L","L","D","W","W"]);
const villarreal = createTeam(18, "VIL", "Villarreal", "#FFE667", 17, 11, 30, ["W","D","W","L","W"]);
const bayernMunich = createTeam(19, "BAY", "Bayern Munich", "#DC052D", 15, 32, 39, ["W","W","W","W","W"]);
const dortmund = createTeam(20, "BVB", "Borussia Dortmund", "#FDE100", 15, 17, 31, ["W","D","W","L","W"]);
const leverkusen = createTeam(21, "B04", "Bayer Leverkusen", "#E32221", 15, 20, 34, ["W","W","D","W","W"]);
const leipzig = createTeam(22, "RBL", "RB Leipzig", "#DD0741", 15, 14, 28, ["D","W","L","W","W"]);
const interMilan = createTeam(23, "INT", "Inter Milan", "#0068A8", 17, 23, 39, ["W","W","W","D","W"]);
const acMilan = createTeam(24, "MIL", "AC Milan", "#FB090B", 17, 16, 34, ["W","L","W","W","D"]);
const juventus = createTeam(25, "JUV", "Juventus", "#FFFFFF", 17, 18, 36, ["W","D","W","W","W"]);
const napoli = createTeam(26, "NAP", "Napoli", "#12A0D7", 17, 21, 38, ["W","W","L","W","W"]);
const roma = createTeam(27, "ROM", "AS Roma", "#8E1F2F", 17, 10, 29, ["D","W","L","W","D"]);
const lazio = createTeam(28, "LAZ", "Lazio", "#87D8F7", 17, 7, 27, ["W","L","D","W","L"]);
const atalanta = createTeam(29, "ATA", "Atalanta", "#1E71B8", 17, 14, 32, ["W","W","D","L","W"]);
const fiorentina = createTeam(30, "FIO", "Fiorentina", "#482E92", 17, 5, 24, ["L","W","D","W","D"]);
const psg = createTeam(31, "PSG", "Paris Saint-Germain", "#004170", 16, 30, 42, ["W","W","W","W","D"]);
const marseille = createTeam(32, "MAR", "Marseille", "#2FAEE0", 16, 15, 33, ["W","D","W","L","W"]);

// Premier League
// Mock starting XIs for fixture 1001. Row 1 is the goalkeeper.
const arsenalLineup: Lineup = {
    teamId: arsenal.teamInfo.id!,
    formation: arsenal.teamFormation,
    startXI: [
        { number: 22, name: "Raya", position: "G", grid: "1:1" },
        { number: 12, name: "Timber", position: "D", grid: "2:1" },
        { number: 6, name: "Gabriel", position: "D", grid: "2:2" },
        { number: 2, name: "Saliba", position: "D", grid: "2:3" },
        { number: 4, name: "White", position: "D", grid: "2:4" },
        { number: 41, name: "Rice", position: "M", grid: "3:1" },
        { number: 5, name: "Partey", position: "M", grid: "3:2" },
        { number: 8, name: "Ødegaard", position: "M", grid: "3:3" },
        { number: 11, name: "Martinelli", position: "F", grid: "4:1" },
        { number: 29, name: "Havertz", position: "F", grid: "4:2" },
        { number: 7, name: "Saka", position: "F", grid: "4:3" },
    ]
};

const chelseaLineup: Lineup = {
    teamId: chelsea.teamInfo.id!,
    formation: chelsea.teamFormation,
    startXI: [
        { number: 1, name: "Sánchez", position: "G", grid: "1:1" },
        { number: 3, name: "Cucurella", position: "D", grid: "2:1" },
        { number: 6, name: "Colwill", position: "D", grid: "2:2" },
        { number: 29, name: "Fofana", position: "D", grid: "2:3" },
        { number: 24, name: "James", position: "D", grid: "2:4" },
        { number: 25, name: "Caicedo", position: "M", grid: "3:1" },
        { number: 8, name: "Fernández", position: "M", grid: "3:2" },
        { number: 19, name: "Sancho", position: "M", grid: "4:1" },
        { number: 20, name: "Palmer", position: "M", grid: "4:2" },
        { number: 7, name: "Neto", position: "M", grid: "4:3" },
        { number: 15, name: "Jackson", position: "F", grid: "5:1" },
    ]
};

const premierLeagueMatches: Match[] = [
    createMatch("1001", arsenal, chelsea, 1, 0, "63", "2H", arsenalLineup, chelseaLineup),
    createMatch("1002", liverpool, manCity, 1, 1, "38", "1H"),
    createMatch("1003", manUnited, tottenham, 2, 0, "75", "2H"),
    createMatch("1004", newcastle, astonVilla, 0, 1, "24", "1H"),
    createMatch("1005", brighton, everton, 3, 2, "90", "FT"),
    createMatch("1006", westHam, fulham, 0, 0, "08", "1H"),
];

const premierLeagueTeams: Team[] = [
    arsenal, chelsea, liverpool, manCity, manUnited, tottenham, newcastle, astonVilla, brighton, everton, westHam, fulham,
    createTeam(33, "BRE", "Brentford", "#274C77", 17, 7, 28, ["W","D","W","L","D"]),
    createTeam(34, "CRY", "Crystal Palace", "#BC4749", 17, 4, 25, ["W","D","W","L","D"]),
    createTeam(35, "BOU", "Bournemouth", "#297373", 17, 2, 23, ["W","D","W","L","D"]),
    createTeam(36, "NOT", "Nottingham Forest", "#E09F3E", 17, -1, 20, ["W","D","W","L","D"]),
    createTeam(37, "WOL", "Wolves", "#274C77", 17, -3, 18, ["W","D","W","L","D"]),
    createTeam(38, "LEE", "Leeds United", "#BC4749", 17, -6, 15, ["L","D","W","L","D"]),
    createTeam(39, "BUR", "Burnley", "#297373", 17, -8, 13, ["L","D","W","L","D"]),
    createTeam(40, "SUN", "Sunderland", "#E09F3E", 17, -11, 10, ["L","D","W","L","D"]),
];

// La Liga
const laLigaMatches: Match[] = [
    createMatch("2001", realMadrid, sevilla, 1, 1, "71", "2H"),
    createMatch("2002", barcelona, valencia, 3, 0, "54", "2H"),
    createMatch("2003", atleticoMadrid, villarreal, 2, 1, "90", "FT"),
];

const laLigaTeams: Team[] = [
    realMadrid, sevilla, barcelona, valencia, atleticoMadrid, villarreal,
    createTeam(41, "ATH", "Athletic Bilbao", "#274C77", 17, 11, 33, ["W","D","W","L","D"]),
    createTeam(42, "REA", "Real Betis", "#BC4749", 17, 9, 31, ["W","D","W","L","D"]),
    createTeam(43, "REA", "Real Sociedad", "#297373", 17, 8, 30, ["W","D","W","L","D"]),
    createTeam(44, "CEL", "Celta Vigo", "#E09F3E", 17, 6, 28, ["W","D","W","L","D"]),
    createTeam(45, "GIR", "Girona", "#274C77", 17, 4, 26, ["W","D","W","L","D"]),
    createTeam(46, "GET", "Getafe", "#BC4749", 17, 3, 25, ["W","D","W","L","D"]),
    createTeam(47, "OSA", "Osasuna", "#297373", 17, 1, 23, ["W","D","W","L","D"]),
    createTeam(48, "MAL", "Mallorca", "#E09F3E", 17, -1, 21, ["W","D","W","L","D"]),
    createTeam(49, "RAY", "Rayo Vallecano", "#274C77", 17, -3, 19, ["W","D","W","L","D"]),
    createTeam(50, "ESP", "Espanyol", "#BC4749", 17, -4, 18, ["W","D","W","L","D"]),
    createTeam(51, "ALA", "Alaves", "#297373", 17, -6, 16, ["W","D","W","L","D"]),
    createTeam(52, "LEV", "Levante", "#E09F3E", 17, -8, 14, ["L","D","W","L","D"]),
    createTeam(53, "ELC", "Elche", "#274C77", 17, -9, 13, ["L","D","W","L","D"]),
    createTeam(54, "REA", "Real Oviedo", "#BC4749", 17, -11, 11, ["L","D","W","L","D"]),
];

// Bundesliga
const bundesligaMatches: Match[] = [
    createMatch("3001", bayernMunich, dortmund, 2, 1, "54", "2H"),
    createMatch("3002", leverkusen, leipzig, 0, 0, "17", "1H"),
];

const bundesligaTeams: Team[] = [
    bayernMunich, dortmund, leverkusen, leipzig,
    createTeam(55, "STU", "Stuttgart", "#274C77", 15, 7, 27, ["W","D","W","L","D"]),
    createTeam(56, "FRE", "Freiburg", "#BC4749", 15, 6, 26, ["W","D","W","L","D"]),
    createTeam(57, "FRA", "Frankfurt", "#297373", 15, 4, 24, ["W","D","W","L","D"]),
    createTeam(58, "WOL", "Wolfsburg", "#E09F3E", 15, 3, 23, ["W","D","W","L","D"]),
    createTeam(59, "MAI", "Mainz", "#274C77", 15, 1, 21, ["W","D","W","L","D"]),
    createTeam(60, "WER", "Werder Bremen", "#BC4749", 15, 0, 20, ["W","D","W","L","D"]),
    createTeam(61, "HOF", "Hoffenheim", "#297373", 15, -1, 19, ["W","D","W","L","D"]),
    createTeam(62, "AUG", "Augsburg", "#E09F3E", 15, -3, 17, ["W","D","W","L","D"]),
    createTeam(63, "UNI", "Union Berlin", "#274C77", 15, -4, 16, ["W","D","W","L","D"]),
    createTeam(64, "GLA", "Gladbach", "#BC4749", 15, -5, 15, ["L","D","W","L","D"]),
    createTeam(65, "HAM", "Hamburg", "#297373", 15, -7, 13, ["L","D","W","L","D"]),
    createTeam(66, "COL", "Cologne", "#E09F3E", 15, -8, 12, ["L","D","W","L","D"]),
    createTeam(67, "HEI", "Heidenheim", "#274C77", 15, -10, 10, ["L","D","W","L","D"]),
    createTeam(68, "STP", "St Pauli", "#BC4749", 15, -11, 9, ["L","L","D","L","L"]),
];

// Serie A
const serieAMatches: Match[] = [
    createMatch("4001", interMilan, acMilan, 2, 2, "82", "2H"),
    createMatch("4002", juventus, napoli, 1, 0, "33", "1H"),
    createMatch("4003", roma, lazio, 0, 1, "67", "2H"),
    createMatch("4004", atalanta, fiorentina, 3, 1, "90", "FT"),
];

const serieATeams: Team[] = [
    interMilan, acMilan, juventus, napoli, roma, lazio, atalanta, fiorentina,
    createTeam(69, "BOL", "Bologna", "#274C77", 17, 7, 28, ["W","D","W","L","D"]),
    createTeam(70, "TOR", "Torino", "#BC4749", 17, 5, 26, ["W","D","W","L","D"]),
    createTeam(71, "COM", "Como", "#297373", 17, 4, 25, ["W","D","W","L","D"]),
    createTeam(72, "UDI", "Udinese", "#E09F3E", 17, 2, 23, ["W","D","W","L","D"]),
    createTeam(73, "GEN", "Genoa", "#274C77", 17, 0, 21, ["W","D","W","L","D"]),
    createTeam(74, "CAG", "Cagliari", "#BC4749", 17, -1, 20, ["W","D","W","L","D"]),
    createTeam(75, "PAR", "Parma", "#297373", 17, -3, 18, ["W","D","W","L","D"]),
    createTeam(76, "LEC", "Lecce", "#E09F3E", 17, -5, 16, ["W","D","W","L","D"]),
    createTeam(77, "VER", "Verona", "#274C77", 17, -6, 15, ["L","D","W","L","D"]),
    createTeam(78, "SAS", "Sassuolo", "#BC4749", 17, -8, 13, ["L","D","W","L","D"]),
    createTeam(79, "PIS", "Pisa", "#297373", 17, -10, 11, ["L","D","W","L","D"]),
    createTeam(80, "CRE", "Cremonese", "#E09F3E", 17, -11, 10, ["L","D","W","L","D"]),
];

// Ligue 1
const ligueOneMatches: Match[] = [
    createMatch("5001", psg, marseille, 2, 0, "46", "2H"),
];

const ligueOneTeams: Team[] = [
    psg, marseille,
    createTeam(81, "MON", "Monaco", "#274C77", 16, 11, 32, ["W","D","W","L","D"]),
    createTeam(82, "LIL", "Lille", "#BC4749", 16, 10, 31, ["W","D","W","L","D"]),
    createTeam(83, "LYO", "Lyon", "#297373", 16, 8, 29, ["W","D","W","L","D"]),
    createTeam(84, "NIC", "Nice", "#E09F3E", 16, 7, 28, ["W","D","W","L","D"]),
    createTeam(85, "LEN", "Lens", "#274C77", 16, 5, 26, ["W","D","W","L","D"]),
    createTeam(86, "STR", "Strasbourg", "#BC4749", 16, 4, 25, ["W","D","W","L","D"]),
    createTeam(87, "REN", "Rennes", "#297373", 16, 2, 23, ["W","D","W","L","D"]),
    createTeam(88, "BRE", "Brest", "#E09F3E", 16, 1, 22, ["W","D","W","L","D"]),
    createTeam(89, "TOU", "Toulouse", "#274C77", 16, -1, 20, ["W","D","W","L","D"]),
    createTeam(90, "AUX", "Auxerre", "#BC4749", 16, -2, 19, ["W","D","W","L","D"]),
    createTeam(91, "NAN", "Nantes", "#297373", 16, -3, 18, ["W","D","W","L","D"]),
    createTeam(92, "ANG", "Angers", "#E09F3E", 16, -5, 16, ["W","D","W","L","D"]),
    createTeam(93, "LEH", "Le Havre", "#274C77", 16, -6, 15, ["L","D","W","L","D"]),
    createTeam(94, "LOR", "Lorient", "#BC4749", 16, -8, 13, ["L","D","W","L","D"]),
    createTeam(95, "MET", "Metz", "#297373", 16, -9, 12, ["L","D","W","L","D"]),
    createTeam(96, "PAR", "Paris FC", "#E09F3E", 16, -11, 10, ["L","D","W","L","D"]),
];

// Champions League
const championsLeagueMatches: Match[] = [
    createMatch("6001", realMadrid, manCity, 2, 2, "66", "2H"),
    createMatch("6002", bayernMunich, psg, 0, 0, "20", "1H"),
    createMatch("6003", arsenal, interMilan, 1, 0, "35", "1H"),
    createMatch("6004", barcelona, dortmund, 3, 1, "79", "2H"),
    createMatch("6005", liverpool, juventus, 2, 1, "90", "FT"),
];

const championsLeagueTeams: Team[] = [
    { ...realMadrid, gamePlayed: 6, goalDifference: 10, pointAccumulated: 16 },
    { ...manCity, gamePlayed: 6, goalDifference: 9, pointAccumulated: 13 },
    { ...bayernMunich, gamePlayed: 6, goalDifference: 8, pointAccumulated: 15 },
    { ...psg, gamePlayed: 6, goalDifference: 7, pointAccumulated: 12 },
    { ...arsenal, gamePlayed: 6, goalDifference: 6, pointAccumulated: 14 },
    { ...interMilan, gamePlayed: 6, goalDifference: 5, pointAccumulated: 11 },
    { ...barcelona, gamePlayed: 6, goalDifference: 4, pointAccumulated: 13 },
    { ...dortmund, gamePlayed: 6, goalDifference: 3, pointAccumulated: 10 },
    { ...liverpool, gamePlayed: 6, goalDifference: 2, pointAccumulated: 12 },
    { ...juventus, gamePlayed: 6, goalDifference: 1, pointAccumulated: 9 },
    createTeam(97, "BEN", "Benfica", "#274C77", 6, 3, 12, ["W","D","W","L","D"]),
    createTeam(98, "POR", "Porto", "#BC4749", 6, 3, 12, ["W","D","W","L","D"]),
    createTeam(99, "SPO", "Sporting CP", "#297373", 6, 2, 11, ["W","D","W","L","D"]),
    createTeam(100, "AJA", "Ajax", "#E09F3E", 6, 2, 11, ["W","D","W","L","D"]),
    createTeam(101, "PSV", "PSV", "#274C77", 6, 2, 11, ["W","D","W","L","D"]),
    createTeam(102, "FEY", "Feyenoord", "#BC4749", 6, 1, 10, ["W","D","W","L","D"]),
    createTeam(103, "CEL", "Celtic", "#297373", 6, 1, 10, ["W","D","W","L","D"]),
    createTeam(104, "RAN", "Rangers", "#E09F3E", 6, 1, 10, ["W","D","W","L","D"]),
    createTeam(105, "CLU", "Club Brugge", "#274C77", 6, 0, 9, ["W","D","W","L","D"]),
    createTeam(106, "GAL", "Galatasaray", "#BC4749", 6, 0, 9, ["W","D","W","L","D"]),
    createTeam(107, "FEN", "Fenerbahce", "#297373", 6, 0, 9, ["W","D","W","L","D"]),
    createTeam(108, "SAL", "Salzburg", "#E09F3E", 6, -1, 8, ["L","L","D","L","L"]),
    createTeam(109, "SHA", "Shakhtar Donetsk", "#274C77", 6, -1, 8, ["L","L","D","L","L"]),
    createTeam(110, "DYN", "Dynamo Kyiv", "#BC4749", 6, -1, 8, ["L","L","D","L","L"]),
    createTeam(111, "OLY", "Olympiacos", "#297373", 6, -2, 7, ["L","L","D","L","L"]),
    createTeam(112, "COP", "Copenhagen", "#E09F3E", 6, -2, 7, ["L","L","D","L","L"]),
    createTeam(113, "SLA", "Slavia Prague", "#274C77", 6, -2, 7, ["L","L","D","L","L"]),
    createTeam(114, "DIN", "Dinamo Zagreb", "#BC4749", 6, -3, 6, ["L","L","D","L","L"]),
    createTeam(115, "BAS", "Basel", "#297373", 6, -3, 6, ["L","L","D","L","L"]),
    createTeam(116, "YOU", "Young Boys", "#E09F3E", 6, -3, 6, ["L","L","D","L","L"]),
    createTeam(117, "RED", "Red Star Belgrade", "#274C77", 6, -4, 5, ["L","L","D","L","L"]),
    createTeam(118, "AND", "Anderlecht", "#BC4749", 6, -4, 5, ["L","L","D","L","L"]),
    createTeam(119, "SPA", "Sparta Prague", "#297373", 6, -4, 5, ["L","L","D","L","L"]),
    createTeam(120, "MAL", "Malmo", "#E09F3E", 6, -5, 4, ["L","L","D","L","L"]),
    createTeam(121, "BOD", "Bodo Glimt", "#274C77", 6, -5, 4, ["L","L","D","L","L"]),
    createTeam(122, "QAR", "Qarabag", "#BC4749", 6, -5, 4, ["L","L","D","L","L"]),
];

const leagueMatches: Record<string, Match[]> = {
    "010": premierLeagueMatches,
    "020": laLigaMatches,
    "030": bundesligaMatches,
    "040": serieAMatches,
    "050": ligueOneMatches,
    "000": championsLeagueMatches,
};

// Standings include clubs without a fixture today.
const leagueTeams: Record<string, Team[]> = {
    "010": premierLeagueTeams,
    "020": laLigaTeams,
    "030": bundesligaTeams,
    "040": serieATeams,
    "050": ligueOneTeams,
    "000": championsLeagueTeams,
};

const leagues: League[] = data.map(league => {
    const teams = leagueTeams[league.internalId] ?? [];

    // Copy before sorting so each league owns its rankings.
    const leagueTable = [...teams]
        .sort((a, b) =>
            b.pointAccumulated - a.pointAccumulated ||
            b.goalDifference - a.goalDifference ||
            (a.teamInfo.name ?? "").localeCompare(b.teamInfo.name ?? "")
        )
        .map((team, index) => ({
            ...team,
            teamInfo: { ...team.teamInfo },
            lastFiveGames: [...team.lastFiveGames],
            tablePosition: index + 1
        }));

    // Resolve both teams against this competition's table.
    const byId = new Map(leagueTable.map(team => [team.teamInfo.id, team] as const));
    const todayMatches = (leagueMatches[league.internalId] ?? []).map(match => {
        const home = byId.get(match.home.teamInfo.id);
        const away = byId.get(match.away.teamInfo.id);

        if (!home || !away) {
            throw new Error(`Missing team in ${league.name} for fixture ${match.fixtureId}`);
        }

        return { ...match, home, away };
    });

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

export const initialState: FutballStore = {
    leagues,
    selectedLeagueId: null,
    selectFixtureID: null,
    alert: null,
    loading: false,
    error: null
};
