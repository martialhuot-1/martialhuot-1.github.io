# Martial Huot — Portfolio Website

Zero-dependency, bilingual (EN / FR) personal portfolio built with plain HTML, CSS, and vanilla JavaScript. Designed to load fast, look sharp on desktop and mobile, and deploy directly to **GitHub Pages** with no build step.

## Preview Locally

Double-click `index.html` to open it in any browser.

## Deploy Free on GitHub Pages (`martialhuot-1.github.io`)

1. On GitHub, create a **public** repository named **`martialhuot-1.github.io`** (must match your exact username).
2. Upload all files and folders from this directory (`index.html`, `styles.css`, `script.js`, `.nojekyll`, `assets/`, `README.md`) to the `main` branch.
3. In the repository, go to **Settings → Pages**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` / `/ (root)`
   - Click **Save**.
4. Wait ~1 minute. Your site will be live at **`https://martialhuot-1.github.io`**.

*(Later, you can also attach a custom domain like `martialhuot.fr` or `martialhuot.dev` in Settings → Pages.)*

## Connect the Contact Form (Formspree — Free Tier)

1. Sign up at [formspree.io](https://formspree.io/) with the email address where you want to receive recruiter messages (it stays **hidden** from the website code).
2. Click **New Form**, name it e.g. `Portfolio Contact`, and copy the generated endpoint URL (looks like `https://formspree.io/f/xxxxxxxx`).
3. Open `script.js`, paste that URL into `SITE_CONFIG.formspreeEndpoint`, and push the update to GitHub.

*(Optional: in Formspree's form settings, enable domain restriction for `martialhuot-1.github.io` and verify the built-in spam filter.)*

## Files

- `index.html` — Semantic page structure, metadata, and accessible modals.
- `styles.css` — Responsive dark ocean theme matching your redesigned CV (`#065A82`).
- `script.js` — `SITE_CONFIG`, full EN/FR translations (`I18N`), project case-study data (`PROJECTS`), modal, and subtle hero canvas.
- `assets/martial-huot.jpg` — Cropped square portrait photo used in the profile snapshot card.
- `assets/favicon.svg` — Site icon (`MH`).
- `assets/og-card.svg` — Social preview graphic.
- `.nojekyll` — Tells GitHub Pages to serve the static files directly as-is.

## How to Update Later

- **Links:** edit `SITE_CONFIG` at the top of `script.js` (and the static fallback `href` attributes in `index.html`).
- **Exact months / contract types / roles:** edit the experience text in both `index.html` and `I18N` inside `script.js`.
- **Add a GitHub repo or screenshot to a project:** add an entry to `PROJECTS[id].links` in `script.js`.
- **Add a downloadable CV PDF:** place `CV_Martial_Huot.pdf` inside `assets/` and add a link button in the hero or contact section.
