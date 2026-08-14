// ---------------------------------------------------------------------------
// Design tokens, taken from the logo rather than invented.
//
// RED is sampled from the flat field of the supplied artwork, averaged over
// four corners so JPEG ringing around the white letterforms cannot skew it:
// rgb(254, 1, 1). Everything else is built to serve it.
//
// A note on restraint, because it is a design decision and not an oversight:
// the brand red is a fully saturated primary. Flooded across every screen it
// reads as alarm, not luxury — the red houses that look expensive spend it
// decisively and surround it with quiet. So RED carries the hero, the figures,
// the contact block and every accent; IVORY and INK carry the reading.
// ---------------------------------------------------------------------------
export const C = {
  red: "#FE0101", // the logo's own red, exact
  redHot: "#FF2318", // a half-step up, for hovers and lit edges
  redDeep: "#A20505", // shadow side of the red, for depth in gradients
  redInk: "#3A0303", // near-black with red in it, for grounding red panels

  ink: "#151011", // warm near-black — body text, dark sections
  inkSoft: "#4A403F", // secondary text on ivory
  ivory: "#F7F3EE", // warm off-white — the reading ground
  ivoryDim: "#E9E1D8", // hairlines and wells on ivory

  // the mark is chrome, so the site has a chrome, used sparingly
  silver: "#C7CBCF",
  chrome: "linear-gradient(160deg,#FFFFFF 0%,#E4E7EA 26%,#9FA5AB 52%,#F2F4F6 74%,#B4BABF 100%)",
};

export const FONT = {
  display: "'Libre Bodoni', 'Playfair Display', Georgia, serif",
  body: "'Jost', 'Helvetica Neue', Arial, sans-serif",
};

// One shared easing so every motion on the page feels like the same hand.
export const EASE = "cubic-bezier(.16,.84,.28,1)";
