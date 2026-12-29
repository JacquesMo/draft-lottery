/**
 * ============================================================================
 * FLDL MEDIA DAY — SITE CONFIGURATION
 * ============================================================================
 * Paste your deployed Google Apps Script Web App URL below so every visitor
 * shares the same live question counter, matchup info, and admin vault.
 *
 * Example:
 *   googleScriptUrl: "https://script.google.com/macros/s/AKfycbx.../exec"
 * ============================================================================
 */
window.FLDL_CONFIG = {
  // 1. Paste your Google Apps Script Web App URL inside the quotes below:
  googleScriptUrl: "",

  // 2. Publication branding
  networkName: "THE FLDL WIRE",
  networkTagline: "Official Fantasy Football News, Columns & Championship Coverage",
  editionLabel: "CHAMPIONSHIP FINALS EDITION",

  // 3. Default matchup shown before Google Sheet settings load (or in preview mode)
  defaultSettings: {
    seasonLabel: "FLDL Championship Week",
    eventTitle: "Finals Opening Night: Media Day",
    eventDate: "Thursday Night • Live Pre-Finals Sitdown",
    submissionsOpen: "true",
    teamAName: "Flint Tropics",
    teamARecord: "11-3 • #1 Seed",
    teamAColor: "#0f766e",
    teamBName: "Lebron Toon Squad",
    teamBRecord: "10-4 • #2 Seed",
    teamBColor: "#c2410c"
  },

  // 4. FLDL Team Presets for quick 1-click selection in the Commissioner Panel
  fldlTeams: [
    { name: "Lebron Toon Squad", color: "#c2410c" },
    { name: "Flint Tropics", color: "#0f766e" },
    { name: "Mighty Ducks", color: "#ca8a04" },
    { name: "The Replacements", color: "#7e22ce" },
    { name: "Mud Dogs", color: "#b91c1c" },
    { name: "Prison Team", color: "#15803d" },
    { name: "Sandlot Team", color: "#0369a1" },
    { name: "Jordan Toon Squad", color: "#be185d" },
    { name: "Average Joes", color: "#1e293b" },
    { name: "The Benchwarmers", color: "#4338ca" }
  ],

  // Demo passcode ONLY used locally before googleScriptUrl is pasted above.
  // Once googleScriptUrl is set, ADMIN_PASSCODE in google-apps-script.js is used exclusively!
  localPreviewPasscode: "fldl2026"
};
