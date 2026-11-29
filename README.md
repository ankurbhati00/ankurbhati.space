# Ankur Bhati — Portfolio

Personal portfolio built with Next.js (App Router), TypeScript, Tailwind CSS v4, Motion and Lucide icons. All content is static and lives in one file.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Updating content

Everything on the site is driven by [`data/portfolio.ts`](data/portfolio.ts): profile, social links, navigation, experience, projects, skills and education. The types live in [`data/types.ts`](data/types.ts). The UI components only read from this file, so a resume update rarely touches a component.

The layout is deliberately minimal: one reading column, one line per experience highlight and one sentence per project. Keep new content to that length.

The "years of experience" figure is computed from `careerStart` at build time and rounded to the nearest whole year (shown as "~3 years").

## Deployment

Set `NEXT_PUBLIC_SITE_URL` to the public domain (see `.env.example`) so Open Graph metadata, `sitemap.xml` and `robots.txt` use absolute URLs.

```bash
npm run build
npm start
```

## Scripts

| Command         | What it does                     |
| --------------- | -------------------------------- |
| `npm run dev`   | Start the dev server             |
| `npm run build` | Production build (type-checked)  |
| `npm run lint`  | ESLint                           |
| `npm start`     | Serve the production build       |

## Structure

```
app/          routes, layout, metadata, Open Graph image
components/   layout, sections, motion helper, shared primitives
data/         portfolio content and types
lib/          small utilities (dates, site URL, class merging)
```
