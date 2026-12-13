import React from "react";

// Shared style-frame primitives: literal, recognisable SVG objects with thick
// INK outlines, readable on the dark coloured-world backgrounds.
// Person/Police: x,y is the feet point. Person base height ~137 units.
// `color`/`arms` accepted as aliases for `c`/`arm` (scene files vary).
//
// High-fidelity detail system (flat explainer reference):
// light consistently from top-left; every object gets three tones —
// base colour, hard shadow on right/bottom shifted blue-purple (never
// black), thin highlight on left/top — plus a soft contact shadow on
// the ground. All detail is material-plausible and explainable.
export const INK = "#1A1A1A";
export const PAPER = "#FFFDF6";
export const RED = "#C1271B";
export const GOLD = "#E9A13B";
export const BLUE = "#2E5E8C";
export const GREEN = "#3E7C4F";
export const SKIN = "#E8B48C";
export const CREAM = "#FFF3C4";

// --- colour helpers (Claude Sonnet) ---------------------------------------
const mix = (hex: string, target: string, amt: number): string => {
  const parse = (h: string) => {
    h = h.replace("#", "");
    if (h.length === 3) h = h.split("").map((ch) => ch + ch).join("");
    if (!/^[0-9a-fA-F]{6}$/.test(h)) return null;
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  };
  const a = parse(hex), b = parse(target);
  if (!a || !b) return hex;
  return "#" + a.map((v, i) => Math.round(v + (b[i] - v) * amt).toString(16).padStart(2, "0")).join("");
};
const shade = (c: string): string => mix(c, "#2A2350", 0.38); // blue-purple hard shadow
const tint = (c: string): string => mix(c, "#FFF6E0", 0.45); // warm highlight
const hashStr = (s: string): number =>
  s.split("").reduce((h, ch) => (Math.imul(31, h) + ch.charCodeAt(0)) | 0, 0);

const SHADOW = "#241E4E"; // contact / drop shadow tone

type Arm = "down" | "up" | "out" | "fist" | "hold" | "point" | "none";

// Face shared by Person (r=17 @ -120) and Police (r=19 @ -124) via scale.
// Hair variants 0 side-swept / 1 spiky / 2 curly+bun (Claude Sonnet,
// adapted: no clipPath ids, features lowered below the hairline).
const Head: React.FC<{ cy: number; r: number; skin: string; hair: string; hv: number }> =
  ({ cy, r, skin, hair, hv }) => {
    const k = r / 17;
    return (
      <g transform={`translate(0 ${cy}) scale(${k})`}>
        {/* ears */}
        <ellipse cx="-17.5" cy="0" rx="3.4" ry="5" fill={skin} stroke={INK} strokeWidth="2.2" />
        <ellipse cx="17.5" cy="0" rx="3.4" ry="5" fill={shade(skin)} stroke={INK} strokeWidth="2.2" />
        {/* skull */}
        <circle cx="0" cy="0" r="17" fill={skin} stroke={INK} strokeWidth="3.5" />
        {/* right hard-shadow crescent + left highlight */}
        <path d="M17 0 A17 17 0 0 1 6 15.9 A20 20 0 0 0 12.5 -11.5 A17 17 0 0 1 17 0 Z"
          fill={shade(skin)} opacity="0.55" />
        <ellipse cx="-7" cy="-8" rx="6" ry="4.5" fill="#FFF" opacity="0.28"
          transform="rotate(-30 -7 -8)" />
        {/* brows, eyes with glint, nose, mouth */}
        <path d="M-9 -6.5 Q-5.5 -9 -2 -6.5 M2 -6.5 Q5.5 -9 9 -6.5" stroke={INK}
          strokeWidth="1.6" fill="none" strokeLinecap="round" />
        <circle cx="-5.5" cy="-1.5" r="2.1" fill={INK} />
        <circle cx="5.5" cy="-1.5" r="2.1" fill={INK} />
        <circle cx="-4.7" cy="-2.3" r="0.75" fill="#FFF" />
        <circle cx="6.3" cy="-2.3" r="0.75" fill="#FFF" />
        <path d="M0.5 1.5 Q2.2 4 0.2 5.2" stroke={shade(skin)} strokeWidth="1.4"
          fill="none" strokeLinecap="round" />
        <path d="M-4.5 9.5 Q0 12.5 4.5 9.5" stroke={INK} strokeWidth="1.6"
          fill="none" strokeLinecap="round" />
        <ellipse cx="-10.5" cy="6" rx="3" ry="2" fill={RED} opacity="0.16" />
        {/* hair */}
        {hv === 0 ? (<>
          <path d="M-17 -4 Q-19.5 -23 0 -20 Q16 -20 17 -8 Q10 -12.5 0 -13.5 Q-9 -13.5 -17 -4 Z"
            fill={hair} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M-11 -17.5 Q-3 -21 7 -19" stroke={tint(hair)} strokeWidth="2"
            fill="none" strokeLinecap="round" opacity="0.65" />
        </>) : hv === 1 ? (<>
          <path d="M-16 -5 Q-16 -20 -11 -21 Q-9 -15 -5 -16 Q-3 -23 2 -22 Q4 -16 8 -16.5 Q11 -22 14.5 -19 Q16 -12 15.5 -5 Q0 -10 -16 -5 Z"
            fill={hair} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M-3.5 -22 Q-1 -25 2 -22.5" stroke={tint(hair)} strokeWidth="1.8"
            fill="none" strokeLinecap="round" opacity="0.65" />
        </>) : (<>
          {[-12, -6, 0, 6, 12].map((hx) => (
            <circle key={hx} cx={hx} cy="-15.5" r="5" fill={hair} stroke={INK} strokeWidth="2" />
          ))}
          <circle cx="14.5" cy="-14" r="4.6" fill={hair} stroke={INK} strokeWidth="2" />
          <circle cx="13.2" cy="-15.8" r="1.7" fill={tint(hair)} opacity="0.6" />
          <path d="M-11 -17 Q-4 -21 3 -19" stroke={tint(hair)} strokeWidth="1.8"
            fill="none" strokeLinecap="round" opacity="0.6" />
        </>)}
      </g>
    );
  };

// Shoe at a foot point: toe outward (dir -1 left / +1 right), sole + laces.
const Shoe: React.FC<{ fx: number; dir: number; c: string }> = ({ fx, dir, c }) => (
  <g>
    <path d={`M${fx - 6 * dir} -7 h${10 * dir} q${9 * dir} 0 ${9 * dir} 5 l0 2 h${-19 * dir} z`}
      fill={c} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
    <path d={`M${fx - 6 * dir} -1.5 h${19 * dir}`} stroke={CREAM} strokeWidth="2.2" />
    <path d={`M${fx + 1 * dir} -6 l${3 * dir} 2 M${fx + 4 * dir} -5.5 l${3 * dir} 2`}
      stroke={CREAM} strokeWidth="1.3" strokeLinecap="round" opacity="0.85" />
    <ellipse cx={fx + 6 * dir} cy="-5" rx="3" ry="1.4" fill="#FFF" opacity="0.35" />
  </g>
);

export const Person: React.FC<{
  x: number; y: number; s?: number; c?: string; color?: string;
  arm?: Arm; arms?: Arm;
}> = ({ x, y, s = 2.2, c, color, arm, arms }) => {
  const col = c ?? color ?? BLUE;
  const pose = arm ?? arms ?? "down";
  // Deterministic identity from shirt colour: skin tone, hair style/colour,
  // trouser colour — same character looks the same across scenes.
  const h = Math.abs(hashStr(col));
  const skin = ["#F2C49B", "#E8B48C", "#C98A5E", "#96603C"][h % 4];
  const hair = ["#1A1A1A", "#3B2416", "#5A3A1E", "#2B2B3A"][Math.floor(h / 4) % 4];
  const hv = Math.floor(h / 16) % 3;
  const pants = ["#33415C", "#4A4038", "#3C4A3A", "#503A4A"][Math.floor(h / 48) % 4];
  const armPath: Record<Arm, string> = {
    down: "M-17 -94 l-15 36 M17 -94 l15 36",
    up: "M-17 -94 l-23 -34 M17 -94 l23 -34",
    out: "M-17 -94 h-31 M17 -94 h31",
    fist: "M-17 -94 l-15 36 M17 -94 l21 -38",
    hold: "M-17 -94 l9 42 M17 -94 l-9 42",
    point: "M-17 -94 l-15 36 M17 -94 h35",
    none: "",
  };
  // Hand endpoints per pose (fist/hold already had hand circles).
  const hands: Partial<Record<Arm, [number, number][]>> = {
    down: [[-32, -58], [32, -58]],
    up: [[-40, -128], [40, -128]],
    out: [[-48, -94], [48, -94]],
    fist: [[-32, -58]],
    point: [[-32, -58], [52, -94]],
  };
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* soft contact shadow */}
      <ellipse cx="3" cy="2.5" rx="27" ry="5.5" fill={SHADOW} opacity="0.38" />
      {/* trousers: base + right shadow + left highlight + crease + cuffs */}
      <path d="M-11 -46 v42 M11 -46 v42" stroke={pants} strokeWidth="11" strokeLinecap="round" />
      <path d="M-7.5 -46 v42 M14.5 -46 v42" stroke={shade(pants)} strokeWidth="4"
        strokeLinecap="round" opacity="0.8" />
      <path d="M-14 -46 v40 M8 -46 v40" stroke={tint(pants)} strokeWidth="2.4"
        strokeLinecap="round" opacity="0.55" />
      <path d="M-11 -40 v30 M11 -40 v30" stroke={shade(pants)} strokeWidth="1.1"
        strokeDasharray="3 3" opacity="0.7" />
      <path d="M-16.5 -10 h11 M5.5 -10 h11" stroke={shade(pants)} strokeWidth="3.4" />
      <Shoe fx={-11} dir={-1} c="#5A4030" />
      <Shoe fx={11} dir={1} c="#5A4030" />
      {/* neck with jaw shadow */}
      <rect x="-4.5" y="-108" width="9" height="12" fill={skin} />
      <rect x="1" y="-108" width="3.5" height="12" fill={shade(skin)} opacity="0.8" />
      {/* torso: base + right hard shadow + left highlight */}
      <path d="M-16 -102 h32 l6 58 h-44 z" fill={col} stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M7 -102 h9 l6 58 h-13 z" fill={shade(col)} opacity="0.75" />
      <path d="M-16 -102 h5 l-3.4 58 h-7.6 z" fill={tint(col)} opacity="0.6" />
      {/* collar, placket buttons, chest pocket, side stitching */}
      <path d="M-8 -102 L0 -93 L8 -102 L4.5 -102 L0 -97 L-4.5 -102 Z"
        fill={shade(col)} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M0 -93 v47" stroke={shade(col)} strokeWidth="1.6" />
      {[-84, -72, -60].map((by) => (
        <circle key={by} cx="0" cy={by} r="1.9" fill={tint(col)} stroke={INK} strokeWidth="1" />
      ))}
      <path d="M-14 -84 h10 v9 h-10 z M-14 -84 l5 4 l5 -4" fill={shade(col)}
        stroke={INK} strokeWidth="1.6" strokeLinejoin="round" opacity="0.9" />
      <path d="M-19 -50 h38" stroke={shade(col)} strokeWidth="1.4" strokeDasharray="3.5 3" />
      {/* arms: sleeve base + shadow/highlight passes + cuffs + hands.
          Exactly two arms; pose "none" draws none (overlay scenes). */}
      {pose !== "none" && (<>
        <path d={armPath[pose]} stroke={col} strokeWidth="10.5" strokeLinecap="round" fill="none" />
        <path d={armPath[pose]} transform="translate(1.8 1.8)" stroke={shade(col)}
          strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.65" />
        <path d={armPath[pose]} transform="translate(-1.8 -1.8)" stroke={tint(col)}
          strokeWidth="2.6" strokeLinecap="round" fill="none" opacity="0.6" />
        {(hands[pose] ?? []).map(([hx, hy], i) => (
          <g key={i}>
            <circle cx={hx} cy={hy} r="6" fill={skin} stroke={INK} strokeWidth="2.4" />
            <path d={`M${hx - 3} ${hy - 3} q3 -2 6 0`} stroke={shade(skin)}
              strokeWidth="1.3" fill="none" strokeLinecap="round" />
          </g>
        ))}
      </>)}
      {pose === "fist" && (<>
        <circle cx="40" cy="-136" r="10" fill={skin} stroke={INK} strokeWidth="3" />
        <path d="M34 -140 q6 -4 12 0 M35 -134 h10" stroke={shade(skin)}
          strokeWidth="1.8" fill="none" strokeLinecap="round" />
      </>)}
      {pose === "hold" && (<>
        <circle cx="-8" cy="-50" r="7" fill={skin} stroke={INK} strokeWidth="2.5" />
        <circle cx="8" cy="-50" r="7" fill={skin} stroke={INK} strokeWidth="2.5" />
        <path d="M-12 -53 q4 -2.5 8 0 M4 -53 q4 -2.5 8 0" stroke={shade(skin)}
          strokeWidth="1.4" fill="none" strokeLinecap="round" />
      </>)}
      <Head cy={-120} r={17} skin={skin} hair={hair} hv={hv} />
    </g>
  );
};

export const Crown: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1.6 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-42 18 L-48 -26 L-20 -2 L0 -38 L20 -2 L48 -26 L42 18 Z"
      fill={GOLD} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
    {/* right shadow facets + left highlight facets (Claude Sonnet, adapted) */}
    <path d="M20 -2 L48 -26 L42 18 L28 18 Z" fill={shade(GOLD)} opacity="0.55" />
    <path d="M0 -38 L20 -2 L7 18 L-4 18 Z" fill={shade(GOLD)} opacity="0.3" />
    <path d="M-42 18 L-48 -26 L-33 18 Z" fill={tint(GOLD)} opacity="0.55" />
    <path d="M-20 -2 L0 -38 L-9 6 Z" fill={tint(GOLD)} opacity="0.4" />
    {/* band with engraving */}
    <rect x="-42" y="18" width="84" height="14" rx="4" fill={GOLD} stroke={INK} strokeWidth="4" />
    <path d="M14 18 h28 v14 h-28 z" fill={shade(GOLD)} opacity="0.5" />
    <path d="M-38 20.5 h76" stroke={tint(GOLD)} strokeWidth="2" strokeLinecap="round" />
    {[-33, -19, -5, 9, 23, 35].map((gx) => (
      <path key={gx} d={`M${gx - 5} 29 Q${gx} 23.5 ${gx + 5} 29`} stroke={shade(GOLD)}
        strokeWidth="1.7" fill="none" strokeLinecap="round" />
    ))}
    {/* faceted gems with glints */}
    {([[0, 2, RED, 7.5], [-26, 8, BLUE, 6.5], [26, 8, GREEN, 6.5]] as const).map(([gx, gy, gc, gr]) => (
      <g key={gx}>
        <path d={`M${gx} ${gy - gr} L${gx + gr} ${gy} L${gx} ${gy + gr} L${gx - gr} ${gy} Z`}
          fill={gc} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
        <path d={`M${gx} ${gy - gr} L${gx + gr} ${gy} L${gx} ${gy} Z`} fill={shade(gc)} opacity="0.55" />
        <path d={`M${gx} ${gy - gr} L${gx - gr} ${gy} L${gx} ${gy} Z`} fill={tint(gc)} opacity="0.65" />
        <circle cx={gx - gr * 0.35} cy={gy - gr * 0.4} r="1.5" fill="#FFF" opacity="0.9" />
      </g>
    ))}
    {/* tip balls with glints */}
    {[[-48, -26], [0, -38], [48, -26]].map(([bx, by]) => (
      <g key={bx}>
        <circle cx={bx} cy={by} r="6" fill={GOLD} stroke={INK} strokeWidth="2.6" />
        <path d={`M${bx + 6} ${by} a6 6 0 0 1 -4 5.4 a7.5 7.5 0 0 0 1.8 -8.6 a6 6 0 0 1 2.2 3.2 Z`}
          fill={shade(GOLD)} opacity="0.6" />
        <circle cx={bx - 2.2} cy={by - 2.4} r="1.7" fill="#FFF" opacity="0.9" />
      </g>
    ))}
  </g>
);

export const Police: React.FC<{ x: number; y: number; s?: number; arm?: "none" }> = ({ x, y, s = 2.2, arm }) => {
  const NAVY = "#2B3F63", DARK = "#22304A";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="3" cy="2.5" rx="30" ry="6" fill={SHADOW} opacity="0.4" />
      {/* trousers with crease + side stripe, shiny shoes */}
      <path d="M-12 -48 v44 M12 -48 v44" stroke={DARK} strokeWidth="12" strokeLinecap="round" />
      <path d="M-8 -48 v44 M16 -48 v44" stroke={shade(DARK)} strokeWidth="4.5"
        strokeLinecap="round" opacity="0.85" />
      <path d="M-17.5 -46 v40 M6.5 -46 v40" stroke={GOLD} strokeWidth="1.8" opacity="0.75" />
      <Shoe fx={-12} dir={-1} c="#14141C" />
      <Shoe fx={12} dir={1} c="#14141C" />
      {/* neck */}
      <rect x="-5" y="-112" width="10" height="12" fill={SKIN} />
      <rect x="1.5" y="-112" width="3.5" height="12" fill={shade(SKIN)} opacity="0.8" />
      {/* tunic: base + right shadow + left highlight */}
      <path d="M-20 -104 h40 l7 62 h-54 z" fill={NAVY} stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M9 -104 h11 l7 62 h-15 z" fill={shade(NAVY)} opacity="0.8" />
      <path d="M-20 -104 h6 l-4.6 62 h-8.4 z" fill={tint(NAVY)} opacity="0.5" />
      {/* collar + tie */}
      <path d="M-9 -104 L0 -94 L9 -104 L5 -104 L0 -98.5 L-5 -104 Z"
        fill={shade(NAVY)} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M-2.6 -98 h5.2 l-1.2 14 h-2.8 z" fill="#16223A" stroke={INK} strokeWidth="1.2" />
      {/* gold epaulettes with rank stripes */}
      {[-1, 1].map((d) => (
        <g key={d}>
          <path d={`M${d * 13} -106 h${d * 12} l${d * 2} 7 h${-d * 13} z`}
            fill={GOLD} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
          <path d={`M${d * 17} -105.5 l${d * 1.4} 5.5 M${d * 21.5} -105.5 l${d * 1.4} 5.5`}
            stroke={shade(GOLD)} strokeWidth="1.6" />
        </g>
      ))}
      {/* chest badge (shield + star) left, name tag right */}
      <path d="M-19 -94 h11 v7 q0 6 -5.5 8.5 q-5.5 -2.5 -5.5 -8.5 z"
        fill={GOLD} stroke={INK} strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M-13.5 -92 l1.3 2.8 3 .3 -2.3 2 .7 3 -2.7 -1.6 -2.7 1.6 .7 -3 -2.3 -2 3 -.3 z"
        fill={tint(GOLD)} stroke={shade(GOLD)} strokeWidth="0.8" strokeLinejoin="round" />
      <rect x="9" y="-94" width="15" height="7.5" rx="1.5" fill={CREAM} stroke={INK} strokeWidth="1.4" />
      <path d="M11.5 -91.5 h10 M11.5 -88.8 h7" stroke={shade(NAVY)} strokeWidth="1.3" strokeLinecap="round" />
      {/* pocket flaps + buttons */}
      <path d="M-24 -76 h13 v6 h-13 z M-24 -76 l6.5 4 l6.5 -4 M11 -76 h13 v6 h-13 z M11 -76 l6.5 4 l6.5 -4"
        fill={shade(NAVY)} stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
      {[-80, -70, -60].map((by) => (
        <circle key={by} cx="0" cy={by} r="2.1" fill={GOLD} stroke={INK} strokeWidth="1" />
      ))}
      {/* belt + buckle */}
      <rect x="-26.5" y="-52" width="53" height="8.5" fill="#14141C" stroke={INK} strokeWidth="1.6" />
      <rect x="-7" y="-52" width="14" height="8.5" fill={GOLD} stroke={INK} strokeWidth="1.6" />
      <rect x="-4" y="-49.8" width="8" height="4" fill="none" stroke={shade(GOLD)} strokeWidth="1.4" />
      {/* arms (skipped when scene draws its own overlay arms) */}
      {arm !== "none" && (<>
        <path d="M-22 -96 l-16 36 M22 -96 l26 22" stroke={NAVY} strokeWidth="11.5"
          strokeLinecap="round" fill="none" />
        <path d="M-22 -96 l-16 36 M22 -96 l26 22" transform="translate(2 2)"
          stroke={shade(NAVY)} strokeWidth="4.5" strokeLinecap="round" fill="none" opacity="0.7" />
        <path d="M-34 -66 l-4 9 M42 -80 l6 5" stroke={GOLD} strokeWidth="3" strokeLinecap="round" />
        <circle cx="-38" cy="-60" r="6" fill={SKIN} stroke={INK} strokeWidth="2.4" />
        <circle cx="48" cy="-74" r="6" fill={SKIN} stroke={INK} strokeWidth="2.4" />
      </>)}
      {/* wooden baton: grain lines + wrist strap */}
      <g transform="rotate(-38 50 -54)">
        <rect x="44" y="-80" width="12" height="52" rx="6" fill="#5A4632"
          stroke={INK} strokeWidth="3" />
        <path d="M52 -78 v48" stroke={shade("#5A4632")} strokeWidth="3.4" opacity="0.8" />
        <path d="M47.5 -76 q2 12 0 24 q-1.5 10 0.5 20" stroke={tint("#5A4632")}
          strokeWidth="1.4" fill="none" opacity="0.8" />
        <path d="M45 -34 h10" stroke={INK} strokeWidth="2" opacity="0.55" />
      </g>
      <path d="M46 -82 q-9 -6 -13 2 q3 7 11 5" fill="none" stroke="#3A2C1E"
        strokeWidth="2.2" strokeLinecap="round" />
      {/* head (short hair under cap) + peaked cap */}
      <Head cy={-124} r={19} skin={SKIN} hair="#1A1A1A" hv={0} />
      <path d="M-24 -134 a24 20 0 0 1 48 0 z" fill={DARK} stroke={INK} strokeWidth="3" />
      <path d="M8 -152 a24 20 0 0 1 16 18 h-9 a20 16 0 0 0 -7 -18 z" fill={shade(DARK)} opacity="0.8" />
      <path d="M-20 -142 a22 17 0 0 1 12 -9" stroke={tint(DARK)} strokeWidth="2.6"
        fill="none" strokeLinecap="round" opacity="0.7" />
      {/* cap band, glossy visor, chin strap, emblem */}
      <rect x="-24" y="-141" width="48" height="6.5" fill="#16223A" stroke={INK} strokeWidth="2" />
      <ellipse cx="0" cy="-134" rx="31" ry="5" fill="#10182A" stroke={INK} strokeWidth="2.4" />
      <ellipse cx="-13" cy="-135.8" rx="11" ry="1.8" fill="#FFF" opacity="0.4"
        transform="rotate(-6 -13 -135.8)" />
      <path d="M-23 -133 Q0 -128.5 23 -133" stroke={GOLD} strokeWidth="2.2"
        fill="none" strokeLinecap="round" />
      <path d="M-6 -152 h12 v7 q0 5.5 -6 8 q-6 -2.5 -6 -8 z" fill={GOLD}
        stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M0 -150.5 l1.4 3 3.2 .3 -2.4 2.1 .7 3.1 -2.9 -1.7 -2.9 1.7 .7 -3.1 -2.4 -2.1 3.2 -.3 z"
        fill={tint(GOLD)} stroke={shade(GOLD)} strokeWidth="0.8" strokeLinejoin="round" />
    </g>
  );
};

export const Banner: React.FC<{ x: number; y: number; t: string; c?: string }> = ({ x, y, t, c = RED }) => (
  <g>
    {/* wooden poles: grain + gold finial balls + contact shadows */}
    {[-150, 150].map((dx) => (
      <g key={dx}>
        <ellipse cx={x + dx + 3} cy={y + 82} rx="14" ry="4" fill={SHADOW} opacity="0.35" />
        <path d={`M${x + dx} ${y + 80} v-140`} stroke="#8A6238" strokeWidth="8" strokeLinecap="round" />
        <path d={`M${x + dx + 2.2} ${y + 78} v-136`} stroke={shade("#8A6238")} strokeWidth="2.6"
          strokeLinecap="round" opacity="0.85" />
        <path d={`M${x + dx - 2} ${y + 74} q2.5 -34 0 -68 q-2 -30 0.5 -58`}
          stroke={tint("#8A6238")} strokeWidth="1.5" fill="none" opacity="0.8" />
        <circle cx={x + dx} cy={y - 66} r="8.5" fill={GOLD} stroke={INK} strokeWidth="2.6" />
        <circle cx={x + dx - 3} cy={y - 69} r="2.4" fill="#FFF" opacity="0.9" />
      </g>
    ))}
    {/* cloth with vertical fold shading */}
    <rect x={x - 150} y={y - 62} width="300" height="72" rx="8"
      fill={c} stroke={INK} strokeWidth="4" />
    {[-112, -64, -16, 32, 80, 124].map((dx, i) => (
      <path key={dx} d={`M${x + dx} ${y - 60} q7 36 0 68 l17 0 q7 -34 0 -68 z`}
        fill={i % 2 ? tint(c) : shade(c)} opacity={i % 2 ? 0.32 : 0.42} />
    ))}
    <path d={`M${x - 146} ${y - 58} h292`} stroke={tint(c)} strokeWidth="3"
      strokeLinecap="round" opacity="0.55" />
    {/* stitched inset + hems */}
    <rect x={x - 140} y={y - 52} width="280" height="52" rx="5" fill="none"
      stroke={tint(c)} strokeWidth="2" strokeDasharray="7 5" opacity="0.75" />
    <path d={`M${x - 148} ${y - 54} h296 M${x - 148} ${y + 2} h296`}
      stroke={shade(c)} strokeWidth="2" opacity="0.5" />
    {/* text with hard shadow */}
    <text x={x + 2} y={y - 12} textAnchor="middle" fontSize="34" fontWeight="900"
      fill={shade(c)} fontFamily="Noto Sans, sans-serif" letterSpacing="2">{t}</text>
    <text x={x} y={y - 14} textAnchor="middle" fontSize="34" fontWeight="900"
      fill="#FFF" fontFamily="Noto Sans, sans-serif" letterSpacing="2">{t}</text>
  </g>
);

// Bevel stroke pattern (Claude Sonnet): drop shadow, main, top-left highlight.
const bevel = (d: string, c: string, sw: number, dashed?: boolean) => (
  <>
    <path d={d} transform="translate(2.5 3.5)" stroke={SHADOW} strokeWidth={sw + 1.5}
      strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.35"
      strokeDasharray={dashed ? "14 11" : undefined} />
    <path d={d} stroke={c} strokeWidth={sw} strokeLinecap="round"
      strokeLinejoin="round" fill="none" strokeDasharray={dashed ? "14 11" : undefined} />
    {!dashed && (
      <path d={d} transform="translate(-1.2 -2)" stroke={tint(c)} strokeWidth={sw - 4.5}
        strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.55" />
    )}
  </>
);

export const Arrow: React.FC<{
  x1: number; y1: number; x2: number; y2: number; c?: string; dashed?: boolean;
}> = ({ x1, y1, x2, y2, c = CREAM, dashed }) => {
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const hl = 24, spread = 0.45;
  const hx1 = x2 - hl * Math.cos(ang - spread), hy1 = y2 - hl * Math.sin(ang - spread);
  const hx2 = x2 - hl * Math.cos(ang + spread), hy2 = y2 - hl * Math.sin(ang + spread);
  return (
    <g>
      {bevel(`M${x1} ${y1} L${x2} ${y2}`, c, 8, dashed)}
      {bevel(`M${hx1} ${hy1} L${x2} ${y2} L${hx2} ${hy2}`, c, 8)}
    </g>
  );
};

export const Cross: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 46 }) => (
  <g>
    {bevel(`M${x - r} ${y - r} L${x + r} ${y + r}`, RED, 12)}
    {bevel(`M${x + r} ${y - r} L${x - r} ${y + r}`, RED, 12)}
  </g>
);

// s is a multiplier (~1); values > 4 are treated as a pixel size (s/22),
// so scene files passing e.g. s={22} still render a sane check.
export const Check: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const k = s > 4 ? s / 22 : s;
  return (
    <g>
      {bevel(`M${x - 26 * k} ${y} l${18 * k} ${18 * k} l${34 * k} ${-38 * k}`, GREEN, 11 * k)}
    </g>
  );
};

export const Ground: React.FC<{ y: number }> = ({ y }) => {
  // Deterministic pebbles + grass tufts (formula from index, Claude Sonnet).
  const pebbles = Array.from({ length: 26 }, (_, i) => ({
    px: 44 + ((i * 97 + 43) % 632),
    py: y + 9 + ((i * 53 + 17) % 26),
    rx: 2.5 + ((i * 31) % 5),
    ry: 1.2 + ((i * 19) % 3),
  }));
  const tufts = Array.from({ length: 18 }, (_, i) => ({
    tx: 52 + ((i * 137 + 71) % 616),
    ty: y + 3 + ((i * 29) % 16),
    th: 5 + ((i * 41) % 8),
  }));
  return (
    <g>
      <ellipse cx="360" cy={y + 12} rx="310" ry="17" fill={CREAM} opacity="0.13" />
      <ellipse cx="366" cy={y + 16} rx="300" ry="14" fill={SHADOW} opacity="0.22" />
      {pebbles.map(({ px, py, rx, ry }, i) => (
        <g key={i}>
          <ellipse cx={px + 1.5} cy={py + 1.5} rx={rx} ry={ry} fill={SHADOW} opacity="0.3" />
          <ellipse cx={px} cy={py} rx={rx} ry={ry} fill={CREAM}
            opacity={0.1 + (i % 5) * 0.035} />
        </g>
      ))}
      {tufts.map(({ tx, ty, th }, i) => (
        <path key={i}
          d={`M${tx} ${ty} q-3 ${-th} -6 ${-th - 2} M${tx} ${ty} v${-th - 3} M${tx} ${ty} q3 ${-th} 6 ${-th - 2}`}
          stroke={tint(GREEN)} strokeWidth="1.8" fill="none" strokeLinecap="round" opacity="0.5" />
      ))}
      {/* horizon: shadow under, main line, top highlight */}
      <path d={`M30 ${y + 3.5} H690`} stroke={SHADOW} strokeWidth="5"
        strokeLinecap="round" opacity="0.35" />
      <path d={`M30 ${y} H690`} stroke={CREAM} strokeWidth="5"
        strokeLinecap="round" opacity="0.55" />
      <path d={`M34 ${y - 2.6} H686`} stroke="#FFF" strokeWidth="1.8"
        strokeLinecap="round" opacity="0.6" />
    </g>
  );
};
