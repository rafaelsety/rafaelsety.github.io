# AGENTS.md

Guide and context for AI agents working on this personal website repository.

---

## 1. Project Overview

- **Goal:** Personal portfolio website that authentically reflects the owner's engineering (SRE/DevOps/Cloud) and creative (sketching/doodling) identity, without generic template slop or broken placeholders.
- **Stack (`main`):** React 18 + Vite 5 + plain CSS.
- **Local Dev:** Docker / Docker Compose (`Dockerfile`, `docker-compose.yaml`) serving Vite on port `5173`.
- **Production Deployment:** Free GitHub Pages via `.github/workflows/deploy.yml` on push to `main` (builds `./dist` and deploys with `actions/deploy-pages@v4`).

---

## 2. Repository & Documentation Structure

- `src/` — React application source (`App.jsx`, `main.jsx`, `styles/global.css`, `components/*`).
- `docs/` — **Public, non-sensitive** technical documentation (`architecture.md`, `branch-analysis.md`).
- `local/` — **Gitignored** (`/local` in `.gitignore`). Put any sensitive info, personal contact notes, private drafts, or local AI guides in `local/docs/`. Never commit or leak `local/` contents into tracked files unless the user explicitly asks.
- `legacy` branch — Original static BootstrapMade "Laura" template site. Keep as historical/asset reference (contains custom drawn avatar assets under `assets/img/`).

---

## 3. Rules for AI Agents

1. **Privacy First:** Never place private emails, phone numbers, addresses, tokens, or personal notes in `docs/` or public files without explicit user approval. Store sensitive/personal reference docs in `local/docs/`.
2. **No Slop or Placeholders:** Do not ship dummy project cards (`Project Name 1`), dead anchor links, missing asset paths (`/cv-rafael.pdf`, `/vite.svg`), or artificial loading delays.
3. **Design Consistency:** Keep typography, color tokens, spacing, and voice cohesive across all sections. Do not mix conflicting templates or leave unused CSS/imports behind.
4. **GitHub Pages Compatibility:** Keep the site 100% static-buildable (`npm run build` -> `dist/`). Do not introduce server-side runtime dependencies that break GitHub Pages.
5. **Docker Compatibility:** Ensure changes work inside the Docker dev container (`docker compose up`) with Vite polling enabled (`CHOKIDAR_USEPOLLING=true`, `host: true`, port `5173`).

---

## 4. Common Commands & Verification

```bash
# Local development with Docker Compose
docker compose up -d --build

# Check running container and logs
docker compose ps
docker compose logs --tail=50

# Verify HTTP response locally
curl -I http://localhost:5173

# Production build check (matches GitHub Pages workflow)
docker compose exec web npm run build
```

When verifying, follow `verify-and-stop`: run focused checks, report exact commands and results, and stop once acceptance criteria are proven.

