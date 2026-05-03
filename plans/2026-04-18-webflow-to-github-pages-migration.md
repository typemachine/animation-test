# Plan: Webflow → GitHub Pages Migration (typemachine.com)

**Created:** 2026-04-18
**Status:** Draft
**Request:** Cancel the Webflow subscription and redirect typemachine.com to a GitHub Pages–hosted placeholder.

---

## Overview

### What This Plan Accomplishes

Migrates `typemachine.com` off Webflow onto GitHub Pages without downtime, then cancels the Webflow subscription. Uses `personal-site/` (Next.js) as the new source of truth, configured for static export so it can be served by GitHub Pages.

### Why This Matters

- Webflow is a paid subscription serving a stale one-page placeholder last published 2022-03-04.
- The `personal-site/` Next.js build is already in progress in this project — it should be the live site.
- GitHub Pages is free, simple, and adequate for a static personal placeholder.
- Avoids the cost of a Webflow plan until/unless there's a reason to return.

---

## Current State

### What's Live Today

- **Webflow site** at `typemachine.com` (and `www.`): single-page placeholder, red TM logo, "Heya, I'm Tim Drabandt, a Creative Director in Minneapolis, Minnesota..." intro, mailto + LinkedIn + Twitter links.
- **DNS:** registered at Namecheap, currently pointing at Webflow's hosting IPs.
- **Backup captured** at `reference/webflow-capture-2026-04-18/` — HTML, CSS, images, and README. This is the reference going forward; the Webflow-hosted assets (`uploads-ssl.webflow.com/...`) will 404 once the site is unpublished.

### Relevant Project State

- `personal-site/` — Next.js App Router scaffold (default `next.config.mjs`, no static export configured yet).
- `site/` — only contains `assets/tiles/`, no deployable HTML.
- No GitHub repo yet for `personal-site/` (local only).
- No GitHub Pages deployment configured.

### Gaps / Blockers

- `personal-site/next.config.mjs` lacks `output: 'export'` → can't build static artifacts for GH Pages yet.
- No GitHub repo exists for this code.
- Namecheap DNS still points at Webflow.
- No verification that `personal-site/` is production-ready (need to at least `npm run build` it once before pointing DNS).

---

## Proposed Changes

### Summary of Changes

1. Prep `personal-site/` for static export (Next.js `output: 'export'`).
2. Create GitHub repo and push `personal-site/`.
3. Configure GitHub Pages deployment (Actions workflow or `gh-pages` branch).
4. Add `typemachine.com` as custom domain on GH Pages (creates `CNAME` file).
5. Update Namecheap DNS: apex + www → GH Pages.
6. Verify live site, SSL cert issued, redirects work.
7. Cancel Webflow subscription.
8. Update `CLAUDE.md` to reflect new deploy target.

### Files to Create / Modify

| File Path | Change |
| --- | --- |
| `personal-site/next.config.mjs` | Add `output: 'export'`, `images: { unoptimized: true }`, `trailingSlash: true` |
| `personal-site/.github/workflows/deploy.yml` | GitHub Actions workflow: build Next.js static export → deploy to GH Pages |
| `personal-site/public/CNAME` | Contains `typemachine.com` (tells GH Pages which custom domain to serve) |
| `personal-site/.gitignore` | Ensure `out/`, `.next/`, `node_modules/` are ignored |
| `CLAUDE.md` | Document `personal-site/` as the live source, GH Pages deploy, custom domain |

### External Actions (Tim executes)

| Action | Where | Notes |
| --- | --- | --- |
| Create GitHub repo (e.g. `timdrabandt/personal-site` or `typemachine/personal-site`) | github.com | Public repo — required for free GH Pages |
| Push local `personal-site/` to the new repo | Terminal | Claude can assist once remote is created |
| Enable GitHub Pages in repo settings | GitHub repo → Settings → Pages | Source: "GitHub Actions" |
| Update DNS at Namecheap | Namecheap → Domain List → typemachine.com → Advanced DNS | See DNS section below |
| Cancel Webflow plan | Webflow dashboard → Site Settings → Plans | Do LAST, after live verification |

---

## DNS Changes

**Important correction from initial plan:** DNS is NOT managed at Namecheap for `.com` and `.net` — it's delegated to Cloudflare (nameservers `eugene.ns.cloudflare.com` + `ulla.ns.cloudflare.com`). `.design` and `.co` use Namecheap BasicDNS.

### Domain portfolio

See `context/domains.md` for the full portfolio. Role summary for this migration:

- **typemachine.com** → primary, serves new GH Pages site
- **typemachine.net** → redirect to typemachine.com
- **typemachine.design** → redirect to typemachine.com (already set up in Namecheap — confirm destination)
- **timdrabandt.co** → redirect to typemachine.com (new redirect to add)

### typemachine.com (Cloudflare DNS)

**Current (Webflow):** A records → Webflow hosting IPs, CNAME `www` → Webflow proxy. Cloudflare proxy status unknown until records are captured.

**Target (GitHub Pages):**

| Type | Name | Value | Proxy | TTL |
| --- | --- | --- | --- | --- |
| A | @ | 185.199.108.153 | DNS only (grey cloud) | Auto |
| A | @ | 185.199.109.153 | DNS only | Auto |
| A | @ | 185.199.110.153 | DNS only | Auto |
| A | @ | 185.199.111.153 | DNS only | Auto |
| CNAME | www | `timdrabandt.github.io` | DNS only | Auto |

**Proxy note:** GitHub Pages' docs recommend **DNS-only** (grey cloud) on Cloudflare because GH Pages handles its own TLS via Let's Encrypt. Enabling Cloudflare proxy (orange cloud) with GH Pages works but can cause cert validation issues during initial setup; start grey, enable orange later if desired.

Keep all MX, TXT (SPF/DKIM/verification), and any non-Webflow records untouched.

### typemachine.net (Cloudflare DNS) — redirect to .com

Options (in preference order):

1. **Cloudflare Bulk Redirect / Redirect Rule** — free, handled at the edge. Create a rule: match `*typemachine.net/*` → 301 to `https://typemachine.com/$1`. Requires at least one A/CNAME record on the zone to trigger (e.g. the same GH Pages A records or a dummy proxied record).
2. **Point DNS at GH Pages too**, then let GH Pages 302 via a small static redirect. More moving parts.

**Chosen:** Option 1 (Cloudflare Redirect Rule).

### typemachine.design (Namecheap BasicDNS) — redirect to .com

Namecheap already has a URL Redirect set up (destination was truncated in screenshot — needs to be confirmed). If it points at `.design` itself or anything other than `typemachine.com`, update it to:

- **Source:** `typemachine.design` (+ add wildcard for `*.typemachine.design` if desired)
- **Destination:** `https://typemachine.com` (301 permanent)

### timdrabandt.co (Namecheap BasicDNS) — redirect to .com

Add a new URL Redirect in Namecheap:

- **Source:** `timdrabandt.co`
- **Destination:** `https://typemachine.com` (301 permanent)

Leave email (`REDIRECT EMAIL: Your domain is using other email service`) untouched.

**Propagation:** Cloudflare changes are near-instant (seconds to a few minutes). Namecheap BasicDNS redirects typically propagate within 30 min. Worst case worldwide: 48h.

---

## Deployment Strategy

### Option A — GitHub Actions (recommended)

Use `.github/workflows/deploy.yml` to build Next.js on push to `main` and publish `out/` to GitHub Pages via the official `actions/deploy-pages` action. Clean, no second branch, supports build-time env vars.

### Option B — `gh-pages` branch + manual `npm run build && npm run export`

Simpler conceptually, but every deploy requires a local build + push. Not recommended for a site we want to iterate on.

**Chosen:** Option A.

---

## Cutover Sequence (order matters)

1. **Build locally first.** `cd personal-site && npm run build` must produce a valid `out/` directory. Fix errors before touching DNS.
2. **Push to GitHub, enable Pages.** Confirm the site is live at `<username>.github.io/personal-site` (or user/org default).
3. **Add CNAME file + custom domain in Pages settings.** At this point GH Pages expects the DNS, but the domain still points at Webflow — the GH Pages default URL keeps working.
4. **Update Namecheap DNS.** The moment records propagate, Webflow stops receiving traffic and GH Pages starts serving `typemachine.com`.
5. **Wait for SSL.** GH Pages auto-issues a Let's Encrypt cert once DNS is correct — can take 5–30 minutes. Don't enable "Enforce HTTPS" in GH Pages settings until the cert is issued.
6. **Verify:** `https://typemachine.com` and `https://www.typemachine.com` both load the new site. Check favicon, links, mobile.
7. **Cancel Webflow.** Only after verification.

---

## Design Decisions

1. **Use `personal-site/` (Next.js), not a hand-rolled static `site/`.** The Next.js scaffold already exists and represents where the project is going. Static export makes it GH Pages–compatible without changing the stack.

2. **GitHub Pages over Vercel (for now).** Tim asked for simple; GH Pages is free, the deploy workflow is a known quantity, and there's no Vercel account dependency. Vercel remains an easy upgrade path if ISR/server features are ever needed.

3. **Keep Webflow live until the last possible moment.** DNS change is the single cutover — everything before it is staged work that doesn't touch production.

4. **Don't port the Webflow HTML verbatim.** The captured files in `reference/webflow-capture-2026-04-18/` are an archive, not a migration target. The `personal-site/` Next.js build is what goes live.

5. **Public repo.** Private repos on free GH Pages don't support custom domains. If the code must be private, we'd need Pro or a different host.

### Alternatives Considered

- **Vercel / Netlify:** Both are superior for Next.js, but the user asked for simplicity and GH Pages is adequate for a placeholder.
- **Leave Webflow live, just pause:** Webflow has no "pause" — only cancel or downgrade. Domain cancellation removes hosting entirely.
- **Hand-roll a static `site/` instead of using Next.js:** Simpler to deploy, but duplicates work already done in `personal-site/`.

---

## Open Questions

1. **Repo name?** Suggest `personal-site` under `timdrabandt` (or a Typemachine org). Affects the `CNAME` in `www` DNS.
2. **Keep Google Analytics (`G-3B3RG7T4L2`)?** It was on the Webflow site. Easy to drop into the Next.js app if yes.
3. **Does `personal-site/` currently build cleanly?** Need to `npm run build` before anything else — if it fails, plan expands to include fixing that first.

---

## Risks / Things That Could Go Wrong

- **DNS misconfiguration** → site goes dark. Mitigation: verify GH Pages default URL works before changing DNS; keep Webflow alive during cutover.
- **SSL cert delay on GH Pages** → browsers show security warning briefly. Mitigation: don't enforce HTTPS until cert issues; inform user about the ~30min window.
- **Next.js static export breaks on dynamic routes / server components** → build fails. Mitigation: run `npm run build` early and audit for unsupported patterns.
- **Webflow cancellation deletes the domain connection unexpectedly** → if DNS still points at Webflow when canceled, site goes dark. Mitigation: confirm DNS is fully propagated before canceling.
- **Email (MX records) disrupted by DNS edits.** Mitigation: only touch A/CNAME rows; never remove MX/TXT rows.

---

## Tasks

1. ☐ Verify `personal-site/` builds: `cd personal-site && npm install && npm run build` — report failures
2. ☐ Add static export config to `personal-site/next.config.mjs`
3. ☐ Add `.github/workflows/deploy.yml` (Actions-based GH Pages deploy)
4. ☐ Add `public/CNAME` containing `typemachine.com`
5. ☐ Confirm `.gitignore` covers `out/`, `.next/`, `node_modules/`
6. ☐ [Tim] Create GitHub repo; share the name
7. ☐ Push initial commit; confirm Actions workflow runs green
8. ☐ [Tim] Enable GH Pages in repo settings (Source: GitHub Actions)
9. ☐ Verify site loads at GH Pages default URL
10. ☐ [Tim] Add custom domain `typemachine.com` in GH Pages settings
11. ☐ Capture current Cloudflare DNS records for `.com` and `.net` (rollback reference)
12. ☐ [Tim] Update Cloudflare DNS for `typemachine.com` per the table above
13. ☐ [Tim] Create Cloudflare Redirect Rule on `typemachine.net` → `https://typemachine.com`
14. ☐ [Tim] Confirm/fix Namecheap URL Redirect on `typemachine.design` → `https://typemachine.com`
15. ☐ [Tim] Add Namecheap URL Redirect on `timdrabandt.co` → `https://typemachine.com`
16. ☐ Verify `https://typemachine.com` loads the new site + SSL cert issued
17. ☐ Verify all three sibling domains 301 to typemachine.com
18. ☐ [Tim] Enable "Enforce HTTPS" in GH Pages settings
19. ☐ [Tim] Cancel Webflow subscription
20. ☐ Update `CLAUDE.md` with new deploy target

---

## Rollback

If anything goes sideways between step 11 and step 14:

1. Revert Namecheap DNS to the Webflow values (requires knowing them — **capture them before editing** in step 11).
2. Wait for propagation.
3. Debug GH Pages separately before retrying cutover.

Webflow hosting stays active until the subscription is explicitly canceled, so rollback is viable as long as cancellation is the final step.
