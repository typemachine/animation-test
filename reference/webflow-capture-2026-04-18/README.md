# Webflow Capture — typemachine.com

**Captured:** 2026-04-18
**Source:** https://typemachine.com (live Webflow site, last published 2022-03-04)
**Purpose:** Lightweight backup before canceling Webflow subscription and migrating DNS to GitHub Pages.

## Contents

- `index.html` — raw HTML from typemachine.com
- `index-www.html` — raw HTML from www.typemachine.com (identical)
- `assets/typemachine.webflow.min.css` — Webflow-generated stylesheet
- `assets/its-a-me.png` — inline Mario "It's a me" image used in intro copy
- `assets/favicon.png` — favicon
- `assets/bookmark.png` — apple-touch-icon

## What the site is

A single-page placeholder with:
- Typemachine "TM" SVG logo (red `#D63527`)
- Intro copy: "Heya, I'm Tim Drabandt, a Creative Director in Minneapolis, Minnesota..."
- Two footer links: `mailto:tim@typemachine.com` and LinkedIn + Twitter
- Loads Open Sans from Google Fonts via WebFont.js
- Google Tag Manager (`G-3B3RG7T4L2`) — can drop on migration

## Notes for migration

- External asset URLs point to `uploads-ssl.webflow.com` — these will die when the Webflow site is unpublished. Local copies in `assets/` are the source of truth going forward.
- The `img` tag in `index.html` references the Webflow-hosted Mario image; update to a relative path before reusing.
- Open Graph and Twitter Card images point to expired AWS signed URLs (expire 24h after signing on 2022-01-28) — already broken, no action needed.
