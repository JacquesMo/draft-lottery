# 🏈 FLDL Fantasy Football Apps

Monorepo containing our fantasy football web apps:

1. **[`media-day/`](./media-day/)** — **The FLDL Wire & Finals Media Day**
   - Sports-news editorial website with fantasy football articles (`media-day/articles.js`).
   - Annual pre-Finals Media Day question submission portal backed by Google Sheets (`media-day/google-apps-script.js`).
   - Regular visitors can submit questions and see **only** the total number of submitted questions across the league; the Commissioner unlocks all submitted questions, Live Podium teleprompter mode, and Finals matchup settings via passcode.
2. **[`draft-lottery/`](./draft-lottery/)** — **Draft Lottery Simulator**
   - Weighted physics drum lottery simulator, custom odds & presets (FLDL & Bote League), and 10,000-simulation Monte Carlo analytics.
3. **[`index.html`](./index.html)** — **League Portal Hub** linking to both apps.
