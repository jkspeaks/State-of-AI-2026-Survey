# Setup Guide — AI Value Realization Diagnostic

## What you need
- A Google account
- A new (empty) Google Sheet
- The two files from this folder: `index.html` and `apps-script.gs`

---

## Step 1 — Create the Apps Script

1. Open your Google Sheet.
2. Click **Extensions → Apps Script**.
3. Delete any existing code in the editor.
4. Open `apps-script.gs` from this folder, copy all content, and paste it into the Apps Script editor.
5. Click **Save** (disk icon or Ctrl+S). Name the project anything (e.g. "AI Diagnostic").

---

## Step 2 — Deploy as a Web App

1. In the Apps Script editor, click **Deploy → New deployment**.
2. Click the gear icon next to "Select type" and choose **Web app**.
3. Set:
   - **Description:** `AI Diagnostic v1` (any name)
   - **Execute as:** Me
   - **Who has access:** Anyone
4. Click **Deploy**.
5. Google will ask you to authorize — click **Authorize access** and follow the prompts.
6. After deployment, copy the **Web app URL** (looks like `https://script.google.com/macros/s/ABC.../exec`).

---

## Step 3 — Wire the URL into index.html

1. Open `index.html` in a text editor.
2. Find this line near the top of the `<script>` section:
   ```
   const APPS_SCRIPT_URL = 'PASTE_YOUR_DEPLOYED_WEB_APP_URL_HERE';
   ```
3. Replace the placeholder with your URL:
   ```
   const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/ABC.../exec';
   ```
4. Save the file.

---

## Step 4 — Test it

1. Open `index.html` directly in a browser (double-click the file — no server needed).
2. Complete the survey.
3. Check your Google Sheet — a new "Responses" tab should appear with your submission.
4. If you entered an email, click **Email My Results** and verify the email arrives.

> **Tip:** To quickly verify the Apps Script URL is live, paste it into a browser tab. You should see:
> `AI Value Realization Diagnostic — Apps Script is running.`

---

## Step 5 — Host it (optional)

`index.html` is fully self-contained — no server or build step required. You can host it anywhere:

| Option | How |
|--------|-----|
| **GitHub Pages** | Push `index.html` to a repo, enable Pages in Settings |
| **Netlify Drop** | Drag `index.html` to [app.netlify.com/drop](https://app.netlify.com/drop) |
| **Any web host** | Upload via FTP/SFTP as a static file |

The shareable result links (e.g. `https://yoursite.com/index.html#i=12&d=11`) will work from any hosted URL.

---

## Updating the Apps Script

If you modify `apps-script.gs` later:
1. Paste the new code into the Apps Script editor.
2. Click **Deploy → Manage deployments → Edit (pencil icon)**.
3. Change version to **New version**.
4. Click **Deploy**. The URL stays the same.

---

## Troubleshooting

| Symptom | Fix |
|---------|-----|
| Responses not appearing in Sheet | Check the URL in `index.html` matches the deployed URL exactly |
| "Email not configured" message | You haven't replaced the placeholder URL yet |
| Email not arriving | Check spam folder; ensure MailApp quota not exceeded (100/day for free accounts) |
| CORS error in browser console | Normal when opening as `file://` — hosted URLs work fine; Sheet writes still succeed |
