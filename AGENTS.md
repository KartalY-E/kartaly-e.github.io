# AGENTS.md — kartaly-e.github.io

## What this is

A static single-page PWA portfolio site hosted on GitHub Pages. No build step, no package manager, no framework.

## Entrypoints

- `index.html` — homepage (GitHub Pages root)
- `404.html` — custom 404 error page

CSS lives in external `src/css/main.css` (loaded by both pages). No inline styles.

## PWA

- `manifest.webmanifest` — provides PWA install prompt with icons from `icons/`
- Service worker was removed (never registered — avoid adding one unless registration code is also added to the HTML)

## No build step

This is raw HTML/CSS/JS. No `package.json`, no bundler, no CI, no README. Deploy by pushing to `construction` — GitHub Pages is configured to serve that branch from the repository root.

## Key conventions

- Accent color: `#2c3fef`; bright accent `#7b92ff`; ink background `#080d16`
- Profile image: `src/images/linkedin-profile.jpg` (used as `<img class="profile-img">`, circular via CSS `border-radius: 50%`)
- CV: `/src/documents/CV_yunus_emre_kartal.pdf` — referenced 3× in `index.html` (nav icon, hero button, footer link)
- Scroll-to-top button (`#btnScrollToTop`), visibility toggled by `src/js/up.js`
- `src/js/up.js` also handles sticky nav, reveal animations, footer year and copy-email feedback
- Nav icons: GitHub → LinkedIn → CV download (3 siblings)
- `404.html` nav links use `/#experience`; `index.html` uses `#experience`
- Current role facts: Test Automation Engineer at FPS Finance — Customs and Excise via Cegeka (Nov 2024 – Present); earlier roles at Equans via CTG and FPS Finance — GAPD via CTG

## Accessibility

- Decorative SVGs (nav icons, cert icons) have `aria-hidden="true"`
- Don't use `role="link"` on `<a>` tags — it's redundant and creates screen reader noise
- `:focus-visible` styles are defined in CSS — keep visible focus indicators
- Profile `<img>` has descriptive `alt`; cert SVG icons are decorative

## Assets

| Directory | Contents |
|-----------|----------|
| `src/images/` | `tabicon.svg`, `linkedin-profile.jpg` |
| `src/documents/` | CV PDF |
| `icons/` | 2 PWA manifest icons (192, 512) |

## Deployment

GitHub Pages serves the `construction` branch. Verify at https://kartaly-e.github.io/ after push.
