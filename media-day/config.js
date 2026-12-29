/**
 * ============================================================================
 * THE FLDL WIRE — FARHILESS DYNASTY SITE CONFIGURATION
 * ============================================================================
 * Connected to Sleeper League ID: 1327697071943196672 (Farhiless Dynasty)
 *
 * Paste your deployed Google Apps Script Web App URL in `googleScriptUrl` below
 * so every visitor shares the same live question counter and admin press vault.
 * ============================================================================
 */
window.FLDL_CONFIG = {
  // 1. Paste your Google Apps Script Web App URL inside the quotes below:
  googleScriptUrl: "https://script.google.com/macros/s/AKfycbzHkmdcO8nnGQ1KCkfzOheqAvfYX051N_jKVur2rJaj8_sffmFVFCVOtGGR0eIpXj9C/exec",

  // 2. Official Sleeper League ID (enables 1-click Live Sleeper Sync in Admin Panel)
  sleeperLeagueId: "1327697071943196672",

  // 3. Publication branding
  networkName: "THE FLDL WIRE",
  networkTagline: "Farhiless Dynasty League • Official News Desk, Columns & Championship Coverage",
  editionLabel: "SEASON VIII • WEEK 17 CHAMPIONSHIP EDITION",

  // 4. 2026 Season VIII Championship Finals Matchup
  defaultSettings: {
    seasonLabel: "Farhiless Dynasty • Season VIII Finals (2026)",
    eventTitle: "Finals Opening Night: The Amonarchy vs. Tetty Beyda",
    eventDate: "Week 17 Championship Sitdown • Pre-Kickoff Media Day",
    submissionsOpen: "true",
    teamAName: "The Amonarchy",
    teamAManagers: "vallaham",
    teamARecord: "10-4 • #2 Seed • 2,051.1 PF",
    teamANote: "3x FLDL Champ ('21, '22, '24) • 5th Finals Appearance",
    teamAAvatar: "",
    teamAColor: "#1d4ed8",
    teamBName: "Tetty Beyda",
    teamBManagers: "jacques & RalphShamah",
    teamBRecord: "8-6 • #5 Seed • 1,878.3 PF",
    teamBNote: "1st Finals Appearance • Survived #1 Quez 135.84–135.50",
    teamBAvatar: "https://sleepercdn.com/uploads/f441204f7286bb64447b363ef36cd11d.jpg",
    teamBColor: "#c2410c"
  },

  // 5. All 10 Real Farhiless Dynasty (FLDL) Franchises (2026 Final Regular Season Order)
  fldlTeams: [
    {
      rosterId: 7,
      seed: 1,
      name: "Quez",
      managers: "dannycha & Taub",
      record: "11-3",
      pf: "2,146.0",
      pa: "1,646.1",
      color: "#0f766e",
      avatar: "https://sleepercdn.com/uploads/7cecc5e95ab9296e357a19938ee7c396.jpg"
    },
    {
      rosterId: 9,
      seed: 2,
      name: "The Amonarchy",
      managers: "vallaham",
      record: "10-4",
      pf: "2,051.1",
      pa: "1,785.2",
      color: "#1d4ed8",
      avatar: ""
    },
    {
      rosterId: 8,
      seed: 3,
      name: "White & Chase LLP",
      managers: "Avitess1",
      record: "9-5",
      pf: "1,968.9",
      pa: "1,837.2",
      color: "#7e22ce",
      avatar: "https://sleepercdn.com/uploads/4f445e9c0409316cac176fdca2470bdd.jpg"
    },
    {
      rosterId: 5,
      seed: 4,
      name: "Commash",
      managers: "morrisashear",
      record: "9-5",
      pf: "1,893.4",
      pa: "1,774.4",
      color: "#b91c1c",
      avatar: "https://sleepercdn.com/uploads/f6f5d42595800eca3bebf28dc2869d36.jpg"
    },
    {
      rosterId: 2,
      seed: 5,
      name: "Tetty Beyda",
      managers: "jacques & RalphShamah",
      record: "8-6",
      pf: "1,878.3",
      pa: "1,989.8",
      color: "#c2410c",
      avatar: "https://sleepercdn.com/uploads/f441204f7286bb64447b363ef36cd11d.jpg"
    },
    {
      rosterId: 4,
      seed: 6,
      name: "DraftJoshAllen.com",
      managers: "lawrencekurtz",
      record: "7-7",
      pf: "1,627.4",
      pa: "1,632.3",
      color: "#0369a1",
      avatar: "https://sleepercdn.com/avatars/thumbs/0b99d6cc26aa7519e37cdfb269184da3"
    },
    {
      rosterId: 3,
      seed: 7,
      name: "עם כלביא",
      managers: "teddybeyda1 & edweck278",
      record: "6-8",
      pf: "1,810.3",
      pa: "1,767.3",
      color: "#15803d",
      avatar: "https://sleepercdn.com/uploads/c0734bc0d2f159fb5c1d284d2a769e47.jpg"
    },
    {
      rosterId: 1,
      seed: 8,
      name: "Herb Your Enthusiasm",
      managers: "maxsalem & freddysalem306",
      record: "4-10",
      pf: "1,685.6",
      pa: "1,876.2",
      color: "#ca8a04",
      avatar: "https://sleepercdn.com/avatars/thumbs/7fb450a5b9acf255a2a563067dcd7bbe"
    },
    {
      rosterId: 10,
      seed: 9,
      name: "G5 Summit",
      managers: "Mgoldie",
      record: "4-10",
      pf: "1,642.7",
      pa: "1,968.7",
      color: "#334155",
      avatar: "https://sleepercdn.com/avatars/thumbs/b45c547c7f677de4baab878dd9841d52"
    },
    {
      rosterId: 6,
      seed: 10,
      name: "Hurts To Watch",
      managers: "MorrisMatalon & catton11",
      record: "2-12",
      pf: "1,339.6",
      pa: "1,766.0",
      color: "#be185d",
      avatar: "https://sleepercdn.com/avatars/thumbs/ba69a61d6222d4cdf56d7a27be8be2c7"
    }
  ],

  // 6. 2026 Postseason Scoreboard & Tale of the Tape Snapshot
  seasonSnapshot: {
    regularSeasonH2H: [
      { week: "Week 2", summary: "The Amonarchy 205.86, Tetty Beyda 97.46 (+108.40 blowout)" },
      { week: "Week 11", summary: "Tetty Beyda 156.86, The Amonarchy 122.64 (+34.22 revenge win)" }
    ],
    playoffResults: [
      {
        round: "Week 16 • Semifinal #1",
        winner: "#5 Tetty Beyda",
        winnerScore: "135.84",
        loser: "#1 Quez",
        loserScore: "135.50",
        note: "0.34-pt stunner • Jeanty 25.7, Tetairoa 21.7, Pollard 20.5"
      },
      {
        round: "Week 16 • Semifinal #2",
        winner: "#2 The Amonarchy",
        winnerScore: "125.42",
        loser: "#3 White & Chase LLP",
        loserScore: "116.04",
        note: "Pat Bryant 27.1 & Isaiah Likely 22.6 seal 5th Finals berth"
      },
      {
        round: "Week 15 • Quarterfinal #1",
        winner: "#5 Tetty Beyda",
        winnerScore: "156.26",
        loser: "#4 Commash",
        loserScore: "122.74",
        note: "Tetairoa McMillan erupts for 34.1 pts"
      },
      {
        round: "Week 15 • Quarterfinal #2",
        winner: "#3 White & Chase LLP",
        winnerScore: "185.22",
        loser: "#6 DraftJoshAllen.com",
        loserScore: "136.06",
        note: "DJ Moore 29.3, CMC 28.2, Love 27.3, Chase 27.1"
      }
    ],
    pastChampions: [
      { year: "2025", champ: "Herb Your Enthusiasm", managers: "maxsalem & freddysalem306", runnerUp: "Commash (morrisashear)" },
      { year: "2024", champ: "The Amonarchy", managers: "vallaham", runnerUp: "White & Chase LLP (Avitess1)" },
      { year: "2023", champ: "Commash", managers: "morrisashear", runnerUp: "And He Waddled Away (Mgoldie)" },
      { year: "2022", champ: "The Adams Family", managers: "vallaham", runnerUp: "Commash (morrisashear)" },
      { year: "2021", champ: "The Adams Family", managers: "vallaham", runnerUp: "lawrencekurtz" },
      { year: "2020", champ: "Back to Back", managers: "teddybeyda1", runnerUp: "Mash (morrisashear)" },
      { year: "2019", champ: "Ligma Ballage", managers: "teddybeyda1", runnerUp: "Nice Job Jonathan (vallaham)" }
    ]
  },

  // Demo passcode ONLY used locally before googleScriptUrl is pasted above.
  localPreviewPasscode: "fldl2026"
};
