import { useEffect, useState } from "react";

// The sign-in page's greeting: "안녕하세요" in brush lettering with hand-written hellos from
// other countries around it. It is one SVG per screen size, so the words keep their places.

type Word = { text: string; x: number; y: number; size: number; rotate: number; color: string; font: Font; lang: string };
type Font = { family: string; weight?: number };
type Layout = {
  width: number; height: number;
  main: { x: number; y: number; size: number };
  heart: { x: number; y: number; scale: number }; // sits inside the ㅇ of 안
  flower: { x: number; y: number; scale: number }; // beside Aloha
  words: Word[];
};

const MAIN = "안녕하세요";
const INK = "#262626", RED = "#cf4347", BLUE = "#3a57a7", PINK = "#d9697a", PURPLE = "#7a55c7";
const BRUSH: Font = { family: "Nanum Brush Script" };
const F = {
  THIN: { family: "Sue Ellen Francisco" }, PLAY: { family: "Over the Rainbow" }, LOOSE: { family: "Reenie Beanie" },
  HAND: { family: "Patrick Hand" }, PEN: { family: "Caveat", weight: 500 }, DECO: { family: "Poiret One" },
  SERIF: { family: "Cormorant Garamond", weight: 500 }, EL: { family: "Mynerve" }, AR: { family: "Playpen Sans Arabic" },
  JA: { family: "Yomogi" }, ZH: { family: "Ma Shan Zheng" },
} satisfies Record<string, Font>;

const WIDE: Layout = {
  width: 720, height: 545,
  main: { x: 360, y: 158, size: 190 },
  heart: { x: 82, y: 125, scale: 0.6 },
  flower: { x: 508, y: 478, scale: 1.2 },
  words: [
    { text: "CIAO!", lang: "it", font: F.THIN, color: BLUE, x: 118, y: 262, size: 44, rotate: -2 },
    { text: "SALAM!", lang: "ar-Latn", font: F.THIN, color: RED, x: 236, y: 262, size: 44, rotate: -3 },
    { text: "Hello!", lang: "en", font: F.PLAY, color: INK, x: 378, y: 254, size: 56, rotate: -3 },
    { text: "Chào!", lang: "vi", font: F.HAND, color: RED, x: 634, y: 248, size: 38, rotate: -3 },
    { text: "Bonjour", lang: "fr", font: F.PLAY, color: INK, x: 520, y: 280, size: 48, rotate: 8 },
    { text: "¡Hola!", lang: "es", font: F.LOOSE, color: RED, x: 96, y: 336, size: 62, rotate: -7 },
    { text: "Salut!!!", lang: "ro", font: F.HAND, color: INK, x: 222, y: 328, size: 44, rotate: -7 },
    { text: "Hey!", lang: "en-US", font: F.LOOSE, color: BLUE, x: 350, y: 324, size: 60, rotate: -4 },
    { text: "Guten Tag", lang: "de", font: F.HAND, color: BLUE, x: 648, y: 334, size: 38, rotate: 9 },
    { text: "Olá!", lang: "pt", font: F.LOOSE, color: RED, x: 492, y: 350, size: 60, rotate: 5 },
    { text: "你好", lang: "zh", font: F.ZH, color: INK, x: 62, y: 412, size: 50, rotate: -12 },
    { text: "Hej!", lang: "sv", font: F.LOOSE, color: RED, x: 178, y: 402, size: 56, rotate: 7 },
    { text: "Привет!", lang: "ru", font: F.PEN, color: INK, x: 322, y: 398, size: 46, rotate: -2 },
    { text: "Hi", lang: "en-GB", font: F.THIN, color: INK, x: 588, y: 412, size: 60, rotate: 2 },
    { text: "こんにちは", lang: "ja", font: F.JA, color: PINK, x: 472, y: 418, size: 27, rotate: -5 },
    { text: "مرحبًا!", lang: "ar", font: F.AR, color: INK, x: 150, y: 464, size: 32, rotate: 2 },
    { text: "Kamusta!", lang: "fil", font: F.DECO, color: PURPLE, x: 296, y: 460, size: 32, rotate: 0 },
    { text: "Aloha", lang: "haw", font: F.HAND, color: INK, x: 438, y: 470, size: 40, rotate: 16 },
    { text: "Hei!", lang: "no", font: F.SERIF, color: BLUE, x: 640, y: 462, size: 44, rotate: 14 },
    { text: "Γειά σου", lang: "el", font: F.EL, color: INK, x: 218, y: 520, size: 34, rotate: -12 },
    { text: "Përshëndetje!", lang: "sq", font: F.HAND, color: RED, x: 392, y: 522, size: 34, rotate: 0 },
  ],
};

const NARROW: Layout = {
  width: 360, height: 412,
  main: { x: 180, y: 96, size: 108 },
  heart: { x: 20, y: 77, scale: 0.36 },
  flower: { x: 214, y: 350, scale: 0.8 },
  words: [
    { text: "CIAO!", lang: "it", font: F.THIN, color: BLUE, x: 42, y: 172, size: 29, rotate: -2 },
    { text: "SALAM!", lang: "ar-Latn", font: F.THIN, color: RED, x: 121, y: 170, size: 29, rotate: -3 },
    { text: "Hello!", lang: "en", font: F.PLAY, color: INK, x: 212, y: 168, size: 35, rotate: -3 },
    { text: "Chào!", lang: "vi", font: F.HAND, color: RED, x: 312, y: 166, size: 25, rotate: -4 },
    { text: "Bonjour", lang: "fr", font: F.PLAY, color: INK, x: 294, y: 208, size: 31, rotate: 6 },
    { text: "¡Hola!", lang: "es", font: F.LOOSE, color: RED, x: 46, y: 216, size: 41, rotate: -7 },
    { text: "Salut!!!", lang: "ro", font: F.HAND, color: INK, x: 128, y: 214, size: 29, rotate: -6 },
    { text: "Hey!", lang: "en-US", font: F.LOOSE, color: BLUE, x: 212, y: 212, size: 39, rotate: -4 },
    { text: "Guten Tag", lang: "de", font: F.HAND, color: BLUE, x: 290, y: 254, size: 26, rotate: 6 },
    { text: "Olá!", lang: "pt", font: F.LOOSE, color: RED, x: 206, y: 262, size: 39, rotate: 4 },
    { text: "你好", lang: "zh", font: F.ZH, color: INK, x: 40, y: 266, size: 32, rotate: -10 },
    { text: "Hej!", lang: "sv", font: F.LOOSE, color: RED, x: 122, y: 262, size: 37, rotate: 6 },
    { text: "Привет!", lang: "ru", font: F.PEN, color: INK, x: 60, y: 312, size: 30, rotate: -3 },
    { text: "Hi", lang: "en-GB", font: F.THIN, color: INK, x: 152, y: 310, size: 36, rotate: 2 },
    { text: "こんにちは", lang: "ja", font: F.JA, color: PINK, x: 238, y: 304, size: 18, rotate: -4 },
    { text: "مرحبًا!", lang: "ar", font: F.AR, color: INK, x: 326, y: 306, size: 22, rotate: 2 },
    { text: "Kamusta!", lang: "fil", font: F.DECO, color: PURPLE, x: 64, y: 354, size: 22, rotate: 0 },
    { text: "Aloha", lang: "haw", font: F.HAND, color: INK, x: 166, y: 350, size: 28, rotate: 10 },
    { text: "Hei!", lang: "no", font: F.SERIF, color: BLUE, x: 306, y: 352, size: 30, rotate: 10 },
    { text: "Γειά σου", lang: "el", font: F.EL, color: INK, x: 110, y: 396, size: 23, rotate: -8 },
    { text: "Përshëndetje!", lang: "sq", font: F.HAND, color: RED, x: 246, y: 394, size: 23, rotate: 0 },
  ],
};

// Only the letters used here are downloaded, so the lettering fonts stay small.
const FONTS: Font[] = [BRUSH, ...Object.values(F)];
const FONT_TEXT = [...new Set(MAIN + WIDE.words.map(w => w.text).join(""))].sort().join("");
const FONT_URL = `https://fonts.googleapis.com/css2?${FONTS.map(f => `family=${f.family.replace(/ /g, "+")}${f.weight ? `:wght@${f.weight}` : ""}`).join("&")}&text=${encodeURIComponent(FONT_TEXT)}&display=block`;

// The drawing appears once its fonts are ready, instead of switching fonts in front of the visitor.
const useLettering = () => {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let live = true;
    const show = () => { if (live) setReady(true); };
    const load = () => Promise.all([
      document.fonts.load(`100px "${BRUSH.family}"`, MAIN),
      ...WIDE.words.map(w => document.fonts.load(`${w.font.weight || 400} 40px "${w.font.family}"`, w.text)),
    ]).then(show, show);
    let link = document.getElementById("hello-fonts") as HTMLLinkElement | null;
    if (link?.dataset.loaded) load();
    else {
      if (!link) {
        link = document.createElement("link");
        link.id = "hello-fonts";
        link.rel = "stylesheet";
        link.href = FONT_URL;
        document.head.appendChild(link);
      }
      const el = link;
      el.addEventListener("load", () => { el.dataset.loaded = "1"; load(); }, { once: true });
      el.addEventListener("error", show, { once: true });
    }
    const timer = window.setTimeout(show, 2500);
    return () => { live = false; window.clearTimeout(timer); };
  }, []);
  return ready;
};

// 안녕하세요 is written first (0.8 s in index.css); the other hellos follow straight after it.
const AFTER_MAIN = 0.75;
const STEP = 0.05;

const Drawing = ({ layout, className }: { layout: Layout; className: string }) => (
  <svg viewBox={`0 0 ${layout.width} ${layout.height}`} className={className} aria-hidden="true">
    <g className="hello-main">
      <text x={layout.main.x} y={layout.main.y} fontSize={layout.main.size} textAnchor="middle" fill="#171717" style={{ fontFamily: `"${BRUSH.family}", "Nanum Pen Script", cursive` }}>{MAIN}</text>
    </g>
    <g transform={`translate(${layout.heart.x} ${layout.heart.y}) rotate(-8) scale(${layout.heart.scale})`}>
      <path className="hello-pop" style={{ animationDelay: `${AFTER_MAIN - 0.1}s` }} d="M0 10 C -16 0, -12 -13, -4 -11 C -1 -10, 0 -7, 0 -5 C 1 -9, 4 -12, 8 -10 C 15 -7, 11 3, 0 10 Z" fill="#e5383b" />
    </g>
    {layout.words.map((w, i) => (
      <g key={w.lang} transform={`translate(${w.x} ${w.y}) rotate(${w.rotate})`}>
        <text lang={w.lang} direction={w.lang === "ar" ? "rtl" : undefined} className="hello-pop" textAnchor="middle" fontSize={w.size} fill={w.color} style={{ fontFamily: `"${w.font.family}", cursive`, fontWeight: w.font.weight || 400, animationDelay: `${AFTER_MAIN + i * STEP}s` }}>{w.text}</text>
      </g>
    ))}
    <g transform={`translate(${layout.flower.x} ${layout.flower.y}) rotate(12) scale(${layout.flower.scale})`}>
      <g className="hello-pop" style={{ animationDelay: `${AFTER_MAIN + layout.words.length * STEP}s` }}>
        {[0, 72, 144, 216, 288].map(a => <path key={a} d="M0 -1 C -10 -6, -8 -18, -1 -16 C 0 -15, 1 -15, 2 -16 C 9 -18, 10 -6, 0 -1 Z" fill="#ef7d8e" stroke="#d9596d" strokeWidth="0.8" transform={`rotate(${a})`} />)}
        <path d="M0 0 L 5 -9" stroke="#f2b632" strokeWidth="2.2" strokeLinecap="round" />
        <circle r="2.4" fill="#c9353d" />
      </g>
    </g>
  </svg>
);

const HelloWorld = () => {
  const ready = useLettering();
  return (
    <div role="img" aria-label="안녕하세요 · Hello · Bonjour · Hola" className="w-full select-none">
      <div className="sm:hidden mx-auto w-full max-w-[400px] aspect-[360/412]">{ready && <Drawing layout={NARROW} className="h-full w-full" />}</div>
      <div className="hidden sm:block mx-auto w-full max-w-[640px] aspect-[720/545]">{ready && <Drawing layout={WIDE} className="h-full w-full" />}</div>
    </div>
  );
};

export default HelloWorld;
