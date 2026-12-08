# Clinical → Data Engineering · 14-Day Bootcamp

A self-contained, static learning site for clinicians moving into data engineering. No build step, no framework, no backend — it is plain HTML, CSS and JavaScript, ready to publish on GitHub Pages.

## What's inside

- **14 days of lessons** in plain English, each with a clinical bridge, a hands-on lab, a deliverable to commit, and quiz questions.
- **SQL Lab** — a real SQLite database (sql.js) in the browser, with 8 graded challenges. The learner's query is scored by running a reference query against the same data.
- **Capstone spec** — "Project Nightingale", a 30-day readmission pipeline: star schema, tests, scheduled GitHub Actions run, static dashboard, case study.
- **Glossary + clinical → data dictionary**.
- **Progress tracking** in `localStorage` (days, lab steps, quiz answers, solved challenges).

## Run it locally

Any static server works; opening `index.html` directly will not load `data/seed.sql` because of browser file restrictions.

```bash
python -m http.server 8000
# open http://localhost:8000
```

## Publish to GitHub Pages

1. Create a public repo and push these files to `main`:

   ```bash
   git init
   git add .
   git commit -m "Add 14-day data engineering bootcamp"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/de-bootcamp.git
   git push -u origin main
   ```

2. In the repo: **Settings → Pages → Build and deployment → Deploy from a branch**, choose `main` and `/ (root)`, then **Save**.

3. The site appears at `https://YOUR-USERNAME.github.io/de-bootcamp/` within a minute or two.

An optional Actions workflow is included in `.github/workflows/pages.yml`. If you use it, set **Settings → Pages → Source** to **GitHub Actions** instead of the branch option — use one method, not both.

## Editing the content

| File | What it holds |
| --- | --- |
| `data/week1.js` | Days 1–7 |
| `data/week2.js` | Days 8–14 |
| `data/meta.js` | Capstone spec, glossary, dictionary |
| `data/challenges.js` | SQL Lab challenges and their reference solutions |
| `data/seed.sql` | Synthetic hospital data for the SQL Lab |
| `assets/js/app.js` | Routing, progress, quiz, SQL engine |
| `assets/css/styles.css` | All styling |

To add a day, append an object to `window.WEEK1` or `window.WEEK2` with the same shape as its neighbours. The sidebar, progress ring and day totals update automatically.

To add a SQL challenge, add an entry with `prompt`, `cols`, `hint`, `starter`, `solution` and a unique `id`. The solution is used only for scoring (and is never displayed), so keep it correct.

## Notes

- All patient data in `data/seed.sql` is invented. Never commit real PHI to a public repo.
- sql.js loads from jsDelivr; if that is blocked, the lab shows a fallback message with instructions for running the same queries in DuckDB or SQLite locally.
- Progress is stored per browser. Clearing site data resets it.
