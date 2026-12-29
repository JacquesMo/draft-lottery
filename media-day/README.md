# 🎙️ THE FLDL WIRE — Finals Media Day & Fantasy Football News

Official sports-news portal and pre-Finals **Media Day** question submission platform for the **FLDL** fantasy football league.

## ✨ What It Does

- **Public Visitors / League Members**:
  - Browse a sports-news editorial front page (**The FLDL Wire**) with category filters and clickable article views.
  - Submit Media Day press questions directed to **Both Finalists**, **Finalist A**, or **Finalist B** (with optional reporter byline or anonymous submission).
  - View **only the live total number of questions submitted** across all users — actual question text is never sent to public browsers.
- **Commissioner / Admin**:
  - Unlock the **Commissioner Press Vault** via the server-verified passcode.
  - View, search, filter, star, mark as **Asked**, delete, or export (CSV) all submitted questions.
  - Launch **Live Podium Mode** (full-screen teleprompter view) for reading questions aloud during the pre-Finals sitdown.
  - Update each year's two Finals teams (with 1-click FLDL team presets), records/seeds, broadcast date, and open/close question submissions — synced live to all visitors.

---

## 🔗 2-Minute Google Sheets Shared Backend Setup

Because data is stored in Google Sheets via Google Apps Script, every user visiting the website sees the same live total question count and matchup info.

1. Go to [Google Sheets](https://sheets.new) and create a blank spreadsheet (e.g. `FLDL Media Day Database`).
2. In the top menu, click **Extensions → Apps Script**.
3. Delete any starter code in `Code.gs` and paste the entire contents of [`google-apps-script.js`](./google-apps-script.js).
4. On **line 26** of `Code.gs`, change `ADMIN_PASSCODE` (`'fldl2026'`) to your own secret Commissioner password and click **Save** (`Ctrl+S`).
5. Click **Deploy → New deployment** (top-right):
   - Click the gear icon next to *Select type* and choose **Web app**.
   - **Execute as**: `Me`
   - **Who has access**: `Anyone`
   - Click **Deploy** and authorize your Google account when prompted *(if Google shows "Google hasn't verified this app", click **Advanced → Go to Untitled project (unsafe) → Allow** — that's normal for your own personal Apps Script)*.
6. Copy the generated **Web app URL** (`https://script.google.com/macros/s/.../exec`).
7. Open [`config.js`](./config.js) and paste the URL into `googleScriptUrl`:
   ```js
   googleScriptUrl: "https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec",
   ```
8. Commit & push to GitHub Pages! The `Questions` and `Settings` tabs in your Google Sheet will be created automatically on the first visit.

---

## 📰 Writing Fantasy Football Articles Later

Open [`articles.js`](./articles.js) and edit the `window.FLDL_ARTICLES` array (and `window.FLDL_QUICK_HEADLINES` for sidebar wire blurbs). Each story automatically renders on the front page and opens in a clean full-article reader when clicked.
