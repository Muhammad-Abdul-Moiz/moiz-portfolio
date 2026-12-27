# Muhammad Abdul Moiz Portfolio

Personal portfolio and blog of Muhammad Abdul Moiz, Software Engineer working on AI agents, LLM systems, web apps and automation. Open to work.

Built with Next.js, React and TypeScript. Plain CSS in `app/globals.css`, content data in `lib/data.ts`.

## Routes

- `/` home: hero, about and skills, selected work, timeline, contact footer
- `/blog` blog page with live search and trending topics
- `/blog/[slug]` one writing page per project note

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

Production check:

```bash
npm run build
npm run start
```

## Push to GitHub

Create a public repository named `moiz-portfolio` on GitHub, then from this folder:

```bash
git init
git add .
git commit -m "Portfolio site"
git branch -M main
git remote add origin https://github.com/Muhammad-Abdul-Moiz/moiz-portfolio.git
git push -u origin main
```

Or upload the files through the GitHub website with **Add file** then **Upload files**. Do not upload `node_modules` or `.next`; the `.gitignore` already excludes them.

## Deploy on Vercel

1. Go to Vercel, choose **Add New** then **Project**.
2. Import the `moiz-portfolio` GitHub repository.
3. Set the project name to `muhammad-abdul-moiz`.
4. Framework Preset: **Next.js**. Root Directory: `./`. Leave build and output settings at their defaults.
5. Click **Deploy**.

Every later push to `main` redeploys automatically at the same live link.

## Editing content

Projects, blog posts, trending topics, timeline entries and certifications live in `lib/data.ts`. Page sections live in `components/`. Styling lives in `app/globals.css`.
