import { useEffect, useState, useRef } from "react";
import { C, FONT, EASE } from "./theme.js";

const LOGO_SRC = "/img/logo.png";
const HERO_PHOTO_SRC = "/img/hero-carpet.jpg";

const CLIENTS = [
  "/img/clients/godrej.png", "/img/clients/tvs.png", "/img/clients/lt.png",
  "/img/clients/rpg.png", "/img/clients/sbi.png", "/img/clients/jnj.png",
  "/img/clients/asian-paints.png", "/img/clients/mcdonalds.png", "/img/clients/dominos.png",
  "/img/clients/ibja.png", "/img/clients/gitanjali.png", "/img/clients/titan.png",
  "/img/clients/fbb.png", "/img/clients/mainland-china.png", "/img/clients/big-bazaar.png",
  "/img/clients/hoppipola.png", "/img/clients/vodafone.png", "/img/clients/fortis.png",
];

const PRESS = ["/img/press/filmfare.png", "/img/press/ipl.png", "/img/press/sunburn.png"];

const GALLERY = [
  { src: "/img/gallery/brand-factory.jpg", caption: "Brand Factory activation", place: "Mumbai" },
  { src: "/img/gallery/live-stage.jpg", caption: "Live stage performance", place: "Mumbai" },
  { src: "/img/gallery/talent-meet.jpg", caption: "Talent meet & greet", place: "Mumbai" },
  { src: "/img/gallery/stadium.jpg", caption: "Stadium-scale production", place: "Mumbai" },
  { src: "/img/gallery/fashion-showcase.jpg", caption: "Fashion showcase", place: "Dubai" },
  { src: "/img/gallery/runway.jpg", caption: "Runway production", place: "Mumbai" },
  { src: "/img/gallery/spark-2017.jpg", caption: "Spark 2017 conference", place: "Mumbai" },
  { src: "/img/gallery/ibja-gold.jpg", caption: "IBJA Gold press event", place: "Mumbai" },
];

const SERVICES = [
  { title: "Production", icon: "clapper", copy: "Campaign shoots, short films, music videos, TVCs, and FLIP content, produced end to end." },
  { title: "Shows & Concerts", icon: "trophy", copy: "Award shows, Sunburn-scale concerts, destination shows, fashion shows, and sport events." },
  { title: "Retail & Launches", icon: "spark", copy: "Brand launches and product launches staged with genuine theatre and a real sense of occasion." },
  { title: "Conferences & Roadshows", icon: "mic", copy: "Conferences, meets, and multi-city roadshows, run with the same discipline as a premiere." },
  { title: "Visual Merchandising", icon: "building", copy: "In-store and event visual merchandising that carries the brand through to the last detail." },
  { title: "Artist Management", icon: "camera", copy: "Actors, singers, anchors, comedians, and motivational speakers, booked and managed end to end." },
];

const STATS = [
  { to: 500, suffix: "+", l: "Top Brands" },
  { to: 5000, suffix: "+", l: "Events" },
  { to: 8000, suffix: "+", l: "Shoots" },
  { to: 9000, suffix: "+", l: "Clients" },
];

const PROCESS = [
  { n: "01", t: "Brief & Concept", d: "We learn the occasion, the audience, and the moment you want people to remember." },
  { n: "02", t: "Design & Permits", d: "Staging, lighting, press logistics, and every permit sorted before load-in." },
  { n: "03", t: "Production Day", d: "Full run-of-show, live coordination, and a team that doesn't need reminding twice." },
  { n: "04", t: "Wrap & Report", d: "Press coverage, footage, and a debrief on what worked for the next one." },
];

const TESTIMONIALS = [
  { quote: "They ran our premiere like it was their own film. Every press beat landed on time.", name: "S. Kapoor", role: "Studio Head, Mumbai" },
  { quote: "Our product launch finally felt like an event, not a meeting with catering.", name: "R. Alavi", role: "VP Marketing, Dubai" },
  { quote: "Eighteen years of award shows and I've never had a smoother backstage.", name: "T. Ellison", role: "Show Producer, London" },
  { quote: "They treated our leadership summit with the same precision as a red carpet.", name: "M. Tan", role: "COO, Singapore" },
];

const FAQS = [
  { q: "How far in advance should we book?", a: "For premieres and award shows, 8–12 weeks. Corporate launches can move faster, 3–4 weeks, but earlier always gives us more room on permits and press." },
  { q: "Do you handle press accreditation?", a: "Yes — full press list management, accreditation, step-and-repeat branding, and on-ground media coordination are all part of our standard scope." },
  { q: "Can you produce events outside India?", a: "We run productions across Mumbai, Dubai, London, and Singapore, with a network that extends further for one-off international bookings." },
  { q: "What's included in a corporate package?", a: "Staging, lighting, run-of-show, talent or speaker logistics, and a dedicated production lead from first brief to wrap report." },
];

const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Studio", href: "#studio" },
  { label: "Contact", href: "#contact" },
];

const BP = { tablet: 720, desktop: 1024 };
const SHELL = 1240;

// ---------------------------------------------------------------------------
// Hooks
// ---------------------------------------------------------------------------
function useViewport() {
  const [w, setW] = useState(() => (typeof window === "undefined" ? 430 : window.innerWidth));
  useEffect(() => {
    let f = 0;
    const on = () => {
      cancelAnimationFrame(f);
      f = requestAnimationFrame(() => setW(window.innerWidth));
    };
    window.addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(f);
      window.removeEventListener("resize", on);
    };
  }, []);
  return { w, isTablet: w >= BP.tablet, isDesktop: w >= BP.desktop };
}

function useInView(threshold = 0.18) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, seen];
}

function useScrollY() {
  const [y, setY] = useState(0);
  useEffect(() => {
    const on = () => setY(window.scrollY);
    window.addEventListener("scroll", on, { passive: true });
    on();
    return () => window.removeEventListener("scroll", on);
  }, []);
  return y;
}

// ---------------------------------------------------------------------------
// Primitives
// ---------------------------------------------------------------------------
const shell = (max = SHELL) => ({
  width: "100%",
  maxWidth: max,
  margin: "0 auto",
  padding: "0 clamp(22px, 5vw, 64px)",
});

const Reveal = ({ children, delay = 0, y = 30, as: Tag = "div", style }) => {
  const [ref, seen] = useInView();
  return (
    <Tag
      ref={ref}
      style={{
        opacity: seen ? 1 : 0,
        transform: seen ? "translateY(0)" : `translateY(${y}px)`,
        transition: `opacity .9s ${EASE} ${delay}s, transform .9s ${EASE} ${delay}s`,
        ...style,
      }}
    >
      {children}
    </Tag>
  );
};

// An image that wipes open rather than fading. A fade is a default; a wipe is
// a curtain, which is the business we are in.
const Plate = ({ src, alt, ratio = "4 / 3", delay = 0, radius = 0, style }) => {
  const [ref, seen] = useInView(0.12);
  return (
    <div ref={ref} style={{ position: "relative", overflow: "hidden", aspectRatio: ratio, borderRadius: radius, background: C.redInk, ...style }}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          display: "block",
          transform: seen ? "scale(1)" : "scale(1.12)",
          clipPath: seen ? "inset(0 0 0 0)" : "inset(0 0 100% 0)",
          transition: `clip-path 1.15s ${EASE} ${delay}s, transform 1.5s ${EASE} ${delay}s`,
        }}
      />
    </div>
  );
};

const Eyebrow = ({ children, tone = "red" }) => (
  <div
    style={{
      fontFamily: FONT.body,
      fontWeight: 500,
      fontSize: "clamp(9.5px, 1vw, 11px)",
      letterSpacing: "0.34em",
      textTransform: "uppercase",
      color: tone === "red" ? C.red : tone === "light" ? "rgba(255,255,255,.72)" : C.inkSoft,
      display: "flex",
      alignItems: "center",
      gap: 12,
    }}
  >
    <span style={{ width: 26, height: 1, background: "currentColor", opacity: 0.6, flexShrink: 0 }} />
    {children}
  </div>
);

const Headline = ({ children, tone = "ink", size = "clamp(30px, 4.4vw, 60px)", style }) => (
  <h2
    style={{
      fontFamily: FONT.display,
      fontWeight: 400,
      fontSize: size,
      lineHeight: 1.08,
      letterSpacing: "-0.012em",
      color: tone === "ink" ? C.ink : "#FFFFFF",
      margin: 0,
      textWrap: "balance",
      ...style,
    }}
  >
    {children}
  </h2>
);

const Body = ({ children, tone = "ink", style }) => (
  <p
    style={{
      fontFamily: FONT.body,
      fontWeight: 300,
      fontSize: "clamp(14.5px, 1.25vw, 17px)",
      lineHeight: 1.75,
      color: tone === "ink" ? C.inkSoft : "rgba(255,255,255,.82)",
      maxWidth: "62ch",
      margin: 0,
      ...style,
    }}
  >
    {children}
  </p>
);

const Button = ({ children, href = "#contact", tone = "red", onClick }) => {
  const light = tone === "light";
  return (
    <a
      href={href}
      onClick={onClick}
      className="btn"
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 12,
        fontFamily: FONT.body,
        fontWeight: 500,
        fontSize: 11.5,
        letterSpacing: "0.26em",
        textTransform: "uppercase",
        padding: "18px 34px",
        textDecoration: "none",
        color: light ? C.red : "#FFFFFF",
        background: light ? "#FFFFFF" : C.red,
        border: `1px solid ${light ? "#FFFFFF" : C.red}`,
        position: "relative",
        overflow: "hidden",
        transition: `background .4s ${EASE}, color .4s ${EASE}, transform .4s ${EASE}`,
      }}
    >
      <span style={{ position: "relative", zIndex: 1 }}>{children}</span>
      <span style={{ position: "relative", zIndex: 1, display: "block", width: 18, height: 1, background: "currentColor" }} />
    </a>
  );
};

const Icon = ({ name, size = 26, color = C.red }) => {
  const p = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: color, strokeWidth: 1.2, strokeLinecap: "round", strokeLinejoin: "round" };
  switch (name) {
    case "clapper":
      return (<svg {...p}><path d="M3 9.5 20.5 6l.7 3.4L3.7 12.9z" /><rect x="3" y="10" width="18" height="10" rx="1" /><path d="M6 6.5 9 10M11 5.7 14 9.2M16 5 19 8.5" /></svg>);
    case "trophy":
      return (<svg {...p}><path d="M7 4h10v5a5 5 0 0 1-10 0z" /><path d="M7 5H4a3 3 0 0 0 3 4M17 5h3a3 3 0 0 1-3 4" /><path d="M12 14v3M9 21h6M9.5 21c0-2 1-3 2.5-4 1.5 1 2.5 2 2.5 4" /></svg>);
    case "spark":
      return (<svg {...p}><path d="M12 2 13.6 9.8 21 12 13.6 14.2 12 22 10.4 14.2 3 12 10.4 9.8Z" /></svg>);
    case "mic":
      return (<svg {...p}><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M6 11a6 6 0 0 0 12 0M12 17v4M9 21h6" /></svg>);
    case "building":
      return (<svg {...p}><rect x="5" y="3" width="9" height="18" /><rect x="14" y="9" width="5" height="12" /><path d="M8 7h1M11 7h1M8 11h1M11 11h1M8 15h1M11 15h1M16 12h1M16 16h1" /></svg>);
    case "camera":
      return (<svg {...p}><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8 7 9.5 4h5L16 7" /><circle cx="12" cy="13.5" r="3.6" /></svg>);
    case "chevron":
      return (<svg {...p}><path d="M9 6l6 6-6 6" /></svg>);
    case "quote":
      return (<svg {...p} strokeWidth="1"><path d="M7 9c-2 0-3.4 1.6-3.4 3.6C3.6 14.6 5 16 7 16c0 2-1.4 3.4-3 3.6M17 9c-2 0-3.4 1.6-3.4 3.6 0 2 1.4 3.4 3.4 3.4 0 2-1.4 3.4-3 3.6" /></svg>);
    default:
      return null;
  }
};

// ---------------------------------------------------------------------------
// The curtain. A red-carpet house opens with a curtain, so the site does too:
// two panels part on the brand red and hand you the carpet behind them.
// Short, and it never locks scrolling — a visitor who already knows the site
// should not be made to watch the door open again.
// ---------------------------------------------------------------------------
const Curtain = () => {
  const [open, setOpen] = useState(false);
  const [gone, setGone] = useState(false);
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setGone(true);
      return;
    }
    const a = setTimeout(() => setOpen(true), 260);
    const b = setTimeout(() => setGone(true), 2100);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, []);
  if (gone) return null;
  const panel = (side) => ({
    position: "fixed",
    top: 0,
    bottom: 0,
    [side]: 0,
    width: "51%",
    background: `linear-gradient(${side === "left" ? "95deg" : "265deg"}, ${C.redDeep} 0%, ${C.red} 62%)`,
    transform: open ? `translateX(${side === "left" ? "-101%" : "101%"})` : "translateX(0)",
    transition: `transform 1.5s ${EASE}`,
    zIndex: 300,
    pointerEvents: "none",
  });
  return (
    <div aria-hidden="true">
      <div style={panel("left")} />
      <div style={panel("right")} />
    </div>
  );
};

// ---------------------------------------------------------------------------
// Figures that count up when they arrive. A static number is a fact; a number
// that climbs is a claim being made.
// ---------------------------------------------------------------------------
const Counter = ({ to, suffix, label }) => {
  const [ref, seen] = useInView(0.4);
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!seen) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setN(to);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const dur = 1500;
    const tick = (t) => {
      const p = Math.min((t - t0) / dur, 1);
      // ease-out cubic: fast off the line, settles onto the number
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen, to]);
  return (
    <div ref={ref} style={{ textAlign: "center" }}>
      <div style={{ fontFamily: FONT.display, fontWeight: 400, fontSize: "clamp(40px, 6vw, 84px)", lineHeight: 1, color: "#FFFFFF", fontVariantNumeric: "tabular-nums" }}>
        {n.toLocaleString("en-US")}
        <span style={{ fontSize: "0.5em", verticalAlign: "super", marginLeft: 2 }}>{suffix}</span>
      </div>
      <div style={{ fontFamily: FONT.body, fontWeight: 500, fontSize: "clamp(9.5px, 1vw, 11px)", letterSpacing: "0.3em", textTransform: "uppercase", color: "rgba(255,255,255,.78)", marginTop: 14 }}>
        {label}
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// A horizontal rail with real controls. A phone has a swipe; a desktop has a
// pointer and needs something to point at.
// ---------------------------------------------------------------------------
const Rail = ({ children, step = 320, showArrows, tone = "ink" }) => {
  const ref = useRef(null);
  const [st, setSt] = useState({ x: 0, max: 1 });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const on = () => setSt({ x: el.scrollLeft, max: el.scrollWidth - el.clientWidth });
    on();
    el.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      el.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, [children]);
  const go = (d) => ref.current?.scrollBy({ left: d * step, behavior: "smooth" });
  const arrow = (dir, disabled) => (
    <button
      type="button"
      onClick={() => go(dir === "next" ? 1 : -1)}
      disabled={disabled}
      aria-label={dir === "next" ? "Next" : "Previous"}
      style={{
        width: 52,
        height: 52,
        borderRadius: "50%",
        display: "grid",
        placeItems: "center",
        cursor: disabled ? "default" : "pointer",
        background: "transparent",
        border: `1px solid ${tone === "light" ? "rgba(255,255,255,.4)" : C.ivoryDim}`,
        opacity: disabled ? 0.25 : 1,
        transition: `opacity .3s ${EASE}, background .3s ${EASE}`,
      }}
    >
      <span style={{ display: "block", transform: dir === "next" ? "none" : "scaleX(-1)" }}>
        <Icon name="chevron" size={18} color={tone === "light" ? "#FFFFFF" : C.ink} />
      </span>
    </button>
  );
  return (
    <>
      <div ref={ref} className="rail" style={{ display: "flex", gap: "clamp(14px, 1.8vw, 26px)", overflowX: "auto", scrollSnapType: "x mandatory", paddingBottom: 4 }}>
        {children}
      </div>
      {showArrows && (
        <div style={{ ...shell(), display: "flex", gap: 12, justifyContent: "flex-end", marginTop: 26 }}>
          {arrow("prev", st.x < 4)}
          {arrow("next", st.x > st.max - 4)}
        </div>
      )}
    </>
  );
};

const Marquee = ({ items, speed = 34, tone = "light" }) => (
  <div style={{ overflow: "hidden", position: "relative" }}>
    <div style={{ display: "flex", gap: 0, width: "max-content", animation: `marquee ${speed}s linear infinite` }}>
      {[0, 1, 2].map((rep) => (
        <div key={rep} style={{ display: "flex", alignItems: "center" }}>
          {items.map((t, i) => (
            <span
              key={`${rep}-${i}`}
              style={{
                fontFamily: FONT.display,
                fontSize: "clamp(20px, 2.6vw, 38px)",
                color: tone === "light" ? "rgba(255,255,255,.92)" : C.ink,
                whiteSpace: "nowrap",
                padding: "0 clamp(20px, 3vw, 44px)",
                display: "flex",
                alignItems: "center",
                gap: "clamp(20px, 3vw, 44px)",
              }}
            >
              {t}
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: C.red, flexShrink: 0 }} />
            </span>
          ))}
        </div>
      ))}
    </div>
  </div>
);

const FaqRow = ({ q, a }) => {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderTop: `1px solid ${C.ivoryDim}` }}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        style={{
          width: "100%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 20,
          padding: "clamp(22px, 2.4vw, 30px) 0",
          background: "transparent",
          border: "none",
          cursor: "pointer",
          textAlign: "left",
          font: "inherit",
        }}
      >
        <span style={{ fontFamily: FONT.display, fontSize: "clamp(17px, 1.7vw, 23px)", color: C.ink, lineHeight: 1.3 }}>{q}</span>
        <span style={{ flexShrink: 0, transform: open ? "rotate(90deg)" : "none", transition: `transform .4s ${EASE}` }}>
          <Icon name="chevron" size={18} color={C.red} />
        </span>
      </button>
      <div style={{ display: "grid", gridTemplateRows: open ? "1fr" : "0fr", transition: `grid-template-rows .45s ${EASE}` }}>
        <div style={{ overflow: "hidden" }}>
          <Body style={{ paddingBottom: 30, maxWidth: "70ch" }}>{a}</Body>
        </div>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
export default function RedCarpet() {
  const { isTablet, isDesktop } = useViewport();
  const scrollY = useScrollY();
  const solidNav = scrollY > 60;

  return (
    <div style={{ background: C.ivory, color: C.ink, fontFamily: FONT.body, overflowX: "hidden" }}>
      <style>{`
        * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
        body { margin: 0; background: ${C.ivory}; }
        ::selection { background: ${C.red}; color: #fff; }
        html { scroll-behavior: smooth; }
        @keyframes marquee { from { transform: translateX(0) } to { transform: translateX(-33.333%) } }
        @keyframes sheen { 0%,55% { transform: translateX(-140%) skewX(-18deg) } 100% { transform: translateX(320%) skewX(-18deg) } }
        .rail { scrollbar-width: none; }
        .rail::-webkit-scrollbar { display: none; }
        .navLink { position: relative; text-decoration: none; }
        .navLink::after {
          content: ""; position: absolute; left: 0; right: 0; bottom: -7px; height: 1px;
          background: currentColor; transform: scaleX(0); transform-origin: left;
          transition: transform .4s ${EASE};
        }
        .navLink:hover::after { transform: scaleX(1); }
        .btn:hover { transform: translateY(-2px); }
        .card:hover .cardImg { transform: scale(1.05); }
        .card .cardImg { transition: transform 1.1s ${EASE}; }
        a:focus-visible, button:focus-visible { outline: 2px solid ${C.red}; outline-offset: 4px; }
        @media (prefers-reduced-motion: reduce) {
          html { scroll-behavior: auto; }
          *, *::before, *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; }
        }
      `}</style>

      <Curtain />

      {/* ══════════════ NAV ══════════════ */}
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          paddingTop: `calc(env(safe-area-inset-top, 0px) + ${solidNav ? 14 : 22}px)`,
          paddingBottom: solidNav ? 14 : 22,
          background: solidNav ? C.red : "transparent",
          boxShadow: solidNav ? "0 10px 40px rgba(0,0,0,.16)" : "none",
          transition: `all .5s ${EASE}`,
        }}
      >
        <div style={{ ...shell(), display: "flex", alignItems: "center", justifyContent: "space-between", gap: 24 }}>
          <a href="#top" aria-label="Red Carpet Production Worldwide" style={{ display: "block", lineHeight: 0 }}>
            <img src={LOGO_SRC} alt="Red Carpet Production Worldwide" style={{ height: solidNav ? 30 : 38, width: "auto", transition: `height .5s ${EASE}` }} />
          </a>
          <div style={{ display: "flex", alignItems: "center", gap: "clamp(20px, 2.4vw, 40px)" }}>
            {isDesktop &&
              NAV_LINKS.map((l) => (
                <a key={l.href} href={l.href} className="navLink" style={{ fontFamily: FONT.body, fontWeight: 500, fontSize: 11, letterSpacing: "0.24em", textTransform: "uppercase", color: "#FFFFFF" }}>
                  {l.label}
                </a>
              ))}
            <a
              href="#contact"
              style={{
                fontFamily: FONT.body,
                fontWeight: 500,
                fontSize: 11,
                letterSpacing: "0.24em",
                textTransform: "uppercase",
                color: solidNav ? C.red : "#FFFFFF",
                background: solidNav ? "#FFFFFF" : "transparent",
                border: `1px solid ${solidNav ? "#FFFFFF" : "rgba(255,255,255,.55)"}`,
                padding: "12px 20px",
                textDecoration: "none",
                transition: `all .4s ${EASE}`,
              }}
            >
              Enquire
            </a>
          </div>
        </div>
      </nav>

      {/* ══════════════ HERO ══════════════
          Brand red holds the top of the frame with the mark on it; the carpet
          rises from the bottom and dissolves into that red, so the photograph
          and the brand colour are one surface rather than two stacked blocks. */}
      <header
        id="top"
        style={{
          position: "relative",
          minHeight: "100svh",
          background: `linear-gradient(180deg, ${C.red} 0%, ${C.red} 34%, ${C.redDeep} 76%, ${C.redInk} 100%)`,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          overflow: "hidden",
          paddingTop: "clamp(120px, 16vh, 200px)",
          paddingBottom: "clamp(60px, 10vh, 120px)",
        }}
      >
        {/* the photograph, married into the red rather than sat on top of it */}
        <div aria-hidden="true" style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
          <img
            src={HERO_PHOTO_SRC}
            alt=""
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: isTablet ? "50% 76%" : "50% 62%",
              opacity: 0.62,
              maskImage: "linear-gradient(180deg, transparent 8%, rgba(0,0,0,.55) 36%, #000 68%)",
              WebkitMaskImage: "linear-gradient(180deg, transparent 8%, rgba(0,0,0,.55) 36%, #000 68%)",
              mixBlendMode: "luminosity",
            }}
          />
          <div style={{ position: "absolute", inset: 0, background: `linear-gradient(180deg, ${C.red} 0%, rgba(254,1,1,.34) 30%, rgba(58,3,3,.55) 78%, ${C.redInk} 100%)` }} />
        </div>

        <div style={{ ...shell(900), position: "relative", zIndex: 2, display: "flex", flexDirection: "column", alignItems: "center", gap: "clamp(26px, 4vh, 46px)" }}>
          <Reveal delay={1.1} y={22}>
            <img src={LOGO_SRC} alt="Red Carpet Production Worldwide" style={{ width: "clamp(240px, 34vw, 460px)", height: "auto", display: "block", filter: "drop-shadow(0 18px 44px rgba(0,0,0,.45))" }} />
          </Reveal>

          <Reveal delay={1.32} y={20}>
            <h1
              style={{
                fontFamily: FONT.display,
                fontWeight: 400,
                fontSize: "clamp(30px, 5.2vw, 74px)",
                lineHeight: 1.04,
                letterSpacing: "-0.015em",
                color: "#FFFFFF",
                margin: 0,
                textWrap: "balance",
                textShadow: "0 4px 30px rgba(0,0,0,.35)",
              }}
            >
              Where the stars come out.
            </h1>
          </Reveal>

          <Reveal delay={1.48} y={18}>
            <p style={{ fontFamily: FONT.body, fontWeight: 300, fontSize: "clamp(15px, 1.5vw, 19px)", lineHeight: 1.7, color: "rgba(255,255,255,.88)", maxWidth: "52ch", margin: 0 }}>
              Premieres, award shows, launches and summits — produced end to end across Mumbai, Dubai, London and Singapore.
            </p>
          </Reveal>

          <Reveal delay={1.62} y={16}>
            <Button href="#contact" tone="light">Create your moment</Button>
          </Reveal>
        </div>
      </header>

      {/* ══════════════ TICKER ══════════════ */}
      <section style={{ background: C.ink, padding: "clamp(20px, 2.4vw, 30px) 0" }}>
        <Marquee items={SERVICES.map((s) => s.title)} />
      </section>

      {/* ══════════════ STUDIO ══════════════ */}
      <section id="studio" style={{ background: C.ivory, padding: "clamp(80px, 11vw, 170px) 0" }}>
        <div style={{ ...shell(), display: "grid", gridTemplateColumns: isDesktop ? "1fr 1fr" : "1fr", gap: "clamp(40px, 6vw, 90px)", alignItems: "center" }}>
          <Reveal>
            <Eyebrow>The Studio</Eyebrow>
            <Headline style={{ marginTop: 26 }}>
              Two worlds, one entrance
            </Headline>
            <Body style={{ marginTop: 26 }}>
              Nearly two decades staging premieres and Fortune-500 launches with the same discipline — permits, press
              logistics, run-of-show — so the only thing anyone remembers is the walk itself.
            </Body>
            <Body style={{ marginTop: 18 }}>
              Glamour and business are produced the same way here. The carpet is the same length whether the person on it
              is a star or a chief executive.
            </Body>
            <div style={{ marginTop: 38 }}>
              <Button href="#work">See the work</Button>
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <Plate src="/img/gallery/talent-meet.jpg" alt="Talent meet and greet on a Red Carpet production" ratio={isDesktop ? "4 / 5" : "4 / 3"} />
          </Reveal>
        </div>
      </section>

      {/* ══════════════ SERVICES ══════════════ */}
      <section id="services" style={{ background: C.ivory, paddingBottom: "clamp(80px, 11vw, 170px)" }}>
        <div style={shell()}>
          <Reveal>
            <Eyebrow>What We Produce</Eyebrow>
            <Headline style={{ marginTop: 26, maxWidth: "14ch" }}>Six stages, one standard</Headline>
          </Reveal>

          <div style={{ marginTop: "clamp(44px, 5vw, 76px)", display: "grid", gridTemplateColumns: isDesktop ? "repeat(3, 1fr)" : isTablet ? "repeat(2, 1fr)" : "1fr", gap: 0, borderTop: `1px solid ${C.ivoryDim}` }}>
            {SERVICES.map((s, i) => (
              <Reveal key={s.title} delay={(i % 3) * 0.08}>
                <div
                  style={{
                    padding: "clamp(30px, 3vw, 46px) clamp(0px, 2vw, 34px) clamp(34px, 3.4vw, 50px) 0",
                    borderBottom: `1px solid ${C.ivoryDim}`,
                    height: "100%",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "baseline", gap: 14 }}>
                    <span style={{ fontFamily: FONT.body, fontWeight: 500, fontSize: 11, letterSpacing: "0.2em", color: C.red }}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <Icon name={s.icon} size={22} />
                  </div>
                  <h3 style={{ fontFamily: FONT.display, fontWeight: 400, fontSize: "clamp(21px, 2.1vw, 29px)", lineHeight: 1.2, color: C.ink, margin: "20px 0 0" }}>
                    {s.title}
                  </h3>
                  <Body style={{ marginTop: 14, fontSize: "clamp(13.5px, 1.1vw, 15.5px)" }}>{s.copy}</Body>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════ WORK ══════════════ */}
      <section id="work" style={{ background: C.ink, padding: "clamp(80px, 11vw, 170px) 0" }}>
        <div style={{ ...shell(), display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 30, flexWrap: "wrap" }}>
          <Reveal>
            <Eyebrow tone="light">From The Field</Eyebrow>
            <Headline tone="light" style={{ marginTop: 26 }}>On site, on stage</Headline>
          </Reveal>
          <Reveal delay={0.1}>
            <Body tone="light" style={{ maxWidth: "36ch" }}>
              Eight thousand shoots and five thousand events. A few of them, as they happened.
            </Body>
          </Reveal>
        </div>

        <div style={{ marginTop: "clamp(44px, 5vw, 76px)" }}>
          <Rail step={isDesktop ? 460 : 300} showArrows={isDesktop} tone="light">
            <div style={{ flexShrink: 0, width: "max(calc((100vw - 1240px) / 2), clamp(22px, 5vw, 64px))" }} />
            {GALLERY.map((g, i) => (
              <figure
                key={g.src}
                className="card"
                style={{
                  flexShrink: 0,
                  width: isDesktop ? 440 : "min(78vw, 330px)",
                  margin: 0,
                  scrollSnapAlign: "center",
                }}
              >
                <div style={{ overflow: "hidden" }}>
                  <Plate src={g.src} alt={g.caption} ratio="4 / 3" delay={Math.min(i, 3) * 0.06} style={{ overflow: "hidden" }} />
                </div>
                <figcaption style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 16, marginTop: 20, paddingBottom: 4, borderTop: "1px solid rgba(255,255,255,.16)", paddingTop: 16 }}>
                  <span style={{ fontFamily: FONT.display, fontSize: "clamp(16px, 1.5vw, 21px)", color: "#FFFFFF" }}>{g.caption}</span>
                  <span style={{ fontFamily: FONT.body, fontWeight: 500, fontSize: 10, letterSpacing: "0.24em", textTransform: "uppercase", color: C.red, flexShrink: 0 }}>{g.place}</span>
                </figcaption>
              </figure>
            ))}
            <div style={{ flexShrink: 0, width: "clamp(22px, 5vw, 64px)" }} />
          </Rail>
        </div>
      </section>

      {/* ══════════════ FIGURES ══════════════
          The one place the brand red takes the whole screen. It earns it here
          because the claim is the loudest thing on the page. */}
      <section style={{ background: C.red, padding: "clamp(70px, 9vw, 130px) 0" }}>
        <div style={{ ...shell(), display: "grid", gridTemplateColumns: isTablet ? "repeat(4, 1fr)" : "repeat(2, 1fr)", gap: "clamp(40px, 5vw, 60px) clamp(20px, 3vw, 40px)" }}>
          {STATS.map((s) => (
            <Counter key={s.l} to={s.to} suffix={s.suffix} label={s.l} />
          ))}
        </div>
      </section>

      {/* ══════════════ PROCESS ══════════════ */}
      <section style={{ background: C.ivory, padding: "clamp(80px, 11vw, 170px) 0" }}>
        <div style={shell()}>
          <Reveal>
            <Eyebrow>How We Work</Eyebrow>
            <Headline style={{ marginTop: 26, maxWidth: "16ch" }}>From brief to curtain up</Headline>
          </Reveal>
          <div style={{ marginTop: "clamp(44px, 5vw, 80px)", display: "grid", gridTemplateColumns: isDesktop ? "repeat(4, 1fr)" : isTablet ? "repeat(2, 1fr)" : "1fr", gap: "clamp(30px, 3vw, 44px)" }}>
            {PROCESS.map((p, i) => (
              <Reveal key={p.n} delay={i * 0.09}>
                <div style={{ borderTop: `2px solid ${C.red}`, paddingTop: 24 }}>
                  <div style={{ fontFamily: FONT.display, fontSize: "clamp(30px, 3vw, 44px)", color: C.red, lineHeight: 1 }}>{p.n}</div>
                  <h3 style={{ fontFamily: FONT.display, fontWeight: 400, fontSize: "clamp(18px, 1.7vw, 24px)", color: C.ink, margin: "18px 0 0" }}>{p.t}</h3>
                  <Body style={{ marginTop: 12, fontSize: "clamp(13.5px, 1.1vw, 15px)" }}>{p.d}</Body>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════ TESTIMONIALS ══════════════ */}
      <section style={{ background: C.ivory, paddingBottom: "clamp(80px, 11vw, 170px)" }}>
        <div style={shell()}>
          <Reveal>
            <Eyebrow>Client Words</Eyebrow>
          </Reveal>
          <div style={{ marginTop: "clamp(34px, 4vw, 60px)", display: "grid", gridTemplateColumns: isDesktop ? "repeat(2, 1fr)" : "1fr", gap: "clamp(30px, 3.4vw, 56px)" }}>
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={t.name} delay={(i % 2) * 0.1}>
                <figure style={{ margin: 0, borderTop: `1px solid ${C.ivoryDim}`, paddingTop: 28 }}>
                  <Icon name="quote" size={26} />
                  <blockquote style={{ fontFamily: FONT.display, fontWeight: 400, fontSize: "clamp(19px, 1.9vw, 26px)", lineHeight: 1.42, color: C.ink, margin: "20px 0 0" }}>
                    “{t.quote}”
                  </blockquote>
                  <figcaption style={{ marginTop: 22, fontFamily: FONT.body, fontSize: 12, letterSpacing: "0.16em", textTransform: "uppercase", color: C.inkSoft }}>
                    <span style={{ color: C.red }}>{t.name}</span> — {t.role}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════ CLIENTS + PRESS ══════════════ */}
      <section style={{ background: "#FFFFFF", padding: "clamp(60px, 8vw, 110px) 0", borderTop: `1px solid ${C.ivoryDim}` }}>
        <div style={{ ...shell(), textAlign: "center" }}>
          <Reveal>
            <div style={{ display: "flex", justifyContent: "center" }}>
              <Eyebrow>Trusted By</Eyebrow>
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.08} style={{ marginTop: "clamp(34px, 4vw, 56px)" }}>
          <div style={{ overflow: "hidden" }}>
            <div style={{ display: "flex", width: "max-content", animation: "marquee 42s linear infinite", alignItems: "center" }}>
              {[0, 1, 2].map((rep) => (
                <div key={rep} style={{ display: "flex", alignItems: "center" }}>
                  {CLIENTS.map((src, i) => (
                    <div key={`${rep}-${i}`} style={{ padding: "0 clamp(20px, 3vw, 44px)", flexShrink: 0 }}>
                      <img src={src} alt="" loading="lazy" style={{ height: "clamp(26px, 3vw, 38px)", width: "auto", display: "block", filter: "grayscale(1)", opacity: 0.62 }} />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <div style={{ ...shell(), marginTop: "clamp(56px, 7vw, 96px)", textAlign: "center" }}>
          <Reveal>
            <div style={{ display: "flex", justifyContent: "center" }}>
              <Eyebrow>As Featured In</Eyebrow>
            </div>
            <div style={{ marginTop: 34, display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "center", gap: "clamp(28px, 5vw, 64px)" }}>
              {PRESS.map((src) => (
                <img key={src} src={src} alt="" loading="lazy" style={{ height: "clamp(22px, 2.6vw, 32px)", width: "auto", display: "block", filter: "grayscale(1)", opacity: 0.6 }} />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ══════════════ FAQ ══════════════ */}
      <section style={{ background: C.ivory, padding: "clamp(80px, 11vw, 160px) 0" }}>
        <div style={{ ...shell(920) }}>
          <Reveal>
            <Eyebrow>Before You Book</Eyebrow>
            <Headline style={{ marginTop: 26, maxWidth: "16ch" }}>Questions we are always asked</Headline>
          </Reveal>
          <div style={{ marginTop: "clamp(36px, 4vw, 64px)", borderBottom: `1px solid ${C.ivoryDim}` }}>
            {FAQS.map((f) => (
              <FaqRow key={f.q} q={f.q} a={f.a} />
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════ CONTACT ══════════════ */}
      <section id="contact" style={{ background: C.red, padding: "clamp(80px, 11vw, 160px) 0", position: "relative", overflow: "hidden" }}>
        <div style={{ ...shell(980), position: "relative", zIndex: 1, display: "grid", gridTemplateColumns: isDesktop ? "1fr 1fr" : "1fr", gap: "clamp(40px, 6vw, 80px)", alignItems: "start" }}>
          <Reveal>
            <Eyebrow tone="light">Let's Build The Walk</Eyebrow>
            <Headline tone="light" style={{ marginTop: 26 }}>
              Tell us the date.<br />We'll light the stage.
            </Headline>
            <Body tone="light" style={{ marginTop: 26, maxWidth: "40ch" }}>
              Mumbai · Dubai · London · Singapore. Tell us what the occasion is and we'll come back with how we'd stage it.
            </Body>
          </Reveal>

          <Reveal delay={0.1}>
            <form
              onSubmit={(e) => e.preventDefault()}
              style={{ display: "flex", flexDirection: "column", gap: 0 }}
            >
              {[
                { ph: "Your name", type: "text", name: "name" },
                { ph: "Email address", type: "email", name: "email" },
                { ph: "Event type (premiere, launch, summit…)", type: "text", name: "event" },
              ].map((f) => (
                <input
                  key={f.name}
                  name={f.name}
                  type={f.type}
                  placeholder={f.ph}
                  style={{
                    background: "transparent",
                    border: "none",
                    borderBottom: "1px solid rgba(255,255,255,.42)",
                    padding: "20px 2px",
                    color: "#FFFFFF",
                    fontFamily: FONT.body,
                    fontWeight: 300,
                    fontSize: 15,
                    outline: "none",
                  }}
                />
              ))}
              <textarea
                name="brief"
                placeholder="Tell us about the occasion"
                rows={3}
                style={{
                  background: "transparent",
                  border: "none",
                  borderBottom: "1px solid rgba(255,255,255,.42)",
                  padding: "20px 2px",
                  color: "#FFFFFF",
                  fontFamily: FONT.body,
                  fontWeight: 300,
                  fontSize: 15,
                  outline: "none",
                  resize: "none",
                }}
              />
              <div style={{ marginTop: 34 }}>
                <Button href="#" tone="light">Send enquiry</Button>
              </div>
            </form>
          </Reveal>
        </div>
      </section>

      {/* ══════════════ FOOTER ══════════════ */}
      <footer style={{ background: C.ink, padding: "clamp(50px, 6vw, 80px) 0 clamp(34px, 4vw, 50px)" }}>
        <div style={{ ...shell(), display: "flex", flexDirection: isDesktop ? "row" : "column", justifyContent: "space-between", alignItems: isDesktop ? "center" : "flex-start", gap: 34 }}>
          <img src={LOGO_SRC} alt="Red Carpet Production Worldwide" style={{ height: 42, width: "auto" }} />
          <div style={{ display: "flex", gap: "clamp(20px, 2.4vw, 40px)", flexWrap: "wrap" }}>
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} className="navLink" style={{ fontFamily: FONT.body, fontWeight: 400, fontSize: 11, letterSpacing: "0.22em", textTransform: "uppercase", color: "rgba(255,255,255,.7)" }}>
                {l.label}
              </a>
            ))}
          </div>
        </div>
        <div style={{ ...shell(), marginTop: "clamp(34px, 4vw, 56px)", paddingTop: 26, borderTop: "1px solid rgba(255,255,255,.12)", display: "flex", justifyContent: "space-between", gap: 20, flexWrap: "wrap" }}>
          <span style={{ fontFamily: FONT.body, fontSize: 10.5, letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(255,255,255,.45)" }}>
            © 2026 Red Carpet Production Worldwide
          </span>
          <span style={{ fontFamily: FONT.body, fontSize: 10.5, letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(255,255,255,.45)" }}>
            Mumbai · Dubai · London · Singapore
          </span>
        </div>
      </footer>
    </div>
  );
}
