# Aswanth P — Cybersecurity & Technical Portfolio

A responsive, single-page cybersecurity and technical portfolio website built with semantic HTML5, custom CSS, and lightweight vanilla JavaScript. Designed with a minimalist technical-editorial aesthetic and zero build dependencies for direct deployment on GitHub Pages.

## Structure

- `index.html` — Semantic HTML5 document containing Hero, Analytical Approach, Interactive Skills & Toolkit Matrix, Projects & Labs, Certifications & Education, and Contact sections.
- `styles.css` — Custom CSS variables, responsive grid layout, studio-hardware typography (`Space Grotesk`, `Inter`, `JetBrains Mono`), and subtle micro-interactions.
- `script.js` — Mobile navigation drawer, scroll-aware section tracking, category & keyword filtering for the skills matrix, and one-click email copying.
- `.gitignore` — Excludes OS, editor, and temporary files.

## Viewing Locally

Because there is no build step, you can preview the site directly:

1. **Open directly:** Double-click `index.html` or open it in any modern web browser.
2. **Or serve locally (recommended):**
   ```bash
   # Using Python 3
   python -m http.server 8000
   ```
   Then visit `http://localhost:8000` in your browser.

## Deploying to GitHub Pages

1. Create a new repository on [GitHub](https://github.com) (for a personal site, name it `<username>.github.io`, e.g., `aswanthheyy.github.io`, or use any project repository name).
2. Add the remote and push this repository:
   ```bash
   git add .
   git commit -m "Initial portfolio release"
   git branch -M main
   git remote add origin https://github.com/<username>/<repo-name>.git
   git push -u origin main
   ```
3. On GitHub, go to **Settings > Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**, select the `main` branch and `/ (root)` folder, and click **Save**.
5. Your site will be published at `https://<username>.github.io/` (or `https://<username>.github.io/<repo-name>/`).
