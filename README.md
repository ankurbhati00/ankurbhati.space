# Ankur Bhati — Portfolio

Personal portfolio built with Next.js (App Router), TypeScript, Tailwind CSS v4, Motion and Lucide icons. All content is static and lives in one file.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Updating content

Everything on the site is driven by [`data/portfolio.ts`](data/portfolio.ts): profile, social links, navigation, experience, professional projects, the featured personal project, skills, engineering approach and education. The types live in [`data/types.ts`](data/types.ts). The UI components only read from this file, so a resume update rarely touches a component.

The "years of experience" figure is computed from `careerStart` at build time and floored to the nearest half year, so it never overstates.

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
components/   layout, sections, motion helpers, ui primitives
data/         portfolio content and types
hooks/        client hooks
lib/          small utilities (dates, site URL, class merging)
public/       static assets
```
