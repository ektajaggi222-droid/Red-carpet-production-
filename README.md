# Red Carpet Production Worldwide — deploy guide

This is a Vite + React project. Everything's ready to go — no build config needed, Vercel auto-detects Vite.

## Option A — Vercel dashboard (easiest, no terminal needed)

1. Go to https://vercel.com/new
2. Choose "Deploy" via drag-and-drop, or click "Browse" and select this whole folder
3. Vercel will auto-detect the Vite framework — just confirm and click Deploy
4. Done. You'll get a live URL in under a minute.

## Option B — Vercel CLI

If you have Node.js installed:

```bash
npm install -g vercel
cd red-carpet-production
vercel
```

Follow the prompts (log in, confirm project settings — defaults are correct), then:

```bash
vercel --prod
```
to push it live.

## Option C — GitHub + Vercel (if you want ongoing auto-deploys)

1. Push this folder to a new GitHub repo
2. In Vercel, go to "New Project" → "Import Git Repository" → select the repo
3. Vercel auto-detects Vite, click Deploy
4. Every future push to the repo will auto-deploy

## What's inside

- `src/App.jsx` — the entire site, one component
- `public/` — all real image assets (logo, hero photo, gallery photos, client logos, press logos) as actual files, not embedded base64 — keeps the bundle small (~170KB of images total)
- Standard Vite + React scaffold, nothing exotic

## Local preview before deploying (optional)

```bash
npm install
npm run dev
```
Opens at http://localhost:5173
