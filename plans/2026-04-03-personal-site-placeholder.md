# Plan: Personal Site Placeholder

**Created:** 2026-04-03
**Status:** Draft
**Request:** Create a placeholder personal website for Tim Drabandt, design director

---

## Overview

### What This Plan Accomplishes

Creates a clean, modern placeholder page for Tim Drabandt's personal site — something that can be deployed immediately while a fuller site is developed. It establishes the project structure, sets a design direction, and gives Tim a live web presence right now.

### Why This Matters

Tim is a design director with a legacy site (Reform/Typemachine, ~2013) that's over a decade old. A placeholder page establishes a current, professional web presence, signals that a full site is in progress, and provides a foundation to iterate on. For a design director, even a placeholder must demonstrate taste and intentionality.

---

## Current State

### Relevant Existing Structure

- `reference/build-1107/` — Tim's previous site "Reform" (interactive generative grid art piece)
  - Uses Gibson font family (regular + semibold)
  - jQuery/Bootstrap/Masonry stack from 2013
  - Branded under "Typemachine" / "The Graphic System"
  - Geometric, minimal aesthetic with interactive elements
- `context/personal-info.md` — Identifies Tim as a design director (details unfilled)
- `outputs/` — Empty, ready for deliverables
- No existing site files, build tools, or deployment config

### Gaps or Problems Being Addressed

- No current personal website exists
- The old Reform site is from 2013 and represents a specific art project, not a personal/professional presence
- No web project structure (no `src/`, no build pipeline, no deployment)
- Context files are unfilled — the site itself will need to work without detailed strategy docs

---

## Proposed Changes

### Summary of Changes

- Create a single-page placeholder site (`site/`) with modern HTML, CSS, and minimal JS
- Design a clean, typographically strong landing page befitting a design director
- Include name, title, and contact/social links
- Incorporate the Reform generative geometric grid concept as the core visual/interactive element
- Support light/dark mode via `prefers-color-scheme`
- Set up GitHub Pages deployment
- Update CLAUDE.md to document the new `site/` directory

### New Files to Create

| File Path | Purpose |
| --- | --- |
| `site/index.html` | Main placeholder page — single-page, responsive |
| `site/styles/main.css` | Styles for the placeholder page |
| `site/scripts/main.js` | Minimal JS for any interactive/animated elements |
| `site/favicon.ico` | Placeholder favicon (can reuse from reference or generate) |

### Files to Modify

| File Path | Changes |
| --- | --- |
| `CLAUDE.md` | Add `site/` to workspace structure table, document build/deploy notes |

### Files to Delete

None.

---

## Design Decisions

### Key Decisions Made

1. **Single `site/` directory at project root**: Keeps the deployable site separate from workspace tooling (context, plans, etc.). Simple and conventional. No build step needed initially — static files served directly.

2. **No framework or build tooling (yet)**: A placeholder doesn't need React, Astro, or a bundler. Plain HTML/CSS/JS keeps it zero-dependency, fast, and easy to iterate on. A framework can be introduced when the full site is built.

3. **Typographic, minimal design**: Tim's background (Reform, "The Graphic System") shows a preference for geometric minimalism and strong typography. The placeholder should feel considered and restrained — not a generic template.

4. **Subtle generative/interactive accent**: A small animated element (e.g., a shifting geometric grid, subtle color transitions, or responsive shapes) connects back to Tim's design DNA without being the whole page. This distinguishes it from a plain text landing page.

5. **System font stack with a quality web font**: Use a modern system font stack as fallback, with an optional quality sans-serif (e.g., Inter via Google Fonts or a self-hosted option) for refinement.

6. **Dark/neutral palette**: Consistent with the design-forward, portfolio-adjacent tone. Can be light — this is an open question.

### Alternatives Considered

- **Using a static site generator (Astro, 11ty, Hugo)**: Overkill for a single placeholder page. Can be adopted later when expanding to a full portfolio.
- **Reusing the Reform site as-is**: Too dated (jQuery 1.8, Bootstrap 2 era) and represents a specific art project, not a personal/professional page.
- **Deploying just a blank page with name**: Functional but doesn't reflect Tim's capabilities as a design director. Even a placeholder should demonstrate craft.

### Open Questions — RESOLVED

1. **Brand:** Typemachine — carry forward the existing brand identity
2. **Links:** LinkedIn and Email only
3. **Color palette:** Light/dark mode based on system `prefers-color-scheme` setting
4. **Hosting:** GitHub Pages, domain on Namecheap (DNS will point to GitHub Pages)
5. **Generative accent:** Yes — incorporate the Reform concept directly into the placeholder page as an animated/interactive element. Tim will provide Figma designs for the visual direction.

---

## Step-by-Step Tasks

Execute these tasks in order during implementation.

### Step 1: Create the site directory structure

Set up the `site/` directory with the basic file structure.

**Actions:**

- Create `site/` directory
- Create `site/index.html` with semantic HTML5 structure
- Create `site/styles/main.css` with reset and base styles
- Create `site/scripts/main.js` as an empty module (or with minimal animation code)

**Files affected:**

- `site/index.html` (new)
- `site/styles/main.css` (new)
- `site/scripts/main.js` (new)

---

### Step 2: Build the HTML structure

Create a minimal, semantic page with:

- Proper `<head>` with meta tags (charset, viewport, description, Open Graph basics)
- A centered layout with Tim's name, title ("Design Director"), and a brief tagline or status line (e.g., "New site coming soon")
- A links/contact section with placeholder social/email links
- Clean, accessible markup

**Content structure:**
```
[Typemachine logotype/brand]
[Tim Drabandt — Design Director]
[Reform generative grid as hero/background element]
[Links: LinkedIn | Email]
```

**Actions:**

- Write the full HTML content in `site/index.html`
- Include Open Graph and Twitter Card meta tags with placeholder values
- Add a `<noscript>` fallback if JS is used for animation

**Files affected:**

- `site/index.html`

---

### Step 3: Design the CSS

Create a polished, responsive stylesheet. Key elements:

- CSS custom properties for colors, spacing, typography
- Modern CSS reset (minimal)
- Centered vertical/horizontal layout using flexbox or grid
- Typography: clean sans-serif, generous sizing, careful letter-spacing
- Responsive: looks good from 320px to ultrawide
- Subtle transitions and hover states on links
- Optional: a background animation or geometric accent via CSS (grid lines, subtle gradients, or shapes)

**Design tokens (starting point — dual theme):**
```css
/* Light mode (default) */
--color-bg: #f5f5f5;
--color-text: #1a1a1a;
--color-text-muted: #666;
--color-accent: #333;

/* Dark mode (via prefers-color-scheme: dark) */
--color-bg: #0a0a0a;
--color-text: #f0f0f0;
--color-text-muted: #888;
--color-accent: #e0e0e0;

--font-primary: system-ui, -apple-system, sans-serif;
--font-size-name: clamp(2rem, 5vw, 4rem);
--font-size-role: clamp(1rem, 2vw, 1.5rem);
```

**Note:** Final visual direction will come from Tim's Figma designs. These tokens are a starting point.

**Actions:**

- Write the full CSS in `site/styles/main.css`
- Ensure it works without JS
- Test mentally against common breakpoints (mobile, tablet, desktop)

**Files affected:**

- `site/styles/main.css`

---

### Step 4: Implement Reform generative grid

Bring the Reform concept into the page as a core interactive/animated element. Reference the original in `reference/build-1107/` for the geometric grid system (4x4 grid, geometric shapes, color compositions).

Modern reimplementation using Canvas API or SVG — no jQuery/Bootstrap dependencies.

**Actions:**

- Study the original Reform tile system in `reference/build-1107/javascripts/application.js` and `colors.js`
- Reimplement the generative grid using modern Canvas API or SVG
- Ensure it respects light/dark mode color schemes
- Match the visual direction from Tim's Figma designs
- Ensure graceful degradation (page works fully without JS)

**Files affected:**

- `site/scripts/main.js`
- `site/index.html` (add canvas/container if needed)
- `site/styles/main.css` (add canvas positioning styles if needed)

---

### Step 5: Add favicon

Either reuse the existing favicon from `reference/build-1107/images/global/favicon.ico` or create a simple new one.

**Actions:**

- Copy or create favicon in `site/`
- Reference it in `index.html` `<head>`

**Files affected:**

- `site/favicon.ico` (new or copied)
- `site/index.html`

---

### Step 6: Update CLAUDE.md

Document the new `site/` directory in the workspace structure.

**Actions:**

- Add `site/` to the workspace structure table with description: "Deployable personal website files"
- Add a brief note about how to preview locally (e.g., `python3 -m http.server` from `site/`)

**Files affected:**

- `CLAUDE.md`

---

### Step 7: Set up GitHub Pages deployment

Initialize a git repo (if needed) and configure for GitHub Pages.

**Actions:**

- Initialize git repo in the project root
- Create a `.github/workflows/deploy.yml` or configure GitHub Pages to serve from `site/` directory
- Add a `.gitignore` for OS files (.DS_Store, etc.)
- Document Namecheap DNS setup steps (CNAME/A records pointing to GitHub Pages)
- Create `site/CNAME` file with the custom domain

**Files affected:**

- `.gitignore` (new)
- `.github/workflows/deploy.yml` (new, if using Actions) or repo settings
- `site/CNAME` (new)

---

### Step 8: Local testing and validation

Verify everything works.

**Actions:**

- Open `site/index.html` in a browser (or serve via local server)
- Check responsive behavior at multiple widths
- Validate HTML (no errors)
- Check that all links point somewhere reasonable (even if placeholder)
- Verify page loads fast and feels polished

**Files affected:**

- None (testing only)

---

## Connections & Dependencies

### Files That Reference This Area

- `CLAUDE.md` — workspace structure section needs updating
- Future `/deploy` commands or scripts may reference `site/`

### Updates Needed for Consistency

- `CLAUDE.md` workspace structure table
- `context/personal-info.md` could be updated with decisions made during implementation (brand name, links, etc.)

### Impact on Existing Workflows

- Minimal — this adds a new `site/` directory without changing existing workspace structure
- Future plans for the full site will build on this foundation
- The `reference/build-1107/` directory remains as historical reference

---

## Validation Checklist

- [ ] `site/index.html` loads in a browser with no errors
- [ ] Page is responsive across mobile, tablet, and desktop widths
- [ ] Tim's name and title are clearly displayed
- [ ] Contact/social links are present (even if placeholder values)
- [ ] Page passes basic HTML validation
- [ ] CSS loads and renders correctly (no flash of unstyled content)
- [ ] CLAUDE.md updated with `site/` directory documentation
- [ ] Page looks intentional and design-director-quality (not a generic template)

---

## Success Criteria

The implementation is complete when:

1. A polished, single-page placeholder site exists in `site/` that can be opened in any browser
2. The page communicates Tim Drabandt's name, role, and provides a way to reach him
3. The design reflects the taste and intentionality of a design director's personal site
4. CLAUDE.md is updated to reflect the new directory
5. The structure is ready for future expansion (full portfolio, case studies, etc.)

---

## Notes

- The old Reform site (reference/build-1107) is valuable as design DNA reference — geometric, minimal, interactive. The placeholder should share that sensibility without copying it.
- Once open questions are resolved (branding, links, palette, hosting), implementation can proceed quickly — this is a small site with big design impact.
- Future phases could include: portfolio/case study pages, a blog, CMS integration, deploy pipeline, custom domain setup.
- Consider whether the Gibson font from the old site should carry forward or if a fresh typographic choice signals a new chapter.
- **Waiting on Figma designs from Tim** — implementation of the visual direction and Reform grid integration should follow those designs closely.
- GitHub Pages custom domain setup requires DNS changes in Namecheap (A records → GitHub IPs, CNAME for www).
