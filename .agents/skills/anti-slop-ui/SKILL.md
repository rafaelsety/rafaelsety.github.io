---
name: anti-slop-ui
description: Project-specific visual design and anti-AI-slop rules for this personal website. Use whenever creating, refactoring, or styling pages, sections, or CSS in this repository.
---

# Anti-Slop UI Skill (Carnivel Personal Website)

Use this skill for all UI, layout, typography, and CSS work in this project. Its goal is to keep the site authentic to the owner's engineering (SRE/DevOps/Cloud) and creative (sketching/doodling) identity, driven by visual references rather than generic AI-generated templates.

## 1. Visual-Reference-First Workflow

1. Check `local/references/` (screenshots, Stitch exports, Pencil.dev exports) before designing or refactoring a section.
2. Match the **layout rhythm, whitespace, typography hierarchy, and contrast** of the provided reference—do not invent a generic SaaS landing page layout.
3. If no reference exists for a section, follow the existing design tokens in `src/styles/` and keep the layout minimal and restrained.

## 2. Hard Bans (Zero AI Slop)

Never introduce any of the following unless explicitly requested in a reference:
- Generic purple/indigo/cyan gradients, glowing neon borders, or gratuitous glassmorphism (`backdrop-filter: blur`) cards.
- 3-column "feature icon boxes" with generic marketing copy or filler badges ("99.9% Uptime", "Fast & Modern", "Passionate Developer").
- Dummy content, placeholder cards (`Project Name 1`), lorem ipsum, dead `#` links, or missing asset paths.
- Artificial loading screens, fake terminal typing animations, or excessive hover bounce/scale animations.
- Stock-photo hero backgrounds or unrequested icon packs that clash with the owner's hand-drawn/sketch aesthetic.
- Inline hardcoded hex colors or magic spacing numbers when a CSS variable token should be used.

## 3. Design System Discipline

- **Single source of truth for styling:** Put palette, font families, type scale, spacing scale, and radii in `src/styles/tokens.css` (or the project's shared CSS variables).
- **Separate data from presentation:** Keep personal copy, links, and project entries in `src/data/` so components (`src/components/*`) can be redesigned without losing real content.
- **Typography & hierarchy:** Use clear size/weight contrast between headings, body, and metadata. Limit to 1–2 intentional font families.
- **Restraint:** Prefer strong alignment, whitespace, and crisp borders/rules over heavy drop shadows and decorative clutter.
- **Responsive by default:** Every refactored section must hold together cleanly on both desktop and mobile viewports without horizontal overflow.

## 4. Verification Checklist (Before Finishing a UI Edit)

1. Confirm no unused CSS, dead imports, or placeholder text were introduced.
2. Check that the production static build succeeds (`npm run build`) for GitHub Pages compatibility.
3. Visually verify the rendered page on `http://localhost:5173` (desktop + mobile) against the target reference when available.

