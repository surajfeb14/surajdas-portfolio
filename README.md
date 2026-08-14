# Suraj Das — Portfolio

A minimal, animated portfolio built with React + Vite, Tailwind CSS v4, and Framer Motion.

## Stack

- **React 19** + **Vite** — fast dev server & build
- **Tailwind CSS v4** (via `@tailwindcss/vite`) — utility styling, theme tokens live in `src/index.css`
- **Framer Motion** — scroll reveals, magnetic buttons, animated background blobs, cursor glow
- **react-icons** — GitHub / LinkedIn / mail icons

Everything is static — no backend, no database, no API routes. The only "dynamic" bits are
client-side animation (scroll-triggered reveals, cursor-follow glow, magnetic buttons).

## Project structure

```
src/
  data/content.js       ← ALL the copy (name, tagline, skills, projects). Edit this file to update content.
  components/
    Nav.jsx              Sticky nav with resume link
    Hero.jsx             Intro, tagline, CTA buttons, social links
    Skills.jsx           Skill groups (from resume)
    Projects.jsx         Project cards
    Footer.jsx           Contact row
    AnimatedBackground.jsx  Slow-drifting gradient blobs + grid
    CursorGlow.jsx        Mouse-follow spotlight (desktop only)
    MagneticButton.jsx    Buttons that pull toward the cursor on hover
public/
  resume.pdf             Downloadable resume (linked from the nav)
```

To update your resume file later, just replace `public/resume.pdf` with a new PDF of the same name.

## Local development

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build -> dist/
npm run preview   # preview the production build locally
```

## Deploying to Cloudflare Pages (free)

Since `sdas.dev` and `surajdas.in` are already managed on Cloudflare, hosting on Cloudflare Pages
means DNS and hosting live in the same account — no cross-provider DNS records to copy over.

### 1. Push the project to GitHub

```bash
cd ~/Documents/code/surajdas-portfolio
git init
git add .
git commit -m "Initial commit: portfolio site"
```

Create a new empty repo at [github.com/new](https://github.com/new) (e.g. `surajdas-portfolio`,
do **not** initialize it with a README since this folder already has one), then:

```bash
git remote add origin https://github.com/surajfeb14/surajdas-portfolio.git
git branch -M main
git push -u origin main
```

### 2. Create the Pages project

1. Log into [dash.cloudflare.com](https://dash.cloudflare.com) — the same account managing your domains.
2. Left sidebar → **Workers & Pages** → **Create application** → **Pages** tab → **Connect to Git**.
3. Authorize Cloudflare's GitHub integration and select the `surajdas-portfolio` repo.

### 3. Build settings

- **Production branch**: `main`
- **Framework preset**: Vite
- **Build command**: `npm run build`
- **Build output directory**: `dist`

Click **Save and Deploy**. First build takes ~1-2 minutes; you'll get a live `*.pages.dev` URL —
open it to sanity-check the deploy before moving on.

### 4. Attach your custom domain

1. In the Pages project → **Custom domains** tab → **Set up a custom domain**.
2. Enter `sdas.dev`. Because the zone is already on Cloudflare, it's auto-detected and activates
   with one click — no manual DNS record to create or proxy-status toggle to worry about.
3. Repeat for `surajdas.in` if you want both live, or set it up as a redirect to `sdas.dev` instead
   of hosting it twice (ask me and I can add a Cloudflare redirect rule for that).
4. SSL is issued automatically, usually within a couple of minutes.

### 5. Future updates

Every `git push` to `main` triggers a new automatic deploy — no redeploy step to remember.

## Notes / things to personalize before sharing

- Project cards in `src/data/content.js` don't currently link anywhere (by design, per your
  request) — if you want them to open a live demo or repo later, add a `link` field back to a
  project object and wire it up in `Projects.jsx`.
- `public/resume.pdf` is your uploaded resume — replace whenever it's updated.
