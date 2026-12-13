# Branch Analysis: `main` vs `legacy`

This analysis compares the `main` and `legacy` branches, catalogs design inconsistencies and broken elements, and outlines what to fix before or during the redesign.

---

## 1. Side-by-Side Comparison

| Dimension | `legacy` Branch | `main` Branch |
| :--- | :--- | :--- |
| **Stack** | Static HTML + Bootstrap 5 + vendored JS libraries | React 18 + Vite 5 + plain CSS |
| **Visual Style** | BootstrapMade "Laura" template; minimal white card + masonry gallery | Neo-brutalist / "Oatside + Gumball" inspired (navy `#0A192F`, yellow `#FFF291`, pastel blue/pink, hard sticker shadows) |
| **Typography** | Bootstrap / template defaults | `DM Serif Display` (headings) + `Outfit` (body) |
| **Tone & Voice** | Casual, candid student voice; emphasizes sketching/drawing | Formal SRE/DevOps engineer persona mixed with playful "Doodling..." loader and stickers |
| **Navigation** | Home (`#home`), About (`#about`), Work (`#portfolio`) | About (`#about`), Projects (`#projects`), Hobby (`#hobby`), Arcade (`#games`) |
| **Portfolio Content** | 9 external Pinterest image URLs with generic `App 1`, `Web 3`, `Card 2` labels | 3 placeholder cards (`Project Name 1..3`) with dummy GitHub URLs |
| **Custom Visual Assets** | Has custom avatar/icon art (`bubble-head-fix.png`, `head-tr-fix-sml.png`) | No `public/` assets; relies on emojis (`🌟`, `🏆`, `💻`, `🎨`, `📄`) |
| **Dev & Deploy** | Direct static files | Docker Compose for local dev + GitHub Actions for GitHub Pages |

---

## 2. Bugs & Inconsistencies Found in `main`

### Broken Navigation & Links
1. **Navbar `#projects` mismatch:** `src/components/Navbar.jsx` links to `#projects`, but `src/components/Work.jsx` uses `id="work"`.
2. **Dead `#games` ("Arcade") link:** `Navbar.jsx` includes an `Arcade` link pointing to `#games`, which does not exist anywhere in `App.jsx`.
3. **Missing resume file:** `src/components/About.jsx` links to `/cv-rafael.pdf`, which does not exist in the repository.
4. **Missing favicon:** `index.html` references `/vite.svg`, which does not exist in `public/`.
5. **Placeholder project cards:** `src/components/Work.jsx` contains template text (`Project Name 1`, `Project Name 2`, `Project Name 3`) and broken links (`https://github.com/rafaelsety/repo-name`, `https://github.com/organization/repo-name`, `#`).

### Code & Hygiene Issues
1. **Self-import bug:** `src/components/Hobby.jsx` line 2 has `import './Hobby.jsx'; // We'll rename this to Hobby.css in the next tool call`.
2. **Debug log in production:** `src/main.jsx` line 1 has `console.log('Main.jsx is loading...');`.
3. **Unused imports:** `src/components/Loader.jsx` imports `useState, useEffect` without using them.
4. **Unused CSS rule:** `src/components/Contact.css` styles `.social-btn.instagram:hover`, but no Instagram button is rendered in `Contact.jsx`.
5. **Artificial 1.5s delay:** `App.jsx` blocks initial content behind a hardcoded `setTimeout(..., 1500)` loader.
6. **Git hygiene:** `.gitignore` only contains `/local`, so `dist/` is committed to git and `node_modules/` could be accidentally staged if installed locally outside Docker.

---

## 3. Design & Identity Disconnect ("Slop" Root Causes)

1. **Persona vs. Aesthetic clash:** `main` mixes a corporate SRE/DevOps resume tone with a playful sticker/doodle visual theme, while `legacy` had a much more authentic personal voice and custom drawn avatar art that was completely dropped in `main`.
2. **Incomplete migration:** Half-finished sections (`Hobby` placeholder box, dummy `Work` cards, leftover `Arcade` nav item) make the site feel generated rather than intentional.
3. **Zero real visual artifacts:** Neither branch showcases real engineering projects or curated local artwork (legacy hotlinked Pinterest URLs; main uses emojis).

---

## 4. Recommendations for the Next Iteration

1. **Unify identity first:** Decide on a single cohesive design system and voice that authentically combines your engineering background and creative/sketching side.
2. **Reuse custom assets from `legacy`:** Port `bubble-head-fix.png` / `head-tr-fix-sml.png` (or updated artwork) into `public/` if they fit the new direction.
3. **Fix repository hygiene:** Expand `.gitignore` to include `node_modules/`, `dist/`, `.env*`, and stop tracking `dist/` since GitHub Actions builds it cleanly on deploy.
4. **Replace all placeholders:** Only ship sections that have real content; remove dead nav anchors and artificial loading delays.

