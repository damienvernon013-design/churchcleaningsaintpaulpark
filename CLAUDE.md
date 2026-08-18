# churchcleaningsaintpaulpark.com

Static microsite (plain HTML/CSS, no build step, no framework, no `package.json`) plus one
Vercel serverless function. Part of a larger portfolio of similar location/service microsites
operated under `thequotemasters.com` — this repo is deliberately self-contained and has no
cross-links to sibling-portfolio domains.

## Structure

- 43 static pages, each a self-contained `index.html` under its own directory
  (`/about/`, `/services/sanctuary-cleaning/`, `/service-areas/newport/`, etc.) — see `QA.md`
  for the full page manifest and build rationale.
- `styles.css` — one shared stylesheet for the whole site. No CSS-in-JS, no per-page styles.
- `api/submit-lead.js` — Vercel serverless function; the only server-side code in the repo.
  Proxies quote-form submissions to the CRM-QM API (`PushLead`) with the Bearer token kept in
  `CRM_API_TOKEN` (Vercel env var, never in source).
- `quote-form.js` — shared client script for the two quote forms (home page +
  `/request-a-quote/`): UTM capture, fetch-based submit, inline success/error state.
- `sitemap.xml`, `robots.txt` — kept in sync manually; update both if pages are added/removed.

## Conventions

- Plain HTML/CSS only. No JS framework, no bundler. Keep it that way — the site's performance
  budget and simplicity are the point.
- Every page carries: title, meta description, canonical, OpenGraph tags, and a `LocalBusiness`
  JSON-LD block with **no `address` field** (service-area business, no published street
  address — see `QA.md`).
- No testimonials, star ratings, or Review/AggregateRating schema anywhere (deliberate, per
  `QA.md`).
- No fabricated pricing, credentials, or case studies.
- Phone `(866) 958-8773` and `ops@thequotemasters.com` appear in header/footer on every page —
  don't change these without confirming with the site owner first.

## The CRM integration

- Full API reference: CRM-QM API doc (Bruno/OpenCollection-based), covering `GetFaq` and
  `PushLead`. Only `PushLead` is wired up (see `api/submit-lead.js`).
- The CRM Bearer token lives only in the `CRM_API_TOKEN` Vercel environment variable. Never put
  it in any file that ships to the browser, and never commit it — see `.env.example` for the
  variable name only.
- `api/submit-lead.js` hardcodes `industry: 23` and a facility-type → question/answer ID map;
  both are unverified guesses copied from the API doc's sample payload. See `HANDSOFF.md` for
  what needs confirming before trusting lead categorization in the CRM.

## Testing

No automated test suite in this repo (deliberate — this is a static content site). Verify
changes by opening the affected page(s) directly; verify form changes by checking
`api/submit-lead.js` request/response shape against the CRM API doc.

## Deployment

Vercel, connected to this repo. Pushes to `main` deploy automatically — no manual Vercel CLI
steps are part of this repo's workflow.
