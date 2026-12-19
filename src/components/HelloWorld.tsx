import { useEffect, useState } from "react";

// The sign-in page's greeting: "안녕하세요" in brush lettering with hand-written hellos from
// other countries around it. It is one SVG per screen size, so the words keep their places.

type Word = { text: string; x: number; y: number; size: number; rotate?: number; color: string; font: string; lang: string };
type Layout = { width: number; height: number; main: { x: number; y: number; size: number }; stroke: string; words: Word[]; doodles: Doodle[] };
type Doodle = { kind: "flower" | "heart" | "star" | "petal"; x: number; y: number; scale: number; rotate?: number; color: string };

const MAIN = "안녕하세요";
const INK = "#1f1f1f", RED = "#c9353d", BLUE = "#24539f", GREEN = "#3d7a5c", PINK = "#d9697a", OCHRE = "#b67a1e";
const BRUSH = "'Nanum Brush Script'", PEN = "'Caveat'", ROUND = "'Gaegu'", JA = "'Yomogi'", ZH = "'Ma Shan Zheng'";

const WIDE: Layout = {
  width: 760, height: 300,
  main: { x: 372, y: 186, size: 148 },
  stroke: "M204 214 C 282 200, 392 224, 544 206",
  words: [
    { text: "Hello!", x: 300, y: 52, size: 46, rotate: -5, color: INK, font: PEN, lang: "en" },
    { text: "Bonjour", x: 452, y: 46, size: 42, rotate: 5, color: BLUE, font: PEN, lang: "fr" },
    { text: "¡Hola!", x: 146, y: 72, size: 44, rotate: -11, color: RED, font: PEN, lang: "es" },
    { text: "こんにちは", x: 628, y: 78, size: 28, rotate: 6, color: PINK, font: JA, lang: "ja" },
    { text: "你好", x: 78, y: 144, size: 46, rotate: -8, color: INK, font: ZH, lang: "zh" },
    { text: "Olá!", x: 684, y: 142, size: 42, rotate: -6, color: GREEN, font: PEN, lang: "pt" },
    { text: "Hallo", x: 104, y: 208, size: 36, rotate: 5, color: GREEN, font: ROUND, lang: "de" },
    { text: "Привет!", x: 684, y: 208, size: 36, rotate: 5, color: BLUE, font: PEN, lang: "ru" },
    { text: "Merhaba", x: 172, y: 266, size: 36, rotate: -5, color: BLUE, font: PEN, lang: "tr" },
    { text: "Xin chào", x: 308, y: 274, size: 34, rotate: 3, color: RED, font: PEN, lang: "vi" },
    { text: "Ciao!", x: 432, y: 270, size: 38, rotate: -6, color: OCHRE, font: PEN, lang: "it" },
    { text: "Hej!", x: 526, y: 266, size: 34, rotate: 6, color: INK, font: ROUND, lang: "sv" },
    { text: "Cześć", x: 624, y: 264, size: 36, rotate: -7, color: PINK, font: PEN, lang: "pl" },
  ],
  doodles: [
    { kind: "flower", x: 220, y: 34, scale: 1, rotate: 10, color: PINK },
    { kind: "heart", x: 374, y: 34, scale: 0.8, rotate: -10, color: RED },
    { kind: "petal", x: 548, y: 60, scale: 1, rotate: 30, color: PINK },
    { kind: "star", x: 46, y: 88, scale: 0.8, color: OCHRE },
    { kind: "star", x: 718, y: 88, scale: 0.7, color: OCHRE },
    { kind: "petal", x: 38, y: 190, scale: 0.9, rotate: -40, color: PINK },
    { kind: "flower", x: 706, y: 256, scale: 0.9, rotate: -8, color: RED },
    { kind: "heart", x: 92, y: 258, scale: 0.65, rotate: 12, color: PINK },
  ],
};

const NARROW: Layout = {
  width: 360, height: 262,
  main: { x: 180, y: 158, size: 100 },
  stroke: "M66 178 C 130 168, 210 186, 296 172",
  words: [
    { text: "Hello!", x: 138, y: 42, size: 32, rotate: -5, color: INK, font: PEN, lang: "en" },
    { text: "Bonjour", x: 232, y: 40, size: 29, rotate: 5, color: BLUE, font: PEN, lang: "fr" },
    { text: "¡Hola!", x: 50, y: 60, size: 30, rotate: -11, color: RED, font: PEN, lang: "es" },
    { text: "こんにちは", x: 298, y: 74, size: 17, rotate: 6, color: PINK, font: JA, lang: "ja" },
    { text: "你好", x: 112, y: 82, size: 25, rotate: -6, color: GREEN, font: ZH, lang: "zh" },
    { text: "Olá!", x: 206, y: 78, size: 25, rotate: -5, color: OCHRE, font: PEN, lang: "pt" },
    { text: "Hallo", x: 48, y: 212, size: 25, rotate: 5, color: GREEN, font: ROUND, lang: "de" },
    { text: "Merhaba", x: 130, y: 214, size: 26, rotate: -4, color: BLUE, font: PEN, lang: "tr" },
    { text: "Привет!", x: 226, y: 212, size: 26, rotate: 4, color: RED, font: PEN, lang: "ru" },
    { text: "Ciao!", x: 310, y: 208, size: 27, rotate: -7, color: INK, font: PEN, lang: "it" },
    { text: "Xin chào", x: 92, y: 246, size: 24, rotate: -3, color: PINK, font: PEN, lang: "vi" },
    { text: "Hej!", x: 180, y: 248, size: 23, rotate: 5, color: INK, font: ROUND, lang: "sv" },
    { text: "Cześć", x: 262, y: 246, size: 25, rotate: -5, color: GREEN, font: PEN, lang: "pl" },
  ],
  doodles: [
    { kind: "flower", x: 320, y: 32, scale: 0.75, rotate: 10, color: PINK },
    { kind: "heart", x: 184, y: 22, scale: 0.5, rotate: -10, color: RED },
    { kind: "star", x: 22, y: 96, scale: 0.55, color: OCHRE },
    { kind: "flower", x: 326, y: 240, scale: 0.65, rotate: -8, color: RED },
    { kind: "heart", x: 28, y: 242, scale: 0.5, rotate: 12, color: PINK },
  ],
};

// Only the letters used here are downloaded, so the five lettering fonts stay tiny.
const FONT_TEXT = [...new Set(MAIN + [...WIDE.words, ...NARROW.words].map(w => w.text).join(""))].sort().join("");
const FONT_URL = `https://fonts.googleapis.com/css2?family=Nanum+Brush+Script&family=Caveat:wght@600&family=Gaegu:wght@700&family=Yomogi&family=Ma+Shan+Zheng&text=${encodeURIComponent(FONT_TEXT)}&display=block`;

// The drawing appears once its fonts are ready, instead of switching fonts in front of the visitor.
const useLettering = () => {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let live = true;
    const show = () => { if (live) setReady(true); };
    const load = () => Promise.all([
      document.fonts.load(`100px ${BRUSH}`, MAIN), document.fonts.load(`600 40px ${PEN}`, "Привет Cześć"),
      document.fonts.load(`700 40px ${ROUND}`, "Hallo"), document.fonts.load(`40px ${JA}`, "こんにちは"), document.fonts.load(`40px ${ZH}`, "你好"),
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

const DoodleShape = ({ kind, color }: { kind: Doodle["kind"]; color: string }) => {
  const line = { fill: "none", stroke: color, strokeWidth: 2.4, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (kind === "heart") return <path d="M0 10 C -16 0, -12 -13, -4 -11 C -1 -10, 0 -7, 0 -5 C 1 -9, 4 -12, 8 -10 C 15 -7, 11 3, 0 10 Z" fill={color} />;
  if (kind === "petal") return <path d="M-10 5 C -9 -6, 1 -10, 11 -6 C 8 4, 0 9, -10 5 Z" fill={color} opacity="0.55" />;
  if (kind === "star") return <path d="M0 -12 L3 -3 L12 -2 L5 4 L8 13 L0 8 L-8 12 L-5 3 L-12 -3 L-3 -3 Z" {...line} />;
  return (
    <g>
      {[0, 72, 144, 216, 288].map(a => <path key={a} d="M0 -3 C -8 -8, -6 -17, -1 -15 C 0 -14, 1 -14, 2 -15 C 7 -16, 8 -8, 0 -3 Z" fill={color} opacity="0.6" transform={`rotate(${a})`} />)}
      <circle r="2.6" fill={OCHRE} />
    </g>
  );
};

const Drawing = ({ layout, className }: { layout: Layout; className: string }) => (
  <svg viewBox={`0 0 ${layout.width} ${layout.height}`} className={className} aria-hidden="true">
    <g className="hello-main">
      <text x={layout.main.x} y={layout.main.y} fontSize={layout.main.size} textAnchor="middle" fill={INK} style={{ fontFamily: `${BRUSH}, 'Nanum Pen Script', cursive` }}>{MAIN}</text>
    </g>
    <path className="hello-stroke" d={layout.stroke} pathLength={1} fill="none" stroke={RED} strokeWidth={layout.width > 500 ? 5 : 3.5} strokeLinecap="round" />
    {layout.words.map((w, i) => (
      <g key={w.lang} transform={`translate(${w.x} ${w.y}) rotate(${w.rotate || 0})`}>
        <text lang={w.lang} className="hello-pop" textAnchor="middle" fontSize={w.size} fill={w.color} stroke={w.font === JA ? w.color : undefined} strokeWidth={w.font === JA ? w.size / 40 : undefined} style={{ fontFamily: `${w.font}, cursive`, fontWeight: w.font === PEN ? 600 : w.font === ROUND ? 700 : 400, animationDelay: `${0.75 + i * 0.07}s` }}>{w.text}</text>
      </g>
    ))}
    {layout.doodles.map((d, i) => (
      <g key={i} transform={`translate(${d.x} ${d.y}) rotate(${d.rotate || 0}) scale(${d.scale})`}>
        <g className="hello-pop" style={{ animationDelay: `${1.2 + i * 0.07}s` }}><DoodleShape kind={d.kind} color={d.color} /></g>
      </g>
    ))}
  </svg>
);

const HelloWorld = () => {
  const ready = useLettering();
  return (
    <div role="img" aria-label="안녕하세요 · Hello · Bonjour · Hola" className="w-full select-none">
      <div className="sm:hidden mx-auto w-full max-w-[400px] aspect-[360/262]">{ready && <Drawing layout={NARROW} className="h-full w-full" />}</div>
      <div className="hidden sm:block mx-auto w-full max-w-[760px] aspect-[760/300]">{ready && <Drawing layout={WIDE} className="h-full w-full" />}</div>
    </div>
  );
};

export default HelloWorld;
