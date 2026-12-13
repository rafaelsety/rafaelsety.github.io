# Architecture & File Inventory

This document describes the technical architecture, local Docker workflow, GitHub Pages deployment pipeline, and complete file/page inventory for both the `main` and `legacy` branches.

> **Privacy note:** Personal contact details, social handles, and private profile notes are stored separately in gitignored `local/docs/`.

---

## 1. Runtime & Deployment Model

- **Local Development:** Docker + Docker Compose (`Dockerfile`, `docker-compose.yaml`) running `node:20-slim` with Vite dev server on port `5173` (`CHOKIDAR_USEPOLLING=true` for container file watching).
- **Production Hosting:** Free GitHub Pages deployed automatically on push to `main` via `.github/workflows/deploy.yml` (`npm install` -> `npm run build` -> upload `./dist` -> `actions/deploy-pages@v4`).
- **Repository Target:** User/organization root site (`<user>.github.io`), so Vite's default `base: '/'` works for root-domain deployment.

---

## 2. `main` Branch Inventory (React + Vite)

Single-page React 18 application bundled with Vite 5.

### Root & Configuration
| File | Purpose |
| :--- | :--- |
| `index.html` | HTML entry point; loads `/src/main.jsx` and references `/vite.svg` (missing) |
| `package.json` | React 18.3.1, React DOM 18.3.1, Vite 5.4.1, ESLint 9.9.0 |
| `vite.config.js` | React plugin, dev server `host: true`, `port: 5173`, polling watcher |
| `Dockerfile` | `node:20-slim` container running `npm run dev -- --host` on port `5173` |
| `docker-compose.yaml` | Maps `5173:5173`, mounts `.:/app`, anonymous volume `/app/node_modules` |
| `.github/workflows/deploy.yml` | GitHub Actions build & deploy workflow for GitHub Pages |
| `.gitignore` | Currently only ignores `/local` (does not ignore `node_modules/` or `dist/`) |
| `dist/` | Committed production build artifacts (`index.html`, JS, CSS) |

### Application Source (`src/`)
| File | Role / Section |
| :--- | :--- |
| `src/main.jsx` | Mounts `<App />` into `#root`, imports `global.css`, logs debug message |
| `src/App.jsx` | Manages 1500ms simulated `<Loader />` and renders page sections in order |
| `src/styles/global.css` | Google Fonts (`DM Serif Display`, `Outfit`), CSS custom properties, `.sticker`, `.container` |
| `src/components/Loader.jsx` / `.css` | Full-screen 1.5s splash screen ("Doodling...") |
| `src/components/Navbar.jsx` / `.css` | Top navigation bar with brand logo and 4 anchor links (`#about`, `#projects`, `#hobby`, `#games`) |
| `src/components/Hero.jsx` / `.css` | Intro headline, achievement sticker badges, summary, and CTA buttons (`#work`, `#contact`) |
| `src/components/About.jsx` / `.css` | `#about` section with bio paragraphs and resume download link (`/cv-rafael.pdf`) |
| `src/components/Work.jsx` / `.css` | `#work` section rendering a 3-card project grid from an inline `projects` array |
| `src/components/Hobby.jsx` / `.css` | `#hobby` section with a placeholder "Sketch Gallery Coming Soon" box |
| `src/components/Contact.jsx` / `.css` | `#contact` section with social buttons, email link, and compact footer |

---

## 3. `legacy` Branch Inventory (Static Bootstrap Template)

Static HTML/CSS/JS site based on the **BootstrapMade "Laura"** template (`Readme.txt`).

### Pages
| File | Purpose |
| :--- | :--- |
| `index.html` | Main single-page site: fixed transparent navbar (`#home`, `#about`, `#portfolio`), profile card hero, "ABOUT ME" section, Isotope-filtered "WORK" gallery (9 Pinterest image links), and social footer |
| `portfolio-details.html` | Template detail page linked from portfolio cards (unmodified template structure) |
| `inner-page.html` | Generic template inner page (unused) |
| `copyan.html` | Working copy/backup HTML file (254 lines) |

### Styles, Scripts & Assets
| Path | Purpose |
| :--- | :--- |
| `mycss.css` | Custom overrides for profile spacing, `.padingan`, `.txt-justify`, and mobile breakpoints |
| `assets/css/style.css` | Base BootstrapMade Laura stylesheet |
| `assets/js/main.js` | Template interactivity (scrollto, mobile nav, Isotope filter, GLightbox, Swiper) |
| `assets/img/` | Custom avatar/favicon graphics (`bubble-head-fix.png`, `head-tr-fix-sml.png`, `me.jpg`, etc.) plus stock template portfolio/testimonial images |
| `assets/vendor/` | Vendored Bootstrap 5, Bootstrap Icons, Boxicons, GLightbox, Isotope, PureCounter, Swiper, Waypoints, PHP Email Form |

