# Omar Adhan — Portfolio

A single-page portfolio for **Omar Adhan** — business & data analyst and visual designer based in Sokcho, South Korea.

## Stack

Plain **HTML + CSS + JavaScript**. No build step, no framework, no dependencies.

## Pages / structure

- `index.html` — the whole site (single page)
- `styles/portfolio.css` — one stylesheet (light & dark themes)
- `scripts/portfolio.js` — one script (theme, EN/KR language toggle, rendering, interactions)
- `assets/` — downloadable resumes (English PDF, Korean PDF)

## Run locally

```bash
python3 -m http.server 8080
# or
npx serve .
```

Then open <http://localhost:8080/>. (Serve over HTTP — ES modules and the resume `download` attribute need a real server, not `file://`.)

## Features

- Light / dark theme toggle (saved to `localStorage`, respects system preference)
- English ↔ 한국어 language toggle
- Resume download buttons (English & Korean PDF)
- Sticky glass navigation with scroll-spy + mobile menu
- Scroll-reveal animations, reading progress bar, back-to-top
- Design gallery with a lightbox
- Copy-to-clipboard contact details
- Responsive and accessible (skip link, keyboard support)
