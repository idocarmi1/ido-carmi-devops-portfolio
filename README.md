# Ido Carmi — Infrastructure & DevOps Portfolio

[Visit the live portfolio](https://ido-carmi-devops-portfolio.vercel.app/)

A bilingual portfolio connecting previous NOC and infrastructure experience at Pelephone with hands-on DevOps, DevSecOps, and automation projects. The responsive navy design helps recruiters scan professional experience, technical skills, and verified project work.

## Features

- Six pages: Home (`/`), About (`/about`), Skills (`/skills`), Experience (`/experience`), Projects (`/projects`), and Contact (`/contact`).
- Always-visible **English / עברית** selector on desktop and mobile. English is the first-visit default; the choice persists in localStorage after refresh. Switching language preserves the current page.
- Hebrew translations, HTML `lang` and `dir`, RTL layouts, translated accessibility labels, keyboard navigation, and reduced-motion support. Technology and repository names remain in English.
- Nine public repository cards, with DevSecOps first and verified demos where available. The empty Apartment Budget repository is explicitly labeled; no implementation or stack is claimed.
- Separate professional experience, project practice, and learning skills.
- English and Hebrew resume downloads. Home selects the current language; Contact offers both files.

## Technologies and architecture

React 19, Vite 7, JavaScript, and responsive CSS. This is a static frontend with no backend, API credentials, or runtime GitHub dependency.

- `src/App.jsx`: routes, browser history, navigation, and shared layout.
- `src/components/`: page content and reusable UI.
- `src/i18n/LanguageContext.jsx`: language preference and document direction.
- `src/i18n/he.json`: Hebrew UI translations keyed by English source text.
- `src/data/projectCatalog.js`: local project inventory, bilingual descriptions, verified technologies, and links.
- `src/data/skills.js`: grouped skills and experience levels.
- `src/styles.css`: responsive visual design and RTL rules.
- `public/resume/Ido-Carmi-Resume.pdf`: original English resume.
- `public/resume/Ido-Carmi-Resume-Hebrew.pdf`: supplied Hebrew resume.
- `vercel.json`: SPA rewrites for direct access and refresh on the six public routes.

## Install and run locally

Use Node.js 20.19+ or 22.12+ with npm. No environment variables are required.

```powershell
npm ci
npm run dev -- --host 127.0.0.1 --port 5174
```

Open [the local site](http://127.0.0.1:5174/).

## Build and preview

```powershell
npm run build
npm run preview -- --host 127.0.0.1 --port 4173
```

The build writes static files to `dist/`. Open [the production preview](http://127.0.0.1:4173/). These commands do not deploy the site.

## Maintain the project catalog

Edit `src/data/projectCatalog.js`. Array order is display order. Add one object per product, combining source and demo links on the same card:

```javascript
{
  id: "repository-name",
  name: "Project Name",
  status: "Portfolio project",
  description: {
    en: "A short, evidence-based English description.",
    he: "תיאור קצר בעברית המבוסס על המימוש במאגר.",
  },
  tech: ["React", "Vite"],
  repo: "https://github.com/idocarmi1/repository-name",
  // Add demo only after verifying a public, working URL.
}
```

Verify the public repository, source, dependencies, and README before describing capabilities or technologies. Label simulations, prototypes, and empty repositories honestly. Add a matching Hebrew translation in `src/i18n/he.json` for any new status text. Project descriptions must include both languages. Do not add private repositories or credentials. The catalog works even when GitHub is unavailable.

See [the inventory review](docs/bilingual-project-review.md) for evidence and inclusion decisions. No public repository was omitted from the reviewed inventory.

## Deploy to the existing Vercel project

The existing `ido-carmi-devops-portfolio` Vercel project is connected to this GitHub repository. Push an approved commit to `main`, then wait for the Vercel deployment status on that commit to complete.

Project build settings:

- Framework: Vite
- Install command: `npm ci`
- Build command: `npm run build`
- Output directory: `dist`
- Production branch: `main`

If automatic deployment is disabled, open the existing project's Vercel dashboard and deploy the same approved `main` commit. Do not create another project. `vercel.json` serves `index.html` for application routes while PDF and image assets retain their own URLs.

After deployment, check the live home page, direct `/projects` access, both languages, language persistence after refresh, the mobile menu, and both resume downloads.

## Validation

Run `npm run build`, then check Home and Projects at desktop and mobile widths in both languages. Confirm keyboard navigation, route preservation on language changes, English on a first visit, Hebrew RTL, persistent language selection after refresh, and both PDF downloads. Browser viewport checks simulate mobile sizes; they do not replace physical-device testing.
