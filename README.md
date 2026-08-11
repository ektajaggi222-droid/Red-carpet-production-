# Red Carpet Production Worldwide

Marketing site for Red Carpet Production Worldwide — a single-page React app
built with Vite.

## Running locally

```bash
npm install
npm run dev
```

Opens at http://localhost:5173.

```bash
npm run build     # production build into dist/
npm run preview   # serve the built output locally
```

## Layout

```
index.html          page shell, font loading, hero preload
src/main.jsx        React entry point
src/App.jsx         the entire site — one component tree
public/img/         all image assets, served as static files
  logo.png
  hero-carpet.jpg
  clients/          18 client logos (marquee)
  gallery/          8 event photos (coverflow)
  press/            3 press logos
```

`src/App.jsx` holds every section in reading order: hero, event-type marquee,
client marquee, gallery, stats, about, services, process, selected work,
testimonials, press, FAQ, contact, footer. Page copy lives in plain arrays near
the top of the `RedCarpetStage` component (`services`, `stats`, `work`,
`process`, `testimonials`, `gallery`, `faqs`) — edit those to change content
without touching layout.

Styling is inline style objects plus one `<style>` block for keyframes and the
`.label` utility class. There is no CSS framework and no component library.

## Design notes

- **Mobile-first, capped at 480px.** The root container sets `maxWidth: 480`,
  so on desktop the site renders as a centered phone-width column against a
  dark backdrop. This is deliberate in the current design; widening it for
  desktop would mean adding responsive breakpoints per section.
- **Intro sequence.** On load, scrolling is locked for 2.7s while the two
  spotlights switch on and the veil lifts off the carpet photo. See `INTRO_MS`
  in `src/App.jsx`.
- **Motion.** Scroll-driven hero dolly zoom, a runway line with a lit point
  tracking scroll progress, ambient twinkles, and blinking paparazzi flashes.
  All of it collapses under `prefers-reduced-motion: reduce`.
- **Fonts.** Playfair Display and Jost, loaded from Google Fonts in
  `index.html`.

## Not yet wired up

- The contact form is markup only — inputs are uncontrolled and **Send Enquiry**
  is an anchor to `#`. It needs a form handler before launch.
- The **Menu** button in the nav is a static label with no menu behind it.
- **Selected Productions** cards (`work`) are placeholder city/title pairs, not
  real productions.
- Testimonials are attributed to initials and roles rather than named,
  verifiable clients.

## Deploying to Vercel

Vercel auto-detects Vite — no configuration needed.

- **From Git:** import the repo at https://vercel.com/new and deploy. Every
  push then auto-deploys.
- **From the CLI:** `npx vercel` to preview, `npx vercel --prod` to go live.
