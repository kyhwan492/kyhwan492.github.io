# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Static personal website served at `kyhwan492.github.io` via GitHub Pages. Intentionally **build-free**: no bundler, no package manager, no dependencies. The site is three hand-written files at the repository root plus `.nojekyll` (which disables Jekyll so files are served as-is).

## Development

There is no build, lint, or test step. To preview locally, open `index.html` directly in a browser, or serve the root with any static server, e.g.:

```
python3 -m http.server 8000
```

Deploy by pushing to the default branch (`main`) — GitHub Pages serves the repo root automatically.

## Architecture

The site is **visual-first** (diagram, stat band, logo wall, bar graph, metrics table) rather than prose-heavy — that was a deliberate redesign. Keep new content in that mode.

- `index.html` — single page, semantic `<section>` blocks (`#system`, `#work`, `#stack`, `#impact`, `#contact`) with anchor nav. Every translatable string carries `data-i18n="<key>"`; the hardcoded text is the English fallback. Signature visuals: the hero **stat band**, the inline **SVG architecture diagram** in `#system` (themed via CSS classes `d-node`/`d-accent`/`d-teal`/`d-store`/`d-edges`), and the **logo wall** in `#stack`.
- Tech **logos** load from external CDNs: Simple Icons (`https://cdn.simpleicons.org/<slug>`) for most, Devicon (jsdelivr) for AWS + DynamoDB (not on Simple Icons). Each `.tech img` sits on a white tile so brand colors stay legible in both themes. If adding a tech, verify the slug returns 200 first.
- `styles.css` — CSS custom properties. **Light is the default** (`:root`); `[data-theme="dark"]` overrides the same tokens. Accents: `--signal` (amber) primary, `--teal` secondary. Breakpoints `880px` and `680px`. Respects `prefers-reduced-motion`.
- `script.js` — vanilla JS. Holds the **`I18N` dictionary** (`en`/`ko`) plus `applyLang`/`applyTheme` (persisted in `localStorage`; theme defaults light, language auto-selects `ko` for Korean browsers), toggle handlers, scroll-progress bar, scroll-reveal (`IntersectionObserver` → `.is-visible`, one-shot), active-section nav highlighting, footer year.

## i18n scope rule

Translate prose only — headings, captions, labels. **Tech names, chip labels, and diagram node text stay language-neutral** (Kotlin, OAuth2, Redis queue, etc.), so they have no `data-i18n` and read the same in both languages. This keeps the dictionary small.

## Conventions

- **i18n is the contract:** every visible string needs a `data-i18n` key present in BOTH `en` and `ko` in `script.js`. Keys must stay in sync across `index.html`, `I18N.en`, and `I18N.ko` — mismatches leave text untranslated. Verify with: `grep -oE 'data-i18n="[^"]+"' index.html | sort -u` against the dictionary keys (all three sets must match exactly).
- Scroll-reveal is opt-in per element via the `reveal` class. Note: below-the-fold `.reveal` sections render at `opacity:0` until scrolled into view, so full-page screenshots from the top look blank — force `.is-visible` via JS before capturing.
- Project/contact content is **real** (sourced from the user's `../../Career/PROFILE.md`). Keep claims accurate — e.g. the PQC-KEM patent is *filed*, not issued.
- Fonts load via the Google Fonts `<link>`: Bricolage Grotesque (display), IBM Plex Sans (body), IBM Plex Mono (labels/data). No self-hosted assets.
