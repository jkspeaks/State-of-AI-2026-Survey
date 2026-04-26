// ─────────────────────────────────────────────────────────────────────────────
// AI Value Realization Diagnostic — Google Apps Script backend
//
// HOW TO DEPLOY:
//   1. Open your Google Sheet → Extensions → Apps Script
//   2. Paste this entire file, replacing any existing code
//   3. Click Deploy → New deployment
//      - Type: Web app
//      - Execute as: Me
//      - Who has access: Anyone
//   4. Click Deploy, approve permissions, copy the Web app URL
//   5. Paste that URL into index.html at: const APPS_SCRIPT_URL = '...'
// ─────────────────────────────────────────────────────────────────────────────

const SHEET_NAME = 'Responses';

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(SHEET_NAME);

    // Auto-create sheet with headers on first run
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
      sheet.appendRow([
        'Timestamp', 'Email',
        'Q1 (Workflow Penetration)',
        'Q2 (Decision Automation)',
        'Q3 (Operational Dependence)',
        'Q4 (Data Quality)',
        'Q5 (Context & Memory)',
        'Q6 (Governance)',
        'Integration Score (A)',
        'Data Maturity Score (B)',
        'Quadrant'
      ]);
      // Freeze header row
      sheet.setFrozenRows(1);
      // Bold header
      sheet.getRange(1, 1, 1, 11).setFontWeight('bold');
    }

    // ── SUBMIT: record response ──────────────────────────────────────────────
    if (data.action === 'submit') {
      const row = [
        new Date().toISOString(),
        data.email || '',
        data.answers[0], data.answers[1], data.answers[2],
        data.answers[3], data.answers[4], data.answers[5],
        data.integrationScore,
        data.dataScore,
        data.quadrant
      ];
      sheet.appendRow(row);
      return jsonResponse({ ok: true });
    }

    // ── EMAIL: send results to respondent ───────────────────────────────────
    if (data.action === 'email') {
      const to = data.email;
      if (!to || !to.includes('@')) {
        return jsonResponse({ ok: false, error: 'Invalid email address' });
      }

      const subject = `Your AI Value Realization Results — ${data.quadrant}`;
      const plainBody =
        `Hi,\n\n` +
        `Here are your AI Value Realization Diagnostic results:\n\n` +
        `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n` +
        `Quadrant:              ${data.quadrant}\n` +
        `Integration Score:     ${data.integrationScore}/15\n` +
        `Data Maturity Score:   ${data.dataScore}/15\n` +
        `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n` +
        `${data.description}\n\n` +
        `To move toward Autonomous Advantage:\n` +
        `${data.action_text}\n\n` +
        `View your results online:\n${data.shareUrl}\n\n` +
        `─────────────────────────────\n` +
        `AI Value Realization Diagnostic`;

      const htmlBody =
        `<div style="font-family:Arial,sans-serif;max-width:600px;color:#2C3E50;">` +
        `<h2 style="margin-bottom:4px;">Your AI Value Realization Results</h2>` +
        `<div style="background:#F8F9FA;border-radius:8px;padding:16px;margin:16px 0;">` +
        `<table style="width:100%;border-collapse:collapse;">` +
        `<tr><td style="padding:4px 0;color:#888;">Quadrant</td>` +
        `<td style="padding:4px 0;font-weight:bold;">${data.quadrant}</td></tr>` +
        `<tr><td style="padding:4px 0;color:#888;">Integration Score</td>` +
        `<td style="padding:4px 0;">${data.integrationScore}/15</td></tr>` +
        `<tr><td style="padding:4px 0;color:#888;">Data Maturity Score</td>` +
        `<td style="padding:4px 0;">${data.dataScore}/15</td></tr>` +
        `</table></div>` +
        `<p style="line-height:1.6;">${data.description}</p>` +
        `<h3 style="margin-top:20px;">To move toward Autonomous Advantage:</h3>` +
        `<p style="line-height:1.6;color:#444;">${data.action_text}</p>` +
        `<p style="margin-top:20px;">` +
        `<a href="${data.shareUrl}" style="color:#2980B9;">View your results online</a></p>` +
        `<hr style="margin-top:32px;border:none;border-top:1px solid #eee;">` +
        `<p style="font-size:12px;color:#aaa;">AI Value Realization Diagnostic</p>` +
        `</div>`;

      MailApp.sendEmail({ to, subject, body: plainBody, htmlBody });
      return jsonResponse({ ok: true });
    }

    return jsonResponse({ ok: false, error: 'Unknown action: ' + data.action });

  } catch (err) {
    return jsonResponse({ ok: false, error: err.message });
  }
}

function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

// ─────────────────────────────────────────────────────────────────────────────
// doGet handles survey submissions from the browser.
// POST bodies are dropped by Apps Script's redirect, so the client sends
// all data as URL parameters via a GET request instead.
// ─────────────────────────────────────────────────────────────────────────────
function doGet(e) {
  try {
    const p = e.parameter;

    if (p.action === 'submit') {
      const ss = SpreadsheetApp.getActiveSpreadsheet();
      let sheet = ss.getSheetByName(SHEET_NAME);

      if (!sheet) {
        sheet = ss.insertSheet(SHEET_NAME);
        sheet.appendRow([
          'Timestamp', 'Email',
          'Q1 (Workflow Penetration)',
          'Q2 (Decision Automation)',
          'Q3 (Operational Dependence)',
          'Q4 (Data Quality)',
          'Q5 (Context & Memory)',
          'Q6 (Governance)',
          'Integration Score (A)',
          'Data Maturity Score (B)',
          'Quadrant'
        ]);
        sheet.setFrozenRows(1);
        sheet.getRange(1, 1, 1, 11).setFontWeight('bold');
      }

      sheet.appendRow([
        new Date().toISOString(),
        p.email || '',
        Number(p.a1), Number(p.a2), Number(p.a3),
        Number(p.a4), Number(p.a5), Number(p.a6),
        Number(p.integrationScore),
        Number(p.dataScore),
        p.quadrant
      ]);

      return ContentService
        .createTextOutput('ok')
        .setMimeType(ContentService.MimeType.TEXT);
    }

    // Health check — visiting the URL in a browser confirms it's live
    return ContentService
      .createTextOutput('AI Value Realization Diagnostic — Apps Script is running.')
      .setMimeType(ContentService.MimeType.TEXT);

  } catch (err) {
    return ContentService
      .createTextOutput('error: ' + err.message)
      .setMimeType(ContentService.MimeType.TEXT);
  }
}
