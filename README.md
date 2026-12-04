# Application Tracker

A GitHub Pages workspace for Rwanda careers, eligible remote opportunities and global graduate research. Industry, Research, Saved and My applications views include track, location, work arrangement and status filters, deadline sorting, published funding and direct evidence links. Mobile layouts and keyboard navigation are included.

## Live website

https://guygael-karekezi.github.io/application-tracker/

## How automatic updates work

The existing ChatGPT **Refresh Application Tracker** automation performs opportunity discovery every two weeks, updates the private Google Sheet and then publishes a sanitized snapshot to `site/data/opportunities.json` in this repository. A push to `main` validates the snapshot and deploys the website through GitHub Actions. The search does not run inside GitHub Actions and requires the connected ChatGPT automation and accounts to remain available. Failures should be reported by the automation; the site keeps its previous snapshot and shows source check dates so stale data is visible.

The website's **Check updates** button reloads published data. It does not launch a new search or read Gmail, LinkedIn Premium or a private Sheet. Public LinkedIn sources and relevant job-alert emails are handled by the existing automation; sign-in walls remain coverage gaps. The initial snapshot retains the previous source verification dates, rather than presenting old checks as new research.

No API keys, Google credentials or private Sheet publishing are needed for this publishing route. GitHub Pages must have **Settings → Pages → Source: GitHub Actions** selected. The deployment workflow runs automatically on push. No Node packages are required.

## Private application progress

Stars, stages, applied/follow-up dates and personal notes use browser `localStorage`. They are device/browser specific and are **not synchronized back to the Google Sheet**. Existing Sheet application history is untouched. Use **How it works → Export my progress / Import backup** to move progress between devices. Backups can contain private notes; keep them private. Clearing browser data clears local progress.

## Publishing contract

Read the latest Industry and Research rows in the original Sheet before publishing. Keep the original stable IDs. Publish only public opportunity information. Never include columns I:J (CV fit / personalized next steps), K:N (private history), private emails, inbox links, or raw source rows. Preserve Sheet history separately. Review descriptions and links for account tokens and personalized information.

`site/data/opportunities.json` has top-level `schemaVersion: 1`, `generatedAt` (actual UTC publication timestamp), `coverageNote` (public factual coverage limitations), and `opportunities`. Each opportunity has exactly these fields:

| Field | Source / format |
|---|---|
| id | Original stable Sheet ID (I001 or R001 style) |
| category | Industry or Research |
| organization, title, track, location | Public listing fields A:D |
| workType | Remote, Hybrid, On-site or Not stated |
| deadline | ISO date YYYY-MM-DD, or null for rolling / unspecified |
| deadlineNotes | Public deadline details including timezone, conflicts, intake and rolling vs unspecified |
| pay | Published salary / stipend / funding only; never estimated |
| sourceStatus | Posting state from Q, retaining verification caveats |
| lastChecked | Actual source-check date from R, YYYY-MM-DD or null |
| applicationUrl, sourceUrl | Direct sanitized HTTPS advert / deadline-evidence URLs from T:U |

Do not publish a remote opportunity unless primary evidence confirms working from Rwanda, applicable Africa region or worldwide hiring without exclusions affecting Rwanda. Geographic text is a validator backstop; the research automation must actually check evidence. Keep uncertain remote opportunities out, including US/UK-only roles. Do not infer eligibility from a remote badge. This rule also applies to remote graduate study. Retain other closed records and posting caveats. Closed status is computed from explicit state and passed final dates (a priority date does not imply closure). Avoid changing `lastChecked` merely because the site was republished. Surface degree timing, international eligibility, funding, sponsorship and supervisor-only uncertainty in public advert details when verified.

Read the current `main` head, validate the dataset, commit only the public snapshot (and any expressly requested public refresh log), fast-forward `main` with the expected head SHA, then read back and check the deployment. Do not force overwrite concurrent commits. If publishing fails, report the failure; do not claim the site was refreshed. The original Sheet remains the source of truth.

## Local development

Node 22+ and Python 3:

```sh
npm test
npm run validate
npm start
```

Open http://localhost:4173. All browser code is static, uses relative URLs and works under the `/application-tracker/` Pages subpath. Source URL handling rejects unsafe schemes; all listing and user text is escaped before rendering. Data is fetched without caching on load and when checking updates. Status/date calculations use Africa/Kigali, with source timezone details shown from the advert.
