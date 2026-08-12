import { useEffect, useState, useRef } from "react";

const LOGO_SRC = "/img/logo.png";
const HERO_PHOTO_SRC = "/img/hero-carpet.jpg";
const GODREJ_SRC = "/img/clients/godrej.png";
const TVS_SRC = "/img/clients/tvs.png";
const LT_SRC = "/img/clients/lt.png";
const RPG_SRC = "/img/clients/rpg.png";
const SBI_SRC = "/img/clients/sbi.png";
const JNJ_SRC = "/img/clients/jnj.png";
const ASIANPAINTS_SRC = "/img/clients/asian-paints.png";
const MCDONALDS_SRC = "/img/clients/mcdonalds.png";
const DOMINOS_SRC = "/img/clients/dominos.png";
const IBJA_SRC = "/img/clients/ibja.png";
const GITANJALI_SRC = "/img/clients/gitanjali.png";
const TITAN_SRC = "/img/clients/titan.png";
const FBB_SRC = "/img/clients/fbb.png";
const MAINLANDCHINA_SRC = "/img/clients/mainland-china.png";
const BIGBAZAAR_SRC = "/img/clients/big-bazaar.png";
const HOPPIPOLA_SRC = "/img/clients/hoppipola.png";
const VODAFONE_SRC = "/img/clients/vodafone.png";
const FORTIS_SRC = "/img/clients/fortis.png";
const GALLERY1_SRC = "/img/gallery/brand-factory.jpg";
const GALLERY2_SRC = "/img/gallery/live-stage.jpg";
const G_AMITABH_SRC = "/img/gallery/talent-meet.jpg";
const G_CRICKET_SRC = "/img/gallery/stadium.jpg";
const G_JACKET_SRC = "/img/gallery/fashion-showcase.jpg";
const G_CAPRESE_SRC = "/img/gallery/runway.jpg";
const G_SPARK_SRC = "/img/gallery/spark-2017.jpg";
const G_IBJA_SRC = "/img/gallery/ibja-gold.jpg";
const PRESS_FILMFARE_SRC = "/img/press/filmfare.png";
const PRESS_IPL_SRC = "/img/press/ipl.png";
const PRESS_SUNBURN_SRC = "/img/press/sunburn.png";

// ---------------------------------------------------------------------------
// Custom line-icon set — thin gold strokes, consistent with the logo's
// chrome/gold palette. No emoji anywhere on this page.
// ---------------------------------------------------------------------------
const Icon = ({ name, size = 26, color = "#C4C9CD" }) => {
  const common = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: color, strokeWidth: 1.4, strokeLinecap: "round", strokeLinejoin: "round" };
  switch (name) {
    case "clapper":
      return (
        <svg {...common}>
          <path d="M3 9.5 20.5 6l.7 3.4L3.7 12.9z" />
          <rect x="3" y="10" width="18" height="10" rx="1" />
          <path d="M6 6.5 9 10M11 5.7 14 9.2M16 5 19 8.5" />
        </svg>
      );
    case "trophy":
      return (
        <svg {...common}>
          <path d="M7 4h10v5a5 5 0 0 1-10 0z" />
          <path d="M7 5H4a3 3 0 0 0 3 4M17 5h3a3 3 0 0 1-3 4" />
          <path d="M12 14v3M9 21h6M9.5 21c0-2 1-3 2.5-4 1.5 1 2.5 2 2.5 4" />
        </svg>
      );
    case "building":
      return (
        <svg {...common}>
          <rect x="5" y="3" width="9" height="18" />
          <rect x="14" y="9" width="5" height="12" />
          <path d="M8 7h1M11 7h1M8 11h1M11 11h1M8 15h1M11 15h1M16 12h1M16 16h1" />
        </svg>
      );
    case "spark":
      return (
        <svg {...common}>
          <path d="M12 2 13.6 9.8 21 12 13.6 14.2 12 22 10.4 14.2 3 12 10.4 9.8Z" />
        </svg>
      );
    case "runway":
      return (
        <svg {...common}>
          <path d="M9 3 4 21M15 3l5 18M11 3h2" />
          <path d="M7 10h10M6 14h12M5 18h14" strokeDasharray="1.5 2.5" />
        </svg>
      );
    case "camera":
      return (
        <svg {...common}>
          <rect x="3" y="7" width="18" height="13" rx="2" />
          <path d="M8 7 9.5 4h5L16 7" />
          <circle cx="12" cy="13.5" r="3.6" />
        </svg>
      );
    case "quote":
      return (
        <svg {...common} strokeWidth="1.2">
          <path d="M7 9c-2 0-3.4 1.6-3.4 3.6C3.6 14.6 5 16 7 16c0 2-1.4 3.4-3 3.6M17 9c-2 0-3.4 1.6-3.4 3.6 0 2 1.4 3.4 3.4 3.4 0 2-1.4 3.4-3 3.6" />
        </svg>
      );
    case "check":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M8 12.5 10.8 15.3 16 9.5" />
        </svg>
      );
    case "chevron":
      return (
        <svg {...common}>
          <path d="M9 6l6 6-6 6" />
        </svg>
      );
    case "mic":
      return (
        <svg {...common}>
          <rect x="9" y="3" width="6" height="11" rx="3" />
          <path d="M6 11a6 6 0 0 0 12 0M12 17v4M9 21h6" />
        </svg>
      );
    default:
      return null;
  }
};

// ---------------------------------------------------------------------------
// Responsive scaffolding.
//
// The page was built as a fixed 480px column, so there is no breakpoint system
// to extend — this is it. Two mechanisms, deliberately split:
//
//   useViewport  for decisions that change structure (how many columns, how
//                many cards are in view, where the nav puts things). These
//                have to be JS, because they change the tree, not just values.
//
//   clamp()      for everything continuous — type sizes, gutters, section
//                rhythm. Handled by CSS so the page rescales while you drag a
//                window edge without React re-rendering on every frame.
// ---------------------------------------------------------------------------
const BP = { tablet: 720, desktop: 1024, wide: 1440 };
const SHELL = 1180; // content never runs wider than this, whatever the screen

const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Studio", href: "#studio" },
  { label: "Contact", href: "#contact" },
];

function useViewport() {
  const [w, setW] = useState(() => (typeof window === "undefined" ? 430 : window.innerWidth));
  useEffect(() => {
    let frame = 0;
    const onResize = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setW(window.innerWidth));
    };
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", onResize);
    };
  }, []);
  return {
    w,
    isTablet: w >= BP.tablet,
    isDesktop: w >= BP.desktop,
    isWide: w >= BP.wide,
  };
}

// centres a block on the shell and gives it gutters that grow with the screen
const shell = (max = SHELL) => ({
  width: "100%",
  maxWidth: max,
  margin: "0 auto",
  padding: "0 clamp(20px, 5vw, 56px)",
});

// A phone has a swipe; a desktop has none, so the horizontal rails need a
// visible control or their content is simply undiscoverable with a mouse.
const RailArrow = ({ dir, onClick, disabled }) => (
  <button
    type="button"
    onClick={onClick}
    disabled={disabled}
    aria-label={dir === "next" ? "Next" : "Previous"}
    style={{
      position: "absolute",
      top: "50%",
      [dir === "next" ? "right" : "left"]: "clamp(8px, 2vw, 28px)",
      transform: "translateY(-50%)",
      zIndex: 4,
      width: 46,
      height: 46,
      borderRadius: "50%",
      display: "grid",
      placeItems: "center",
      border: "1px solid rgba(201,154,58,0.34)",
      background: "rgba(5,4,10,0.55)",
      backdropFilter: "blur(8px)",
      cursor: disabled ? "default" : "pointer",
      opacity: disabled ? 0.22 : 1,
      transition: "opacity 0.25s ease, border-color 0.25s ease, background 0.25s ease",
    }}
  >
    <span style={{ display: "block", transform: dir === "next" ? "none" : "scaleX(-1)" }}>
      <Icon name="chevron" size={20} />
    </span>
  </button>
);

function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, visible];
}

// Arrival from depth, not from below. Sliding up 24px says "a list is
// loading"; starting small, dim and out of focus says the thing was far away
// and you have travelled to it. `depth` scales how far off it starts, so a
// heading can drift in from further out than the text under it.
const Reveal = ({ children, delay = 0, depth = 1 }) => {
  const [ref, visible] = useReveal();
  const ease = "cubic-bezier(.16,.84,.28,1)";
  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible
          ? "translateY(0) scale(1)"
          : `translateY(${46 * depth}px) scale(${1 - 0.12 * depth})`,
        filter: visible ? "blur(0px)" : `blur(${6 * depth}px)`,
        transition:
          `opacity 1.05s ${ease} ${delay}s, ` +
          `transform 1.05s ${ease} ${delay}s, ` +
          `filter 0.9s ${ease} ${delay}s`,
        willChange: visible ? "auto" : "transform, opacity, filter",
      }}
    >
      {children}
    </div>
  );
};

// A local darkening of the sky, sized to whatever sits on top of it. Removing
// the panels costs contrast, and putting the panels back would undo the point;
// this restores legibility with a soft field that has no visible edge, so text
// stays readable without being boxed.
const Scrim = ({ children, strength = 0.72, spread = "78%" }) => (
  <div style={{ position: "relative" }}>
    <div
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: "-14% -8%",
        background: `radial-gradient(ellipse at 50% 50%, rgba(5,4,10,${strength}) 0%, rgba(5,4,10,${strength * 0.72}) 42%, transparent ${spread})`,
        pointerEvents: "none",
      }}
    />
    <div style={{ position: "relative" }}>{children}</div>
  </div>
);

// ---------------------------------------------------------------------------
// Hero — the real carpet photo, scroll-driven dolly zoom, twinkling flashes.
// ---------------------------------------------------------------------------
const HeroCarpetScene = ({ progress = 0, wide = false }) => {
  const scale = 1 + progress * 0.22;
  const translateY = -progress * 18;

  // Camera flashes, sitting on the press line either side of the carpet.
  // The photo is 900x1200 and now fills the screen, so a tall phone crops it
  // horizontally — these are pulled in from the frame edges to stay on the
  // photographers that survive the crop rather than firing off in open space.
  const flashSpots = [
    { x: 20, y: 47 }, { x: 27, y: 44 }, { x: 32, y: 51 }, { x: 24, y: 53 }, { x: 29, y: 48 },
    { x: 80, y: 47 }, { x: 73, y: 44 }, { x: 68, y: 51 }, { x: 76, y: 53 }, { x: 71, y: 48 },
  ];

  return (
    // transparent, not black, so the sky shows through the faded top of the photo
    <div style={{ position: "absolute", inset: 0, overflow: "hidden" }} aria-hidden="true">
      <img
        src={HERO_PHOTO_SRC}
        alt="Red carpet flanked by paparazzi under spotlights"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          // The photo is portrait (900x1200), so which way it crops flips with
          // the screen. On a tall phone the whole height shows and the sides
          // crop; on a wide desktop the width fills and it crops vertically
          // instead, so the frame has to sit lower to keep the carpet and the
          // press line rather than a screen of empty ceiling.
          //
          // Either way its upper region is dissolved into the starfield rather
          // than cropped, so the carpet reads as arriving out of open sky. The
          // fade starts higher on desktop because there is less of the photo
          // above the carpet to give away.
          maskImage: wide
            ? "linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.5) 10%, #000 26%)"
            : "linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.35) 14%, rgba(0,0,0,0.85) 28%, #000 40%)",
          WebkitMaskImage: wide
            ? "linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.5) 10%, #000 26%)"
            : "linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.35) 14%, rgba(0,0,0,0.85) 28%, #000 40%)",
          objectFit: "cover",
          objectPosition: wide ? "50% 72%" : "50% 18%",
          transform: `scale(${scale}) translateY(${translateY}px)`,
          transformOrigin: "50% 20%",
          transition: "transform 0.05s linear",
        }}
      />
      {/* left spotlight switches on first, on page load */}
      <div
        className="spotlightOn"
        style={{
          position: "absolute", top: 0, left: 0, width: "55%", height: "30%",
          background: "radial-gradient(ellipse at 8% 3%, rgba(255,255,255,0.5), transparent 60%)",
          animationDelay: "0.3s",
        }}
      />
      {/* right spotlight switches on a beat later */}
      <div
        className="spotlightOn"
        style={{
          position: "absolute", top: 0, right: 0, width: "55%", height: "30%",
          background: "radial-gradient(ellipse at 92% 3%, rgba(255,255,255,0.5), transparent 60%)",
          animationDelay: "0.9s",
        }}
      />
      {/* dark veil lifts once both lights are on, revealing the carpet and press line */}
      <div className="veilLift" style={{ position: "absolute", inset: 0, background: "#000000", pointerEvents: "none" }} />
      {/* camera flashes, blinking continuously once revealed */}
      <div>
        {flashSpots.map((f, i) => (
          <div
            key={i}
            className="pap-flash"
            style={{
              position: "absolute",
              left: `${f.x}%`,
              top: `${f.y}%`,
              width: 6,
              height: 6,
              borderRadius: "50%",
              background: "#FFFFFF",
              transform: "translate(-50%,-50%)",
              animationDelay: `${1.8 + (i * 733) % 4000 / 1000}s`,
            }}
          />
        ))}
      </div>
      {/* slow diagonal shine sweeping across the whole scene, for extra shimmer */}
      <div className="heroShine" aria-hidden="true" />
      {/* Bottom fade, landing on the sky colour rather than pure black so the
          carpet dissolves into the starfield instead of butting against it. */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(5,4,10,0) 55%, rgba(5,4,10,0.65) 86%, #05040A 100%)",
        }}
      />
    </div>
  );
};

// ---------------------------------------------------------------------------
// FlipCard — real 3D rotateY flip, custom line icon on front.
// ---------------------------------------------------------------------------
const FlipCard = ({ title, copy, icon, tall = false }) => {
  const [flipped, setFlipped] = useState(false);
  return (
    <div onClick={() => setFlipped((f) => !f)} style={{ perspective: 900, height: tall ? 210 : 168, cursor: "pointer" }}>
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          transformStyle: "preserve-3d",
          transition: "transform 0.65s cubic-bezier(.2,.8,.2,1)",
          transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backfaceVisibility: "hidden",
            // translucent, so the sky keeps showing through the card and it
            // reads as something floating rather than a tile laid on top
            background:
              "radial-gradient(ellipse at 50% 40%, rgba(58,4,10,0.62), rgba(5,4,10,0.30) 72%)",
            border: "1px solid rgba(201,154,58,0.16)",
            borderRadius: 10,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            padding: 18,
          }}
        >
          <Icon name={icon} size={28} />
          <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 15.5, color: "#F1E9E4", textAlign: "center", fontWeight: 600, marginTop: 12 }}>
            {title}
          </div>
          <div className="label" style={{ fontSize: 7.5, color: "#C4C9CD", marginTop: 10 }}>Tap to read</div>
        </div>
        <div
          style={{
            position: "absolute",
            inset: 0,
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
            // the old face was light grey with dark text, which punched a hole
            // in the night sky every time a card turned; keep the back in the
            // same world as the front
            background:
              "radial-gradient(ellipse at 50% 40%, rgba(24,10,32,0.90), rgba(5,4,10,0.78) 76%)",
            border: "1px solid rgba(201,154,58,0.22)",
            borderRadius: 10,
            display: "flex",
            alignItems: "center",
            padding: 18,
          }}
        >
          <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300, fontSize: 12.5, color: "#E4D7CF", lineHeight: 1.6, margin: 0 }}>
            {copy}
          </p>
        </div>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// Coverflow — real 3D perspective card carousel.
// ---------------------------------------------------------------------------
const Coverflow = ({ items, renderCard, cardW = 210, height = 280, arrows = false }) => {
  const trackRef = useRef(null);
  // Measured, not assumed. This used to hardcode a 480px viewport in both the
  // padding and the centre calculation, which is invisible while the whole
  // site is a 480px column and badly wrong the moment it is not.
  const [view, setView] = useState({ x: 0, w: 0, max: 0 });

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const update = () =>
      setView({ x: el.scrollLeft, w: el.clientWidth, max: el.scrollWidth - el.clientWidth });
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [cardW]);

  const pad = (view.w - cardW) / 2;
  const step = (n) => trackRef.current?.scrollBy({ left: n * (cardW + 20), behavior: "smooth" });

  return (
    <div style={{ position: "relative" }}>
    {arrows && (
      <>
        <RailArrow dir="prev" onClick={() => step(-1)} disabled={view.x < 4} />
        <RailArrow dir="next" onClick={() => step(1)} disabled={view.x > (view.max || 0) - 4} />
      </>
    )}
    <div
      ref={trackRef}
      style={{
        display: "flex",
        gap: 20,
        overflowX: "auto",
        padding: `20px calc(50% - ${cardW / 2}px)`,
        scrollSnapType: "x mandatory",
      }}
    >
      {items.map((it, i) => {
        const cardCenter = pad + i * (cardW + 20) + cardW / 2;
        const viewportCenter = view.x + view.w / 2;
        const dist = view.w ? (cardCenter - viewportCenter) / cardW : i === 0 ? 0 : 2;
        const scale = Math.max(0.86, 1 - Math.abs(dist) * 0.1);
        const opacity = Math.max(0.55, 1 - Math.abs(dist) * 0.22);
        return (
          <div
            key={i}
            style={{
              minWidth: cardW,
              height,
              scrollSnapAlign: "center",
              transform: `scale(${scale})`,
              transition: "transform 0.05s linear",
              opacity,
              flexShrink: 0,
            }}
          >
            {renderCard(it, i)}
          </div>
        );
      })}
    </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// GalaxyMap — the event gallery as a star chart.
//
// Each production is a star sitting in the field. Scroll sideways and the star
// nearest the centre lights up, throws a leader line, and its dossier unfolds
// on the end of it — the annotated-starmap language of a ship's console. The
// others stay as anonymous points of light until you reach them, so the
// section reads as a place you are moving through rather than a row of tiles.
//
// Positions are derived from the index rather than random, so a star does not
// jump to a new place in the sky on every re-render.
// ---------------------------------------------------------------------------
const GalaxyMap = ({ items, wide = false }) => {
  // A wider screen should show more sky and more of the neighbouring stars,
  // not the same phone-sized slide floating in the middle of a big window.
  const SLIDE_W = wide ? 360 : 244;
  const SLIDE_GAP = wide ? 44 : 26;
  const MAP_H = wide ? 560 : 430;
  const CARD_TOP = wide ? 176 : 132;
  const IMG_H = wide ? 280 : 196;

  const trackRef = useRef(null);
  const [view, setView] = useState({ x: 0, w: 0, max: 0 });

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const update = () =>
      setView({ x: el.scrollLeft, w: el.clientWidth, max: el.scrollWidth - el.clientWidth });
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [wide]);

  const step = (n) =>
    trackRef.current?.scrollBy({ left: n * (SLIDE_W + SLIDE_GAP), behavior: "smooth" });

  // matches the CSS padding below, which is expressed as calc so the first
  // paint is already centred instead of jumping once measured
  const pad = (view.w - SLIDE_W) / 2;

  return (
    <div style={{ position: "relative" }}>
      {wide && (
        <>
          <RailArrow dir="prev" onClick={() => step(-1)} disabled={view.x < 4} />
          <RailArrow dir="next" onClick={() => step(1)} disabled={view.x > view.max - 4} />
        </>
      )}
      {/* the galaxy this constellation sits in */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: "-6% -14%",
          pointerEvents: "none",
          background:
            "radial-gradient(ellipse 62% 34% at 32% 40%, rgba(86,64,150,0.24), transparent 68%)," +
            "radial-gradient(ellipse 48% 26% at 74% 62%, rgba(122,12,19,0.24), transparent 66%)," +
            "radial-gradient(ellipse 30% 18% at 52% 30%, rgba(210,196,255,0.10), transparent 70%)",
          filter: "blur(6px)",
        }}
      />

      <div
        ref={trackRef}
        style={{
          display: "flex",
          gap: SLIDE_GAP,
          overflowX: "auto",
          scrollSnapType: "x mandatory",
          padding: `0 calc(50% - ${SLIDE_W / 2}px)`,
          position: "relative",
        }}
      >
        {items.map((it, i) => {
          const centre = pad + i * (SLIDE_W + SLIDE_GAP) + SLIDE_W / 2;
          const dist = view.w
            ? (centre - (view.x + view.w / 2)) / (SLIDE_W + SLIDE_GAP)
            : i === 0
            ? 0
            : 2;
          const active = Math.max(0, Math.min(1, 1 - Math.abs(dist) * 1.25));

          const starX = SLIDE_W / 2 + (((i * 53) % 62) - 31);
          const starY = 28 + ((i * 29) % 22);
          const dx = SLIDE_W / 2 - starX;
          const dy = CARD_TOP - starY - 10;
          const len = Math.hypot(dx, dy);

          return (
            <div
              key={i}
              style={{
                minWidth: SLIDE_W,
                width: SLIDE_W,
                height: MAP_H,
                flexShrink: 0,
                scrollSnapAlign: "center",
                position: "relative",
              }}
            >
              {/* the leader line, drawn out from the star as it becomes active */}
              <svg
                aria-hidden="true"
                width={SLIDE_W}
                height={MAP_H}
                style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
              >
                <line
                  x1={starX}
                  y1={starY + 10}
                  x2={SLIDE_W / 2}
                  y2={CARD_TOP}
                  stroke="rgba(201,201,229,0.55)"
                  strokeWidth="1"
                  strokeDasharray={len}
                  strokeDashoffset={len * (1 - active)}
                  style={{ transition: "stroke-dashoffset 0.35s ease-out" }}
                />
                <circle
                  cx={SLIDE_W / 2}
                  cy={CARD_TOP}
                  r={2}
                  fill="rgba(226,226,245,0.9)"
                  opacity={active}
                  style={{ transition: "opacity 0.35s ease-out" }}
                />
              </svg>

              {/* the star itself */}
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  left: starX,
                  top: starY,
                  width: 0,
                  height: 0,
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    width: 6 + active * 5,
                    height: 6 + active * 5,
                    marginLeft: -(3 + active * 2.5),
                    marginTop: -(3 + active * 2.5),
                    borderRadius: "50%",
                    background: "#FFFDF7",
                    boxShadow: `0 0 ${5 + active * 16}px ${1 + active * 4}px rgba(255,247,228,${0.45 + active * 0.5}), 0 0 ${16 + active * 30}px ${4 + active * 10}px rgba(196,170,255,${0.14 + active * 0.28})`,
                    transition: "all 0.35s ease-out",
                  }}
                />
              </div>

              {/* the dossier on the end of the line */}
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  top: CARD_TOP,
                  opacity: 0.16 + active * 0.84,
                  transform: `scale(${0.9 + active * 0.1})`,
                  filter: `blur(${(1 - active) * 3.2}px)`,
                  transition: "opacity 0.35s ease-out, transform 0.35s ease-out, filter 0.35s ease-out",
                }}
              >
                <div
                  style={{
                    height: IMG_H,
                    borderRadius: 6,
                    overflow: "hidden",
                    position: "relative",
                    boxShadow: `0 18px 44px rgba(0,0,0,${0.35 + active * 0.3})`,
                  }}
                >
                  <img
                    src={it.src}
                    alt={it.caption}
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background: "linear-gradient(0deg, rgba(5,4,10,0.72), transparent 52%)",
                    }}
                  />
                </div>
                <div
                  className="label"
                  style={{
                    fontSize: 9,
                    color: "#E8E4F2",
                    letterSpacing: "0.18em",
                    marginTop: 12,
                    textAlign: "center",
                  }}
                >
                  {it.caption}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const StageButton = ({ children, href = "#" }) => {
  const [pressed, setPressed] = useState(false);
  return (
    <a
      href={href}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      onMouseLeave={() => setPressed(false)}
      onTouchStart={() => setPressed(true)}
      onTouchEnd={() => setPressed(false)}
      className="label shimmerBtn"
      style={{
        position: "relative",
        display: "inline-block",
        overflow: "hidden",
        fontSize: 11,
        padding: "16px 34px",
        color: "#161616",
        textDecoration: "none",
        background: "linear-gradient(180deg, #FFFFFF, #D8DBDD 45%, #F4F6F8 55%, #ABB0B4)",
        borderRadius: 3,
        transform: pressed ? "translateY(4px)" : "translateY(0)",
        boxShadow: pressed ? "0 2px 0 #6A6E72, 0 4px 10px rgba(0,0,0,0.4)" : "0 6px 0 #6A6E72, 0 14px 30px rgba(200,205,210,0.35)",
        transition: "transform 0.08s ease, box-shadow 0.08s ease",
      }}
    >
      <span style={{ position: "relative", zIndex: 1 }}>{children}</span>
      <span className="shimmerSweep" aria-hidden="true" />
    </a>
  );
};

// FAQ accordion row
const FaqRow = ({ q, a }) => {
  const [open, setOpen] = useState(false);
  return (
    <div
      onClick={() => setOpen((o) => !o)}
      style={{
        borderBottom: "1px solid rgba(201,154,58,0.18)",
        padding: "18px 4px",
        cursor: "pointer",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
        <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 14.5, color: "#F1E9E4", fontWeight: 600 }}>{q}</div>
        <div style={{ transform: open ? "rotate(90deg)" : "rotate(0deg)", transition: "transform 0.3s ease", flexShrink: 0 }}>
          <Icon name="chevron" size={16} />
        </div>
      </div>
      <div
        style={{
          maxHeight: open ? 200 : 0,
          overflow: "hidden",
          transition: "max-height 0.4s ease",
        }}
      >
        <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300, fontSize: 13, color: "#B99F94", lineHeight: 1.7, marginTop: 12 }}>{a}</p>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------------------
// SpaceBackdrop — the deep sky the stars sit in.
//
// Fixed to the viewport rather than painted on the scrolling container, so the
// sky stays put while the page moves over it. Two faint nebulae keep it from
// reading as flat black: crimson low, to tie back to the carpet, and indigo
// high, to give the eye somewhere cooler to rest.
// ---------------------------------------------------------------------------
const SpaceBackdrop = () => (
  <div
    aria-hidden="true"
    style={{
      position: "fixed",
      inset: 0,
      width: "100%",
      height: "100%",
      pointerEvents: "none",
      zIndex: 0,
      background:
        "radial-gradient(ellipse 120% 60% at 50% 108%, rgba(122,12,19,0.30), transparent 62%)," +
        "radial-gradient(ellipse 90% 50% at 82% -8%, rgba(46,38,96,0.34), transparent 60%)," +
        "radial-gradient(ellipse 70% 40% at 12% 30%, rgba(70,26,52,0.20), transparent 65%)," +
        "#05040A",
    }}
  />
);

// ---------------------------------------------------------------------------
// Starfield — a real night sky behind the whole page, drawn on canvas.
//
// Hand-placed SVG sparkles read as decoration; a sky reads as a place. What
// sells it is variety, so nothing here is uniform: stars sit in three depth
// layers that drift at different rates as you scroll, sizes follow a curve
// that yields many faint pinpricks and only a handful of bright ones, and
// colour runs from warm white through to faint blue the way real starlight
// does. Each star twinkles on its own period, and the brightest few get a
// diffraction cross — the flare a camera lens puts on a bright point, which
// is exactly the vocabulary of this site.
// ---------------------------------------------------------------------------
const Starfield = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let stars = [];
    let shooting = null;
    let nextShooting = 4000 + Math.random() * 6000;

    // starlight, warm through cool — no pure #FFF, which always reads as pixels
    const TINTS = [
      [255, 244, 232], [255, 249, 242], [255, 255, 255],
      [232, 240, 255], [206, 226, 255], [255, 236, 214],
    ];

    const build = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // density by area, so a phone and a desktop column feel equally deep
      const count = Math.round((w * h) / 1900);
      stars = Array.from({ length: count }, () => {
        const depth = Math.random();
        // cubed distribution: mostly faint dust, a few real stars
        const mag = Math.pow(Math.random(), 3);
        const tint = TINTS[(Math.random() * TINTS.length) | 0];
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          r: 0.35 + mag * 1.5,
          base: 0.28 + mag * 0.72,
          tint,
          depth: 0.25 + depth * 0.75,
          phase: Math.random() * Math.PI * 2,
          speed: 0.4 + Math.random() * 1.5,
          cross: mag > 0.82,
        };
      });
    };

    const paint = (t, scrollY, vel) => {
      ctx.clearRect(0, 0, w, h);

      const span = h + 40;
      for (const s of stars) {
        // Nearer stars slide further as the page moves: parallax depth.
        // Wrapped with a true modulo rather than a single correction — a lone
        // "if it went negative, add a span" only rescues one turn, so on a long
        // page the fast layers drift off the bottom and the top of the sky
        // empties out.
        const y = ((((s.y - scrollY * s.depth * 0.06) % span) + span) % span) - 20;

        const tw = reduced ? 1 : 0.72 + 0.28 * Math.sin(t * 0.001 * s.speed + s.phase);
        const a = s.base * tw;
        const [r, g, b] = s.tint;

        // Move fast and the stars smear, the way a long exposure records
        // travel. Nearer stars smear more, which is what sells it as depth
        // rather than a blur filter over the whole sky.
        // Capped low on purpose: past roughly 25px the sky stops reading as
        // motion blur and starts reading as falling rain.
        const streak = Math.min(Math.abs(vel) * s.depth * 0.16, 25);

        if (streak > 1.2) {
          const dir = vel > 0 ? -1 : 1;
          const g2 = ctx.createLinearGradient(s.x, y, s.x, y + streak * dir);
          g2.addColorStop(0, `rgba(${r},${g},${b},${a})`);
          g2.addColorStop(1, `rgba(${r},${g},${b},0)`);
          ctx.strokeStyle = g2;
          ctx.lineWidth = s.r * 1.6;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(s.x, y);
          ctx.lineTo(s.x, y + streak * dir);
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.fillStyle = `rgba(${r},${g},${b},${a})`;
          ctx.arc(s.x, y, s.r, 0, Math.PI * 2);
          ctx.fill();
        }

        // the lens flare only belongs on a point of light, not on a smear
        if (s.cross && streak <= 1.2) {
          // soft halo plus a lens cross, the way a bright point actually flares
          const halo = ctx.createRadialGradient(s.x, y, 0, s.x, y, s.r * 7);
          halo.addColorStop(0, `rgba(${r},${g},${b},${a * 0.5})`);
          halo.addColorStop(1, "rgba(0,0,0,0)");
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(s.x, y, s.r * 7, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = `rgba(${r},${g},${b},${a * 0.32})`;
          ctx.lineWidth = 0.6;
          const arm = s.r * 5;
          ctx.beginPath();
          ctx.moveTo(s.x - arm, y);
          ctx.lineTo(s.x + arm, y);
          ctx.moveTo(s.x, y - arm);
          ctx.lineTo(s.x, y + arm);
          ctx.stroke();
        }
      }

      if (shooting) {
        const { x, y, len, ang, life } = shooting;
        const dx = Math.cos(ang) * len;
        const dy = Math.sin(ang) * len;
        const trail = ctx.createLinearGradient(x, y, x - dx, y - dy);
        trail.addColorStop(0, `rgba(255,252,245,${0.85 * life})`);
        trail.addColorStop(1, "rgba(255,252,245,0)");
        ctx.strokeStyle = trail;
        ctx.lineWidth = 1.4;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x - dx, y - dy);
        ctx.stroke();
      }
    };

    let raf = 0;
    let last = performance.now();
    let lastY = window.scrollY;
    let vel = 0;
    const loop = (t) => {
      const dt = Math.min(t - last, 48);
      last = t;

      // Damped scroll velocity in px per frame. Smoothing matters more than
      // accuracy here: raw deltas make the streaks strobe, while an eased
      // value stretches on the push and relaxes back as you settle.
      const y = window.scrollY;
      const raw = ((y - lastY) / Math.max(dt, 1)) * 16;
      lastY = y;
      vel += (raw - vel) * 0.16;
      if (Math.abs(vel) < 0.05) vel = 0;

      if (!reduced) {
        nextShooting -= dt;
        if (!shooting && nextShooting <= 0) {
          const ang = Math.PI * (0.13 + Math.random() * 0.12);
          shooting = {
            x: Math.random() * w * 0.6,
            y: Math.random() * h * 0.35,
            ang,
            len: 60 + Math.random() * 70,
            life: 1,
            vel: 0.55 + Math.random() * 0.35,
          };
          nextShooting = 7000 + Math.random() * 11000;
        }
        if (shooting) {
          shooting.x += Math.cos(shooting.ang) * shooting.vel * dt;
          shooting.y += Math.sin(shooting.ang) * shooting.vel * dt;
          shooting.life -= dt / 900;
          if (shooting.life <= 0) shooting = null;
        }
      }

      paint(t, window.scrollY, reduced ? 0 : vel);
      raf = requestAnimationFrame(loop);
    };

    build();
    if (reduced) {
      paint(0, 0, 0);
    } else {
      raf = requestAnimationFrame(loop);
    }

    const onResize = () => {
      build();
      if (reduced) paint(0, 0, 0);
    };
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 0,
      }}
    />
  );
};

function RedCarpetStage() {
  const { isTablet, isDesktop, isWide } = useViewport();
  const [scrollY, setScrollY] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // scroll is locked for the length of the intro sequence, so people always
  // see both spotlights switch on and the veil lift before they can move on
  const INTRO_MS = 2700;
  const [introLocked, setIntroLocked] = useState(true);
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const preventScroll = (e) => e.preventDefault();
    window.addEventListener("wheel", preventScroll, { passive: false });
    window.addEventListener("touchmove", preventScroll, { passive: false });
    const t = setTimeout(() => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("wheel", preventScroll);
      window.removeEventListener("touchmove", preventScroll);
      setIntroLocked(false);
    }, INTRO_MS);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("wheel", preventScroll);
      window.removeEventListener("touchmove", preventScroll);
    };
  }, []);

  const heroProgress = Math.min(scrollY / 700, 1);

  const services = [
    { title: "Production", icon: "clapper", copy: "Campaign shoots, short films, music videos, TVCs, and FLIP content, produced end to end." },
    { title: "Shows & Concerts", icon: "trophy", copy: "Award shows, Sunburn-scale concerts, destination shows, fashion shows, and sport events." },
    { title: "Retail & Launches", icon: "spark", copy: "Brand launches and product launches staged with genuine theatre and a real sense of occasion." },
    { title: "Conferences & Roadshows", icon: "mic", copy: "Conferences, meets, and multi-city roadshows, run with the same discipline as a premiere." },
    { title: "Visual Merchandising", icon: "building", copy: "In-store and event visual merchandising that carries the brand through to the last detail." },
    { title: "Artist Management", icon: "camera", copy: "Actors, singers, anchors, comedians, and motivational speakers, booked and managed end to end." },
  ];

  const stats = [
    { n: "500+", l: "Top Brands" },
    { n: "5,000+", l: "Events" },
    { n: "8,000+", l: "Shoots" },
    { n: "9,000+", l: "Clients" },
  ];

  const work = [
    { city: "Mumbai", label: "Cine Icons Gala" },
    { city: "Dubai", label: "Horizon Fashion Week" },
    { city: "London", label: "Meridian Premiere" },
    { city: "Singapore", label: "Apex Summit" },
    { city: "New York", label: "Vantage Launch" },
  ];

  const process = [
    { n: "01", t: "Brief & Concept", d: "We learn the occasion, the audience, and the moment you want people to remember." },
    { n: "02", t: "Design & Permits", d: "Staging, lighting, press logistics, and every permit sorted before load-in." },
    { n: "03", t: "Production Day", d: "Full run-of-show, live coordination, and a team that doesn't need reminding twice." },
    { n: "04", t: "Wrap & Report", d: "Press coverage, footage, and a debrief on what worked for the next one." },
  ];

  const testimonials = [
    { quote: "They ran our premiere like it was their own film. Every press beat landed on time.", name: "S. Kapoor", role: "Studio Head, Mumbai" },
    { quote: "Our product launch finally felt like an event, not a meeting with catering.", name: "R. Alavi", role: "VP Marketing, Dubai" },
    { quote: "Eighteen years of award shows and I've never had a smoother backstage.", name: "T. Ellison", role: "Show Producer, London" },
    { quote: "They treated our leadership summit with the same precision as a red carpet.", name: "M. Tan", role: "COO, Singapore" },
  ];

  const clients = [
    GODREJ_SRC, TVS_SRC, LT_SRC, RPG_SRC, SBI_SRC, JNJ_SRC,
    ASIANPAINTS_SRC, MCDONALDS_SRC, DOMINOS_SRC, IBJA_SRC, GITANJALI_SRC, TITAN_SRC,
    FBB_SRC, MAINLANDCHINA_SRC, BIGBAZAAR_SRC, HOPPIPOLA_SRC, VODAFONE_SRC, FORTIS_SRC,
  ];

  const press = [PRESS_FILMFARE_SRC, PRESS_IPL_SRC, PRESS_SUNBURN_SRC];

  const gallery = [
    { src: GALLERY1_SRC, caption: "Brand Factory activation" },
    { src: GALLERY2_SRC, caption: "Live stage performance" },
    { src: G_AMITABH_SRC, caption: "Talent meet & greet" },
    { src: G_CRICKET_SRC, caption: "Stadium-scale production" },
    { src: G_JACKET_SRC, caption: "Fashion showcase" },
    { src: G_CAPRESE_SRC, caption: "Runway production" },
    { src: G_SPARK_SRC, caption: "Spark 2017 conference" },
    { src: G_IBJA_SRC, caption: "IBJA Gold press event" },
  ];

  const faqs = [
    { q: "How far in advance should we book?", d: "For premieres and award shows, 8–12 weeks. Corporate launches can move faster, 3–4 weeks, but earlier always gives us more room on permits and press." },
    { q: "Do you handle press accreditation?", d: "Yes, full press list management, accreditation, step-and-repeat branding, and on-ground media coordination are all part of our standard scope." },
    { q: "Can you produce events outside India?", d: "We run productions across Mumbai, Dubai, London, and Singapore, with a network that extends further for one-off international bookings." },
    { q: "What's included in a corporate package?", d: "Staging, lighting, run-of-show, talent or speaker logistics, and a dedicated production lead from first brief to wrap report." },
  ];

  const haloRotate = (scrollY * 0.05) % 360;

  return (
    <div
      style={{
        position: "relative",
        fontFamily: "'Playfair Display', 'Georgia', serif",
        // deep sky, biased violet rather than neutral black so the crimson
        // brand colour reads as warm against it instead of muddy
        background: "#05040A",
        color: "#F1E9E4",
        overflowX: "hidden",
        width: "100%",
      }}
    >
      <style>{`
        * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
        body { margin: 0; }
        .label { font-family: 'Jost', sans-serif; letter-spacing: 0.24em; text-transform: uppercase; }
        a { color: inherit; }
        input, textarea { font-family: 'Jost', sans-serif; }
        ::selection { background: #7A0C13; color: #F1E9E4; }
        ::-webkit-scrollbar { display: none; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-25%); } }
        .pap-flash { opacity: 0; animation: papTwinkle 4s ease-in-out infinite; }
        @keyframes papTwinkle {
          0%, 100% { opacity: 0; transform: translate(-50%,-50%) scale(0.6); }
          90% { opacity: 0; transform: translate(-50%,-50%) scale(0.6); }
          93% { opacity: 1; transform: translate(-50%,-50%) scale(2.8); filter: drop-shadow(0 0 8px #FFFFFF) drop-shadow(0 0 20px #F4F6F8); }
          97% { opacity: 0.25; transform: translate(-50%,-50%) scale(1); }
        }
        .spotlightOn { opacity: 0; animation: spotlightOnKey 0.7s ease-out forwards; }
        @keyframes spotlightOnKey { from { opacity: 0; } to { opacity: 1; } }
        .veilLift { opacity: 1; animation: veilLiftKey 1.1s ease-out forwards; animation-delay: 1.4s; }
        @keyframes veilLiftKey { from { opacity: 1; } to { opacity: 0; } }
        .shimmerSweep {
          position: absolute;
          top: 0; left: -60%;
          width: 40%; height: 100%;
          background: linear-gradient(115deg, transparent, rgba(255,255,255,0.85), transparent);
          transform: skewX(-20deg);
          animation: shimmerSweepKey 2.8s ease-in-out infinite;
        }
        @keyframes shimmerSweepKey {
          0%, 25% { left: -60%; }
          75%, 100% { left: 130%; }
        }
        .twinkleStar { animation: twinkleStarKey 2.4s ease-in-out infinite; }
        @keyframes twinkleStarKey {
          0%, 100% { opacity: 0.2; transform: scale(0.7) rotate(0deg); }
          50% { opacity: 1; transform: scale(1.25) rotate(20deg); filter: drop-shadow(0 0 5px #FFFFFF); }
        }
        .heroShine {
          position: absolute;
          top: 0; left: -70%;
          width: 40%; height: 100%;
          background: linear-gradient(115deg, transparent, rgba(255,255,255,0.14), transparent);
          transform: skewX(-20deg);
          animation: heroShineKey 6s ease-in-out infinite;
          pointer-events: none;
        }
        @keyframes heroShineKey {
          0%, 40% { left: -70%; }
          70%, 100% { left: 140%; }
        }
        .navLink { position: relative; transition: color 0.25s ease; }
        .navLink::after {
          content: "";
          position: absolute;
          left: 0; right: 0; bottom: -6px;
          height: 1px;
          background: rgba(201,154,58,0.9);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.3s cubic-bezier(.16,.84,.28,1);
        }
        .navLink:hover { color: #F1E9E4; }
        .navLink:hover::after { transform: scaleX(1); }
        a:focus-visible, button:focus-visible {
          outline: 2px solid rgba(201,154,58,0.9);
          outline-offset: 3px;
        }
        html { scroll-behavior: smooth; }
        @media (prefers-reduced-motion: reduce) {
          html { scroll-behavior: auto; }
          * { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
        }
      `}</style>

      <SpaceBackdrop />
      <Starfield />

      {/* Everything below rides above the sky. Both backdrop layers are fixed
          and positioned, which would otherwise paint them over the page's
          in-flow content; this wrapper puts the whole document in front. */}
      <div style={{ position: "relative", zIndex: 1 }}>

      {/* ================= NAV — floats over the hero, never above it =========
          Fixed rather than sticky so the carpet runs edge to edge under it.
          Pinned to the same centred column as the page, since a fixed element
          would otherwise size itself to the whole viewport. ================= */}
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          // Clears the status bar and camera cutout. Without the safe-area
          // inset the chip sits under the notch on a phone, which is what
          // made it look like it was bleeding off the top edge.
          paddingTop: "calc(env(safe-area-inset-top, 0px) + 16px)",
          paddingBottom: 16,
          background: scrollY > 30 ? "rgba(5,4,10,0.82)" : "transparent",
          backdropFilter: scrollY > 30 ? "blur(12px)" : "none",
          borderBottom: scrollY > 30 ? "1px solid rgba(201,154,58,0.18)" : "1px solid transparent",
          transition: "background 0.35s ease, backdrop-filter 0.35s ease, border-color 0.35s ease",
        }}
      >
        <div style={{ ...shell(), display: "flex", alignItems: "center", justifyContent: "space-between", gap: 20 }}>
          {/* On a phone the mark is already the centrepiece of the hero right
              below, so repeating it in the bar is noise. On desktop the bar is
              wide and the hero mark scrolls away, so it earns its place. */}
          {isDesktop ? (
            <a href="#top" style={{ display: "flex", alignItems: "center", textDecoration: "none", opacity: scrollY > 30 ? 1 : 0, transition: "opacity 0.4s ease", pointerEvents: scrollY > 30 ? "auto" : "none" }}>
              <img src={LOGO_SRC} alt="Red Carpet Production Worldwide" style={{ height: 30, width: "auto", display: "block" }} />
            </a>
          ) : (
            <span />
          )}

          <div style={{ display: "flex", alignItems: "center", gap: "clamp(18px, 2.2vw, 34px)" }}>
            {isDesktop &&
              NAV_LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="label navLink"
                  style={{ fontSize: 10, color: "#C4C9CD", textDecoration: "none", textShadow: "0 1px 6px rgba(0,0,0,0.85)" }}
                >
                  {l.label}
                </a>
              ))}
            <button
              type="button"
              className="label"
              style={{
                fontSize: 9.5,
                padding: "10px 15px",
                border: "1px solid rgba(201,154,58,0.45)",
                borderRadius: 3,
                color: "#C4C9CD",
                // its own backing, so it stays readable against the bright part
                // of the carpet before the nav picks up a background on scroll
                background: "rgba(5,4,10,0.42)",
                backdropFilter: "blur(6px)",
                textShadow: "0 1px 6px rgba(0,0,0,0.85)",
                cursor: "pointer",
                font: "inherit",
                letterSpacing: "0.24em",
                textTransform: "uppercase",
                lineHeight: 1,
              }}
            >
              {isDesktop ? "Enquire" : "Menu"}
            </button>
          </div>
        </div>
      </nav>

      {/* ================= HERO — full-bleed carpet photo ================= */}
      <section id="top" style={{ position: "relative", minHeight: "100svh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end", padding: "0 20px clamp(48px, 7vh, 96px)", overflow: "hidden" }}>
        <HeroCarpetScene progress={heroProgress} wide={isTablet} />

        <div style={{ position: "absolute", top: isDesktop ? "16%" : "9%", left: 0, right: 0, width: "100%", display: "flex", flexDirection: "column", alignItems: "center", padding: "0 24px", textAlign: "center" }}>
          <Reveal>
            <div style={{ position: "relative", width: "182px", maxWidth: "52vw", margin: "0 auto" }}>
              <img
                src={LOGO_SRC}
                alt="Red Carpet Production Worldwide"
                style={{
                  width: "100%",
                  height: "auto",
                  display: "block",
                  // Optical centring. The artwork is geometrically centred in
                  // its file, but the sparkles trailing off the upper right
                  // stretch the bounding box that way, which leaves the
                  // wordmark reading right of centre. Nudged back by a
                  // percentage rather than pixels so it holds at any size.
                  transform: "translateX(-4.4%)",
                  filter: "drop-shadow(0 10px 24px rgba(0,0,0,0.7))",
                }}
              />
            </div>
          </Reveal>

          {/* fills the gap the full-bleed hero opened up between mark and carpet */}
          <Reveal delay={0.5} depth={0.5}>
            <p
              style={{
                fontFamily: "'Playfair Display', serif",
                fontStyle: "italic",
                fontWeight: 500,
                fontSize: "clamp(19px, 2.6vw, 34px)",
                lineHeight: 1.4,
                color: "#F1E9E4",
                margin: "22px 0 0",
                textShadow: "0 2px 18px rgba(0,0,0,0.9), 0 0 34px rgba(122,12,19,0.5)",
                textWrap: "balance",
              }}
            >
              Where the stars come out.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.16}>
          <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300, fontSize: "clamp(15px, 1.5vw, 19px)", color: "#F1E4DA", maxWidth: "clamp(320px, 42vw, 560px)", textAlign: "center", margin: "0 auto", lineHeight: 1.7, textShadow: "0 2px 12px rgba(0,0,0,0.6)" }}>
            From premieres to product launches to boardrooms, the carpet rolls out for you.
          </p>
        </Reveal>

        <Reveal delay={0.3}>
          <div style={{ marginTop: 26 }}>
            <StageButton href="#contact">Create Your Moment</StageButton>
          </div>
        </Reveal>

        <div
          className="label"
          style={{
            position: "absolute", bottom: 16, fontSize: 8.5, color: "rgba(241,233,228,0.55)", letterSpacing: "0.3em",
            opacity: introLocked ? 0 : 1,
            transition: "opacity 0.5s ease",
          }}
        >
          Scroll to walk in ↓
        </div>
      </section>

      {/* ================= EVENT TYPES — horizontal marquee, what we do ================= */}
      <div style={{ position: "relative", zIndex: 2, padding: "14px 0", overflow: "hidden" }}>
        <div className="label" style={{ display: "flex", gap: 30, whiteSpace: "nowrap", fontSize: 11, color: "#C9A99C", animation: "marquee 22s linear infinite", width: "max-content" }}>
          {Array(4)
            .fill(["Production", "Shows & Concerts", "Retail & Launches", "Conferences & Roadshows", "Visual Merchandising", "Artist Management"])
            .flat()
            .map((t, i) => (
              <span key={i}>{t} ·</span>
            ))}
        </div>
      </div>

      {/* ================= GALLERY — the work as a star chart ================= */}
      <section style={{ padding: "52px 0 18px" }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: 18, padding: "0 22px" }}>
            <div className="label" style={{ fontSize: 10, color: "#C4C9CD", marginBottom: 12 }}>From The Field</div>
            <h2 style={{ fontSize: "clamp(22px, 3vw, 38px)", fontWeight: 700, color: "#F1E9E4", margin: 0 }}>On Site, On Stage</h2>
          </div>
        </Reveal>
        <GalaxyMap items={gallery} wide={isDesktop} />
        <div className="label" style={{ textAlign: "center", fontSize: 8, color: "#7A655C", marginTop: 6 }}>{isDesktop ? "use the arrows to travel the constellation" : "swipe along the constellation"}</div>
      </section>

      {/* ================= STATS ================= */}
      <section style={{ ...shell(), display: "grid", gridTemplateColumns: isTablet ? "repeat(4, 1fr)" : "1fr 1fr", gap: "clamp(14px, 2vw, 30px)", padding: "clamp(40px, 6vw, 76px) clamp(20px, 5vw, 56px)" }}>
        {stats.map((s, i) => (
          <Reveal delay={i * 0.06} depth={0.8} key={s.l}>
            {/* no panel: the figure carries itself, lit rather than framed */}
            <Scrim strength={0.55} spread="70%">
              <div style={{ padding: "18px 10px", textAlign: "center" }}>
                <div style={{ fontSize: "clamp(30px, 4.4vw, 54px)", fontWeight: 700, color: "#EDEFF1", textShadow: "0 0 22px rgba(196,201,205,0.32), 0 2px 10px rgba(0,0,0,0.7)" }}>{s.n}</div>
                <div className="label" style={{ fontSize: "clamp(8.5px, 0.9vw, 11px)", color: "#B99F94", marginTop: 7 }}>{s.l}</div>
              </div>
            </Scrim>
          </Reveal>
        ))}
      </section>

      {/* ================= ABOUT ================= */}
      <section id="studio" style={{ ...shell(820), paddingBottom: "clamp(50px, 7vw, 90px)", textAlign: isDesktop ? "center" : "left" }}>
        <Reveal>
          <Scrim strength={0.78}>
            <div style={{ padding: "26px 20px" }}>
              <div className="label" style={{ fontSize: 10, color: "#C4C9CD", marginBottom: 14 }}>The Studio</div>
              <h2 style={{ fontSize: "clamp(23px, 3.2vw, 40px)", fontWeight: 600, lineHeight: 1.25, margin: 0, color: "#F1E9E4", textWrap: "balance" }}>
                Two worlds, one entrance: glamour and business, staged the same way.
              </h2>
              <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300, color: "#C9B2A8", lineHeight: 1.85, marginTop: 18, fontSize: "clamp(14px, 1.25vw, 17px)", maxWidth: "62ch", marginLeft: "auto", marginRight: "auto" }}>
                Nearly two decades staging premieres and Fortune-500 launches with the same discipline — permits, press logistics, run-of-show — so the only thing anyone remembers is the walk itself.
              </p>
            </div>
          </Scrim>
        </Reveal>
      </section>

      {/* ================= SERVICES — flip cards ================= */}
      <section id="services" style={{ padding: "0 0 clamp(50px, 7vw, 90px)" }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: 8, padding: "0 22px" }}>
            <div className="label" style={{ fontSize: 10, color: "#C4C9CD", marginBottom: 12, display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}><svg className="twinkleStar" width="9" height="9" viewBox="0 0 24 24" style={{ animationDelay: "0.4s" }}><path d="M12 0 L14.2 9.2 L24 12 L14.2 14.8 L12 24 L9.8 14.8 L0 12 L9.8 9.2 Z" fill="#C4C9CD" /></svg>What We Produce</div>
            <h2 style={{ fontSize: "clamp(24px, 3vw, 38px)", fontWeight: 700, margin: "0 0 6px", color: "#F1E9E4" }}>Six Stages, One Standard</h2>
            <p className="label" style={{ fontSize: 8, color: "#7A655C", fontWeight: 400, letterSpacing: "0.12em" }}>tap a card to flip it</p>
          </div>
        </Reveal>
        <div style={{ ...shell(), display: "grid", gridTemplateColumns: isDesktop ? "repeat(3, 1fr)" : "1fr 1fr", gap: "clamp(12px, 1.6vw, 22px)", paddingTop: 20 }}>
          {services.map((s, i) => (
            <Reveal delay={i * 0.05} key={s.title}>
              <FlipCard title={s.title} copy={s.copy} icon={s.icon} tall={isDesktop} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ================= PROCESS ================= */}
      <section style={{ ...shell(), paddingBottom: "clamp(54px, 7vw, 96px)" }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: 30 }}>
            <div className="label" style={{ fontSize: 10, color: "#C4C9CD", marginBottom: 12 }}>How We Work</div>
            <h2 style={{ fontSize: "clamp(24px, 3vw, 38px)", fontWeight: 700, color: "#F1E9E4", margin: 0 }}>From Brief To Curtain Up</h2>
          </div>
        </Reveal>
        <div style={{ display: isDesktop ? "grid" : "flex", gridTemplateColumns: isDesktop ? "repeat(4, 1fr)" : undefined, flexDirection: isDesktop ? undefined : "column", gap: isDesktop ? 30 : 2 }}>
          {process.map((p, i) => (
            <Reveal delay={i * 0.08} key={p.n}>
              {/* the rule runs along the top of the row on desktop, down the
                  side on phone, so it reads as a sequence either way */}
              <div style={{ display: "flex", flexDirection: isDesktop ? "column" : "row", gap: isDesktop ? 12 : 16, padding: isDesktop ? "22px 0 0" : "16px 4px", borderLeft: isDesktop ? "none" : "2px solid rgba(201,154,58,0.3)", borderTop: isDesktop ? "2px solid rgba(201,154,58,0.3)" : "none", paddingLeft: isDesktop ? 0 : 18 }}>
                <div style={{ fontSize: "clamp(22px, 2.4vw, 30px)", fontWeight: 700, color: "#C4C9CD", fontFamily: "'Playfair Display', serif", minWidth: 34 }}>{p.n}</div>
                <div>
                  <div style={{ fontSize: "clamp(15.5px, 1.4vw, 19px)", fontWeight: 600, color: "#F1E9E4", marginBottom: 4 }}>{p.t}</div>
                  <div style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300, fontSize: "clamp(12.5px, 1.1vw, 15px)", color: "#B99F94", lineHeight: 1.65 }}>{p.d}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ================= WORK — 3D coverflow ================= */}
      <section id="work" style={{ padding: "0 0 clamp(20px, 3vw, 44px)" }}>
        <Reveal>
          <div style={{ textAlign: "center", padding: "0 22px" }}>
            <div className="label" style={{ fontSize: 10, color: "#C4C9CD", marginBottom: 12, display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}><svg className="twinkleStar" width="9" height="9" viewBox="0 0 24 24" style={{ animationDelay: "0.4s" }}><path d="M12 0 L14.2 9.2 L24 12 L14.2 14.8 L12 24 L9.8 14.8 L0 12 L9.8 9.2 Z" fill="#C4C9CD" /></svg>Recent Arrivals</div>
            <h2 style={{ fontSize: "clamp(22px, 3vw, 38px)", fontWeight: 700, color: "#F1E9E4", margin: 0 }}>Selected Productions</h2>
          </div>
        </Reveal>
        <Coverflow
          items={work}
          cardW={isDesktop ? 340 : 210}
          height={isDesktop ? 400 : 280}
          arrows={isDesktop}
          renderCard={(w) => (
            // no frame: a warm glow hanging in the dark, with the name on it
            <div style={{ width: "100%", height: "100%", position: "relative" }}>
              <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 62%, rgba(122,12,19,0.58) 0%, rgba(58,4,10,0.30) 46%, transparent 74%)" }} />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(0deg, rgba(5,4,10,0.82), transparent 58%)" }} />
              <div style={{ position: "absolute", bottom: 20, left: 20, right: 20 }}>
                <div className="label" style={{ fontSize: 9, color: "#C4C9CD", marginBottom: 6 }}>{w.city}</div>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 19, color: "#F1E9E4" }}>{w.label}</div>
              </div>
            </div>
          )}
        />
        <div className="label" style={{ textAlign: "center", fontSize: 8, color: "#7A655C" }}>{isDesktop ? "browse with the arrows" : "swipe to browse"}</div>
      </section>

      {/* ================= TESTIMONIALS — 3D coverflow ================= */}
      <section style={{ padding: "40px 0 20px" }}>
        <Reveal>
          <div style={{ textAlign: "center", padding: "0 22px" }}>
            <div className="label" style={{ fontSize: 10, color: "#C4C9CD", marginBottom: 12, display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}><svg className="twinkleStar" width="9" height="9" viewBox="0 0 24 24" style={{ animationDelay: "0.4s" }}><path d="M12 0 L14.2 9.2 L24 12 L14.2 14.8 L12 24 L9.8 14.8 L0 12 L9.8 9.2 Z" fill="#C4C9CD" /></svg>Client Words</div>
            <h2 style={{ fontSize: "clamp(22px, 3vw, 38px)", fontWeight: 700, color: "#F1E9E4", margin: 0 }}>What Walking With Us Feels Like</h2>
          </div>
        </Reveal>
        <Coverflow
          items={testimonials}
          cardW={isDesktop ? 360 : 230}
          height={isDesktop ? 260 : 210}
          arrows={isDesktop}
          renderCard={(t) => (
            <div style={{ width: "100%", height: "100%", padding: "22px 18px", background: "radial-gradient(ellipse at 50% 45%, rgba(5,4,10,0.82) 0%, rgba(5,4,10,0.55) 55%, transparent 82%)", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              <div>
                <Icon name="quote" size={22} />
                <p style={{ fontFamily: "'Jost', sans-serif", fontWeight: 300, fontStyle: "italic", fontSize: 13, color: "#E4D7CF", lineHeight: 1.6, marginTop: 10 }}>
                  {t.quote}
                </p>
              </div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#F1E9E4" }}>{t.name}</div>
                <div className="label" style={{ fontSize: 7.5, color: "#C4C9CD", marginTop: 3 }}>{t.role}</div>
              </div>
            </div>
          )}
        />
        <div className="label" style={{ textAlign: "center", fontSize: 8, color: "#7A655C" }}>{isDesktop ? "more with the arrows" : "swipe for more"}</div>
      </section>

      {/* ================= CLIENTS — real logos, moved down here so the page
           opens on the work and closes on the credentials, with the two logo
           walls reading as one block instead of interrupting the hero ====== */}
      <section style={{ position: "relative", zIndex: 2, padding: "44px 0 8px", overflow: "hidden" }}>
        <Reveal>
          <div className="label" style={{ fontSize: 10, color: "#C4C9CD", textAlign: "center", marginBottom: 16 }}>Trusted By</div>
        </Reveal>
        <div style={{ display: "flex", gap: 22, whiteSpace: "nowrap", animation: "marquee 30s linear infinite", width: "max-content" }}>
          {Array(3).fill(clients).flat().map((src, i) => (
            <div key={i} style={{ background: "#F1E9E4", borderRadius: 4, padding: "8px 12px", display: "flex", alignItems: "center", flexShrink: 0 }}>
              <img src={src} alt="" style={{ height: 26, width: "auto", display: "block" }} />
            </div>
          ))}
        </div>
      </section>

      {/* ================= PRESS — real logos ================= */}
      <section style={{ ...shell(), paddingTop: "clamp(34px, 4vw, 56px)", paddingBottom: "clamp(50px, 6vw, 80px)", textAlign: "center" }}>
        <Reveal>
          <div className="label" style={{ fontSize: 10, color: "#C4C9CD", marginBottom: 18 }}>As Featured In</div>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "center", gap: "16px 26px" }}>
            {press.map((src, i) => (
              <div key={i} style={{ background: "#F1E9E4", borderRadius: 4, padding: "10px 14px" }}>
                <img src={src} alt="" style={{ height: 22, width: "auto", display: "block" }} />
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* ================= FAQ ================= */}
      <section style={{ ...shell(820), paddingBottom: "clamp(54px, 7vw, 90px)" }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: 22 }}>
            <div className="label" style={{ fontSize: 10, color: "#C4C9CD", marginBottom: 12 }}>Questions</div>
            <h2 style={{ fontSize: "clamp(22px, 3vw, 38px)", fontWeight: 700, color: "#F1E9E4", margin: 0 }}>Before You Book</h2>
          </div>
        </Reveal>
        <div>
          {faqs.map((f, i) => (
            <Reveal delay={i * 0.05} key={f.q}>
              <FaqRow q={f.q} a={f.d} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ================= CONTACT — form ================= */}
      <section id="contact" style={{ ...shell(640), paddingTop: 20, paddingBottom: "clamp(70px, 9vw, 120px)", position: "relative" }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 90% 60% at 50% 30%, rgba(122,12,19,0.22), transparent 70%)", pointerEvents: "none" }} />
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: 26 }}>
            <div className="label" style={{ fontSize: 10, color: "#C4C9CD", marginBottom: 16 }}>Let's Build The Walk</div>
            <h2 style={{ fontSize: "clamp(25px, 3.4vw, 44px)", fontWeight: 700, margin: "0 auto", lineHeight: 1.25, color: "#F1E9E4", textWrap: "balance" }}>
              Tell us the date.<br />We'll light the stage.
            </h2>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <input placeholder="Your name" style={{ background: "rgba(26,5,7,0.6)", border: "1px solid rgba(201,154,58,0.3)", borderRadius: 4, padding: "14px 16px", color: "#F1E9E4", fontSize: 13.5 }} />
            <input placeholder="Email address" style={{ background: "rgba(26,5,7,0.6)", border: "1px solid rgba(201,154,58,0.3)", borderRadius: 4, padding: "14px 16px", color: "#F1E9E4", fontSize: 13.5 }} />
            <input placeholder="Event type (premiere, launch, summit...)" style={{ background: "rgba(26,5,7,0.6)", border: "1px solid rgba(201,154,58,0.3)", borderRadius: 4, padding: "14px 16px", color: "#F1E9E4", fontSize: 13.5 }} />
            <textarea placeholder="Tell us about the occasion" rows={4} style={{ background: "rgba(26,5,7,0.6)", border: "1px solid rgba(201,154,58,0.3)", borderRadius: 4, padding: "14px 16px", color: "#F1E9E4", fontSize: 13.5, resize: "none" }} />
            <div style={{ textAlign: "center", marginTop: 8 }}>
              <StageButton href="#">Send Enquiry</StageButton>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ================= FOOTER ================= */}
      <footer style={{ position: "relative", zIndex: 2, padding: "30px 22px", display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
        <div style={{ position: "relative", display: "inline-block" }}>
          <img src={LOGO_SRC} alt="Red Carpet Production Worldwide" style={{ height: 30, width: "auto", display: "block" }} />
          <svg className="twinkleStar" width="9" height="9" viewBox="0 0 24 24" style={{ position: "absolute", left: "2%", top: "40%" }}>
            <path d="M12 0 L14.2 9.2 L24 12 L14.2 14.8 L12 24 L9.8 14.8 L0 12 L9.8 9.2 Z" fill="#FFFFFF" />
          </svg>
        </div>
        <div className="label" style={{ fontSize: 9, color: "#7A655C", textAlign: "center" }}>
          © 2026 · Mumbai · Dubai · London · Singapore
        </div>
      </footer>

      </div>
    </div>
  );
}

export default RedCarpetStage;
