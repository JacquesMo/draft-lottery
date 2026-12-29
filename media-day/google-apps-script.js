/**
 * ============================================================================
 * FLDL MEDIA DAY — GOOGLE SHEETS BACKEND (Google Apps Script)
 * ============================================================================
 *
 * HOW TO DEPLOY:
 * 1. Create a new Google Sheet (e.g., "FLDL Media Day Database").
 * 2. Click Extensions -> Apps Script.
 * 3. Delete any code in Code.gs and paste this entire file.
 * 4. Change ADMIN_PASSCODE below to your secret Commissioner password.
 * 5. Click "Deploy" (top right) -> "New deployment".
 * 6. Select type: "Web app".
 *    - Execute as: "Me"
 *    - Who has access: "Anyone"
 * 7. Click "Deploy", authorize access, and copy the Web App URL.
 * 8. Paste that Web App URL into `GOOGLE_SCRIPT_URL` in `media-day/config.js`.
 *
 * PRIVACY GUARANTEE:
 * Public visitors ONLY receive `totalQuestions` (an integer) and matchup
 * `settings`. Question texts and submitter names are NEVER sent to the browser
 * unless a valid `ADMIN_PASSCODE` is verified on the server.
 * ============================================================================
 */

const ADMIN_PASSCODE = 'fldl2026'; // <-- CHANGE THIS BEFORE DEPLOYING!

const QUESTIONS_SHEET_NAME = 'Questions';
const SETTINGS_SHEET_NAME = 'Settings';

const DEFAULT_SETTINGS = {
  seasonLabel: 'Farhiless Dynasty • Season VIII Finals (2026)',
  eventTitle: 'Finals Opening Night: The Amonarchy vs. Tetty Beyda',
  eventDate: 'Week 17 Championship Sitdown • Pre-Kickoff Media Day',
  submissionsOpen: 'true',
  teamAName: 'The Amonarchy',
  teamAManagers: 'vallaham',
  teamARecord: '10-4 • #2 Seed • 2,051.1 PF',
  teamANote: "3x FLDL Champ ('21, '22, '24) • 5th Finals Appearance",
  teamAAvatar: '',
  teamAColor: '#1d4ed8',
  teamBName: 'Tetty Beyda',
  teamBManagers: 'jacques & RalphShamah',
  teamBRecord: '8-6 • #5 Seed • 1,878.3 PF',
  teamBNote: '1st Finals Appearance • Survived #1 Quez 135.84–135.50',
  teamBAvatar: 'https://sleepercdn.com/uploads/f441204f7286bb64447b363ef36cd11d.jpg',
  teamBColor: '#c2410c'
};

/**
 * Handles GET requests (e.g. ?action=public)
 * Only returns public aggregate count + public matchup settings.
 */
function doGet(e) {
  try {
    ensureSheetsInitialized_();
    const state = getPublicState_();
    return jsonResponse_({
      ok: true,
      totalQuestions: state.totalQuestions,
      settings: state.settings
    });
  } catch (err) {
    return jsonResponse_({ ok: false, error: String(err.message || err) });
  }
}

/**
 * Handles POST requests (sent as text/plain JSON to avoid CORS preflight blocks).
 */
function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);

  try {
    ensureSheetsInitialized_();

    const rawBody = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
    const body = JSON.parse(rawBody);
    const action = String(body.action || 'public');

    // 1. PUBLIC STATE FETCH
    if (action === 'public') {
      const state = getPublicState_();
      return jsonResponse_({
        ok: true,
        totalQuestions: state.totalQuestions,
        settings: state.settings
      });
    }

    // 2. PUBLIC QUESTION SUBMISSION
    if (action === 'submitQuestion') {
      const settings = readSettings_();
      if (String(settings.submissionsOpen).toLowerCase() !== 'true') {
        return jsonResponse_({
          ok: false,
          error: 'The Media Day press pool is currently closed for new questions.'
        });
      }

      const questionText = String(body.question || '').trim();
      if (questionText.length < 5) {
        return jsonResponse_({
          ok: false,
          error: 'Please enter a full question (at least 5 characters).'
        });
      }
      if (questionText.length > 600) {
        return jsonResponse_({
          ok: false,
          error: 'Question exceeds the 600-character limit.'
        });
      }

      const targetKey = ['both', 'teamA', 'teamB'].indexOf(body.targetKey) !== -1
        ? body.targetKey
        : 'both';

      let targetLabel = 'Both Finalists';
      if (targetKey === 'teamA') targetLabel = settings.teamAName || 'Finalist A';
      if (targetKey === 'teamB') targetLabel = settings.teamBName || 'Finalist B';

      const submittedByRaw = String(body.submittedBy || '').trim().slice(0, 60);
      const submittedBy = submittedByRaw || 'Anonymous Reporter';

      const qSheet = getQuestionsSheet_();
      const id = Utilities.getUuid();
      const timestamp = new Date().toISOString();

      qSheet.appendRow([
        id,
        timestamp,
        targetKey,
        targetLabel,
        submittedBy,
        questionText,
        false, // Starred
        false  // Asked
      ]);

      const totalQuestions = countQuestions_(qSheet);
      return jsonResponse_({
        ok: true,
        totalQuestions: totalQuestions
      });
    }

    // ========================================================================
    // ADMIN-ONLY ACTIONS (Server-side passcode verification required)
    // ========================================================================
    if (!verifyAdmin_(body.passcode)) {
      return jsonResponse_({
        ok: false,
        unauthorized: true,
        error: 'Invalid Commissioner passcode.'
      });
    }

    if (action === 'adminLoad') {
      return jsonResponse_(getAdminState_());
    }

    if (action === 'adminToggleQuestion') {
      const id = String(body.id || '');
      const field = body.field === 'starred' ? 7 : 8; // 1-indexed col: 7=Starred, 8=Asked
      const qSheet = getQuestionsSheet_();
      const rowIdx = findQuestionRowById_(qSheet, id);
      if (rowIdx === -1) {
        return jsonResponse_({ ok: false, error: 'Question not found.' });
      }
      const cell = qSheet.getRange(rowIdx, field);
      const currentVal = cell.getValue() === true || String(cell.getValue()).toUpperCase() === 'TRUE';
      cell.setValue(!currentVal);
      return jsonResponse_(getAdminState_());
    }

    if (action === 'adminDeleteQuestion') {
      const id = String(body.id || '');
      const qSheet = getQuestionsSheet_();
      const rowIdx = findQuestionRowById_(qSheet, id);
      if (rowIdx === -1) {
        return jsonResponse_({ ok: false, error: 'Question not found.' });
      }
      qSheet.deleteRow(rowIdx);
      return jsonResponse_(getAdminState_());
    }

    if (action === 'adminClearAll') {
      const qSheet = getQuestionsSheet_();
      const lastRow = qSheet.getLastRow();
      if (lastRow > 1) {
        qSheet.deleteRows(2, lastRow - 1);
      }
      return jsonResponse_(getAdminState_());
    }

    if (action === 'adminSaveSettings') {
      const updates = body.settings || {};
      saveSettings_(updates);
      return jsonResponse_(getAdminState_());
    }

    return jsonResponse_({ ok: false, error: 'Unknown action: ' + action });
  } catch (err) {
    return jsonResponse_({ ok: false, error: String(err.message || err) });
  } finally {
    lock.releaseLock();
  }
}

/* ============================================================================
 * INTERNAL HELPERS
 * ========================================================================== */

function verifyAdmin_(passcode) {
  const propPass = PropertiesService.getScriptProperties().getProperty('ADMIN_PASSCODE');
  const expected = propPass || ADMIN_PASSCODE;
  return typeof passcode === 'string' && passcode.length > 0 && passcode === expected;
}

function ensureSheetsInitialized_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  let qSheet = ss.getSheetByName(QUESTIONS_SHEET_NAME);
  if (!qSheet) {
    qSheet = ss.insertSheet(QUESTIONS_SHEET_NAME);
  }
  if (qSheet.getLastRow() === 0) {
    qSheet.appendRow([
      'ID',
      'Timestamp',
      'TargetKey',
      'TargetLabel',
      'SubmittedBy',
      'Question',
      'Starred',
      'Asked'
    ]);
    qSheet.setFrozenRows(1);
  }

  let sSheet = ss.getSheetByName(SETTINGS_SHEET_NAME);
  if (!sSheet) {
    sSheet = ss.insertSheet(SETTINGS_SHEET_NAME);
  }
  if (sSheet.getLastRow() === 0) {
    sSheet.appendRow(['Key', 'Value']);
    sSheet.setFrozenRows(1);
    const rows = Object.keys(DEFAULT_SETTINGS).map(function (k) {
      return [k, DEFAULT_SETTINGS[k]];
    });
    sSheet.getRange(2, 1, rows.length, 2).setValues(rows);
  }
}

function getQuestionsSheet_() {
  return SpreadsheetApp.getActiveSpreadsheet().getSheetByName(QUESTIONS_SHEET_NAME);
}

function getSettingsSheet_() {
  return SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SETTINGS_SHEET_NAME);
}

function countQuestions_(qSheet) {
  const lastRow = qSheet.getLastRow();
  if (lastRow <= 1) return 0;
  const values = qSheet.getRange(2, 6, lastRow - 1, 1).getValues();
  let count = 0;
  for (let i = 0; i < values.length; i++) {
    if (String(values[i][0] || '').trim() !== '') {
      count++;
    }
  }
  return count;
}

function readSettings_() {
  const settings = {};
  Object.keys(DEFAULT_SETTINGS).forEach(function (k) {
    settings[k] = DEFAULT_SETTINGS[k];
  });

  const sSheet = getSettingsSheet_();
  const lastRow = sSheet.getLastRow();
  if (lastRow > 1) {
    const rows = sSheet.getRange(2, 1, lastRow - 1, 2).getValues();
    for (let i = 0; i < rows.length; i++) {
      const key = String(rows[i][0] || '').trim();
      if (key) {
        settings[key] = String(rows[i][1] !== undefined ? rows[i][1] : '');
      }
    }
  }
  return settings;
}

function saveSettings_(updates) {
  const current = readSettings_();
  const allowedKeys = Object.keys(DEFAULT_SETTINGS);
  allowedKeys.forEach(function (key) {
    if (Object.prototype.hasOwnProperty.call(updates, key)) {
      current[key] = String(updates[key]).slice(0, 300);
    }
  });

  const sSheet = getSettingsSheet_();
  const lastRow = sSheet.getLastRow();
  if (lastRow > 1) {
    sSheet.getRange(2, 1, lastRow - 1, 2).clearContent();
  }
  const rows = allowedKeys.map(function (k) {
    return [k, current[k]];
  });
  sSheet.getRange(2, 1, rows.length, 2).setValues(rows);
}

function getPublicState_() {
  const qSheet = getQuestionsSheet_();
  return {
    totalQuestions: countQuestions_(qSheet),
    settings: readSettings_()
  };
}

function getAdminState_() {
  const qSheet = getQuestionsSheet_();
  const lastRow = qSheet.getLastRow();
  const questions = [];

  if (lastRow > 1) {
    const rows = qSheet.getRange(2, 1, lastRow - 1, 8).getValues();
    for (let i = 0; i < rows.length; i++) {
      const r = rows[i];
      const qText = String(r[5] || '').trim();
      if (!qText) continue;
      questions.push({
        id: String(r[0]),
        timestamp: r[1] instanceof Date ? r[1].toISOString() : String(r[1] || ''),
        targetKey: String(r[2] || 'both'),
        targetLabel: String(r[3] || 'Both Finalists'),
        submittedBy: String(r[4] || 'Anonymous Reporter'),
        question: qText,
        starred: r[6] === true || String(r[6]).toUpperCase() === 'TRUE',
        asked: r[7] === true || String(r[7]).toUpperCase() === 'TRUE'
      });
    }
  }

  // Newest first
  questions.reverse();

  return {
    ok: true,
    totalQuestions: questions.length,
    questions: questions,
    settings: readSettings_()
  };
}

function findQuestionRowById_(qSheet, id) {
  if (!id) return -1;
  const lastRow = qSheet.getLastRow();
  if (lastRow <= 1) return -1;
  const ids = qSheet.getRange(2, 1, lastRow - 1, 1).getValues();
  for (let i = 0; i < ids.length; i++) {
    if (String(ids[i][0]) === id) {
      return i + 2;
    }
  }
  return -1;
}

function jsonResponse_(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}
