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
src/theme.js        design tokens — colour, type, easing
src/App.jsx         the whole site: primitives, then sections in reading order
public/img/         all image assets, served as static files
  logo.png
  hero-carpet.jpg
  clients/          18 client logos
  gallery/          8 event photographs
  press/            3 press logos
```

Page copy lives in plain arrays at the top of `src/App.jsx` (`SERVICES`,
`STATS`, `PROCESS`, `TESTIMONIALS`, `GALLERY`, `FAQS`, `NAV_LINKS`) — edit those
to change content without touching layout.

## Design

Everything is derived from the logo rather than chosen freely.

- **Colour.** `#FE0101`, sampled from the flat field of the brand artwork and
  averaged across four corners so JPEG ringing around the white letterforms
  couldn't skew it. It is deliberately **not** used as a full-page wash: a
  saturated primary flooded everywhere reads as alarm rather than luxury. Red
  carries the hero, the figures band, the contact block and every accent;
  ivory `#F7F3EE` and warm near-black `#151011` carry the reading. Tokens live
  in `src/theme.js`.
- **Type.** **Libre Bodoni** for display, chosen against the wordmark — the
  logo is a Didone (heavy stems, fine flat serifs, high stroke contrast), so
  Trajan-style faces like Cinzel are wrong for it. **Jost** for body and UI,
  matching the tracked geometric sans of "PRODUCTION WORLDWIDE".
- **Rhythm.** Sections alternate red → dark → ivory so the brand colour lands
  as punctuation instead of noise.

## Motion

- A curtain of two red panels parts on load. It never locks scrolling.
- Images wipe open with `clip-path` rather than fading — a curtain, not a
  dissolve.
- Section content rises and fades on entry.
- The figures count up when they scroll into view.
- All of it collapses under `prefers-reduced-motion: reduce`.

## Responsive

One codebase serves every screen. Structural changes (column counts, nav
contents, rail arrows) branch on `useViewport`; everything continuous — type
sizes, gutters, section rhythm — is CSS `clamp()`, so the page rescales while a
window edge is dragged without React re-rendering per frame.

Breakpoints: tablet at 720px, desktop at 1024px. Content sits on a 1240px
shell; prose holds a narrower measure so lines stay readable.

## Not yet wired up

- **The contact form does not submit.** Inputs are uncontrolled, the form
  swallows its own submit event, and **Send Enquiry** is an anchor to `#`.
  Enquiries currently go nowhere. This needs a handler before launch.
- Mobile has no navigation menu — only the Enquire button. The page is a
  single scroll, so this is survivable, but there is no way to jump sections
  on a phone.
- **Selected Productions** placeholder entries were dropped in the redesign;
  the gallery now shows real photographs only.
- Testimonials are attributed to initials and roles rather than named,
  verifiable clients.

## Deploying to Vercel

Vercel auto-detects Vite — no configuration needed. The repo is connected, so
every push to `main` deploys automatically.
