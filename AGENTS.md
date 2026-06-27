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

This is raw HTML/CSS/JS. No `package.json`, no bundler, no CI, no README. Deploy by pushing to the default branch — GitHub Pages serves the root automatically.

## Key conventions

- Accent color: `#2c3fef`
- Profile image: `src/images/linkedin-profile.jpg` (used as `<img>` with `class="profile-img"`, circular via CSS `border-radius: 50%`)
- CV: `/src/documents/CV_yunus_emre_kartal.pdf` — referenced 3× in `index.html` (nav download, about section button, footer link)
- Scroll-to-top button (`#btnScrollToTop`), visibility toggled by `src/js/up.js`
- Nav icons: GitHub → LinkedIn → CV download (3 siblings)
- `404.html` nav links use `/#experience` (root-relative); `index.html` uses `#experience`

## Accessibility

- Decorative SVGs (nav icons, contact bar icons) should have `aria-hidden="true"`
- Don't use `role="link"` on `<a>` tags — it's redundant and creates screen reader noise
- No visible focus indicators in CSS — consider adding `:focus-visible` styles
- Profile `<img>` has descriptive `alt`; cert SVG icons have no alt text (decorative)

## Assets

| Directory | Contents |
|-----------|----------|
| `src/images/` | `tabicon.svg`, `linkedin-profile.jpg` |
| `src/documents/` | CV PDF |
| `icons/` | 2 PWA manifest icons (192, 512) |

## Deployment

GitHub Pages auto-deploys from the default branch. Verify at https://kartaly-e.github.io/ after push.
