# Sagar Bhosale — Personal Portfolio
<<<<<<< HEAD
=======

Minimalist, zero-build single-page portfolio built with semantic HTML, CSS custom properties (Light & Dark modes), and vanilla JavaScript.

## Contents
- `index.html` — Single-page layout, accessible markup, and meta tags
- `styles.css` — Light/Dark theme tokens, glassmorphism, responsive layout
- `app.js` — Damped harmonic spring engine and 3 original interactive prototypes
- `favicon.svg` — Minimal monogram favicon
- `Sagar_Bhosale_Resume.pdf` — Self-contained resume PDF linked from hero and footer
- `.nojekyll` — Ensures GitHub Pages serves static files cleanly

## Local Preview
```bash
python3 -m http.server 4173 --directory .
```
Open `http://localhost:4173`.

## Free Deployment Options

### 1. GitHub Pages
1. Push the contents of `portfolio/` to a GitHub repo (e.g., `username.github.io` or a repo subdirectory/branch).
2. Go to **Settings → Pages → Build and deployment**.
3. Select **Deploy from a branch** → choose `main` and `/` (root), then save.

### 2. Cloudflare Pages
1. Push to GitHub/GitLab (or use Direct Upload via **Workers & Pages → Create → Pages → Upload assets** and drop `portfolio/`).
2. If connected to Git, set **Root directory** to `portfolio`, leave **Build command** blank, and set **Build output directory** to `/`.

### 3. Vercel
1. Import the repo in Vercel (or run `npx vercel` inside `portfolio/`).
2. Set **Framework Preset** to `Other`, **Root Directory** to `portfolio`, and leave **Build Command** empty.
3. Deploy.
>>>>>>> b70bf80 (Initial portfolio release)
