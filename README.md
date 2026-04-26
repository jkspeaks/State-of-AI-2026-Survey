# State of AI 2026 — Value Realization Diagnostic

A fully static, single-page survey that plots an organization's AI maturity on the **AI Value Realization Matrix** — no server, no build step, just open `index.html` in a browser.

Live at **[https://ai2026.jkspeaks.com](https://ai2026.jkspeaks.com)**

---

## What It Does

Respondents answer 6 diagnostic questions scored 1–5 across two dimensions:

| Dimension | Questions |
|-----------|-----------|
| **A. Integration** | Workflow Penetration, Decision Automation, Operational Dependence |
| **B. Data & System Maturity** | Data Quality & Curation, Context & Memory Layer, Governance & Reliability |

Results are plotted on a 2×2 matrix and assigned to one of four quadrants:

| Quadrant | Integration | Data Maturity |
|----------|-------------|---------------|
| **Experimentation Theater** | Low | Low |
| **Constrained Productivity** | High | Low |
| **Isolated Intelligence** | Low | High |
| **Autonomous Advantage** | High | High |

Each result includes a quadrant description and a personalised path toward **Autonomous Advantage**.

---

## Files

| File | Purpose |
|------|---------|
| `index.html` | Complete survey app — HTML, CSS, and JS in one file |
| `logo.png` | Site logo (top-left header) |
| `apps-script.gs` | Google Apps Script backend — paste into your Sheet to enable response logging |
| `SETUP.md` | Step-by-step guide to wire up the Apps Script and deploy |

---

## Quick Start

1. Clone or download this repo
2. Open `index.html` in any browser — works as a local file with no server
3. To enable Google Sheets logging, follow [SETUP.md](SETUP.md)

---

## Hosting

The survey is a single static file and can be hosted anywhere:

- **GitHub Pages** — enable Pages in repo Settings, serve from `main` branch root
- **Custom domain** — upload `index.html` + `logo.png` to any web host or subdomain
- **Netlify Drop** — drag the files to [app.netlify.com/drop](https://app.netlify.com/drop)

---

## Google Sheets Integration

Responses are logged via a Google Apps Script web app (GET request, no CORS issues). Each submission writes a row with:

`Timestamp | Email | Q1–Q6 scores | Integration Score | Data Maturity Score | Quadrant`

See [apps-script.gs](apps-script.gs) and [SETUP.md](SETUP.md) for setup instructions.

---

## Tech Stack

- Vanilla HTML5 + CSS3 + JavaScript (ES6+)
- Inline SVG for the 2×2 results matrix
- [Figtree](https://fonts.google.com/specimen/Figtree) (headings) + [Lato](https://fonts.google.com/specimen/Lato) (body) via Google Fonts
- Google Apps Script (backend, free)

---

© [Jayakumar Rajaretnam](https://www.jkspeaks.com)
