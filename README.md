# K. Madhavee Lekhya — Portfolio

A React + TypeScript portfolio built with Vite. The visual system, layouts, animation patterns, responsive navigation, playground framework, skill-logo cards and engineering-note layout are adapted from the supplied reference portfolio source. The original skill SVG icon collection is included in `public/images/skills/`.

## Run locally

Requirements: Node.js 22+ and npm.

```bash
cd lekhya-portfolio
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

The static production site is generated in `dist/`.

## Deploy to GitHub Pages

The repository workflow builds `dist/` and publishes it to GitHub Pages. In GitHub repository settings, set Pages source to **GitHub Actions**.

## Content

- `src/staticData.ts` contains profile, education and skills data.
- `src/App.tsx` contains the React sections and interactive components.
- `src/style.css` contains the reference design's visual system and responsive rules.
- `public/images/skills/` contains the reference skill icon assets.

## Skills and accuracy

The skills list is drawn from topics, programming languages, tools and coursework discussed in the user's previous conversations. It is not a claim that every item represents professional proficiency. The owner should adjust the list as skills mature.

Projects, experience, measurable achievements, resume and public contact details remain unpopulated until verified details are supplied. Do not attribute the original reference owner's projects, metrics, photographs or resume to this portfolio.
