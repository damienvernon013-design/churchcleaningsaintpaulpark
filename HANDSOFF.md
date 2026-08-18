# Handoff — churchcleaningsaintpaulpark.com

## Status: READY TO LAUNCH

Static 43-page microsite deployed on Vercel (repo already connected — pushes to `main`
auto-deploy, no CLI steps needed here). No test suite; this is content + a thin serverless
integration layer, verified by manual review.

## What changed in this session

1. **Contact form wired to the CRM-QM API.**
   - Added `api/submit-lead.js`, a Vercel serverless function that receives the form POST,
     validates it, maps it to the CRM `PushLead` payload shape, and forwards it server-side to
     `https://thequotemasters.com/crm_api/api.php?action=push_lead` using a Bearer token read
     from the `CRM_API_TOKEN` environment variable.
   - The token is **never** present in any HTML/JS shipped to the browser — only the serverless
     function (server-side, Vercel-managed) reads it from `process.env`.
   - Added `quote-form.js`, a small shared client script (loaded on `/` and `/request-a-quote/`)
     that intercepts the form submit, POSTs JSON to `/api/submit-lead`, and shows an inline
     success/error message (`.form-status` in `styles.css`).
   - Added a **ZIP code** field to both quote forms — required by the CRM payload but not
     previously collected.

2. **UTM tracking configured.**
   - `quote-form.js` reads `utm_source` from the page URL on load, persists it to
     `sessionStorage` so it survives navigation to `/request-a-quote/`, and injects it into a
     hidden `utm_source` field before submit.
   - Only `utm_source` is wired (the CRM payload only defines that one field). If the CRM later
     accepts `utm_medium`/`utm_campaign`, extend `captureUtm()` and the payload builder in
     `api/submit-lead.js` together.

3. **Removed a broken directory.**
   - A directory literally named `{about,contact,...}` (with nested `{...}` segments) existed at
     the repo root — a leftover from an unexpanded shell brace-expansion during page generation.
     It was empty (no files inside, only empty subdirectories) and unrelated to the real 43 pages,
     which all exist as proper `*/index.html` files. Deleted.

4. **Housekeeping.**
   - Added `.gitignore` (ignores `.env*`, keeps `.env.example`, ignores `.vercel/`).
   - Added `.env.example` documenting `CRM_API_TOKEN`.
   - Added `vercel.json` with baseline security headers (nosniff, deny-framing, referrer policy).

## Action needed before this is fully live

- **Set `CRM_API_TOKEN` in the Vercel project's Environment Variables** (Production + Preview).
  Use the token from the CRM-QM API doc. The site will 500 on quote submissions until this is
  set — the form UI itself works and is deployed either way.
- **Confirm the `industry` code.** `api/submit-lead.js` hardcodes `industry: 23`, copied from the
  sample payload in the CRM-QM API doc. That may not be the correct code for the
  church-cleaning vertical specifically — confirm with whoever owns the CRM before trusting lead
  routing/categorization.
- **Facility-type → question/answer mapping is a guess.** The form's "Type of facility" select
  is mapped to `question_id: "1"` with answer IDs 101–105 (`FACILITY_TYPE_ANSWERS` in
  `api/submit-lead.js`), based on the sample payload shape only. Confirm the real question/answer
  IDs for this vertical and update the map if they differ.
- Per QA.md's existing note: a per-domain tracking phone number was still pending assignment by
  the client as of the last content build: only the shared 866 number is published.

## Not done (explicitly out of scope this session)

- No automated tests were added (per instruction — "no testing crm").
- No Vercel CLI verification was run (per instruction — repo is already connected to Vercel;
  deployment is handled by Vercel on push).
- `GetFaq` endpoint (`action=get_lead_faq`) is documented in the CRM API doc but not consumed
  anywhere on this site — no FAQ page currently pulls from the CRM. The site's `/faq/` page is
  static content only.
