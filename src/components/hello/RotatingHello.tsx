import { useEffect, useId, useState } from "react";

// Sign-in page greeting (owner's request, 2026-12-23): one hello at a time in pencil handwriting,
// starting with 안녕하세요! and going round the shop's languages. Each word is written in, stays,
// then fades before the next one.
type Greeting = { text: string; lang: string; font: string; size: number };
const PEN = "Nanum Pen Script"; // Korean handwriting
const HAND = "Caveat"; // Latin and Cyrillic handwriting
const JA = "Yomogi"; // pencil-like Japanese
const ZH = "Long Cang"; // pen-like Chinese

export const GREETINGS: Greeting[] = [
  { text: "안녕하세요!", lang: "ko", font: PEN, size: 132 },
  { text: "Hello!", lang: "en", font: HAND, size: 124 },
  { text: "Hallo!", lang: "de", font: HAND, size: 124 },
  { text: "Bonjour !", lang: "fr", font: HAND, size: 118 },
  { text: "¡Hola!", lang: "es", font: HAND, size: 124 },
  { text: "Olá!", lang: "pt", font: HAND, size: 124 },
  { text: "Ciao!", lang: "it", font: HAND, size: 124 },
  { text: "こんにちは!", lang: "ja", font: JA, size: 92 },
  { text: "你好!", lang: "zh", font: ZH, size: 112 },
  { text: "Hej!", lang: "sv", font: HAND, size: 124 },
  { text: "Hei!", lang: "no", font: HAND, size: 124 },
  { text: "Привет!", lang: "ru", font: HAND, size: 118 },
];
const STEP_MS = 2600;

// Japanese and Chinese handwriting fonts are fetched with only the letters used here (a few kB).
const EXTRA_FONTS = `https://fonts.googleapis.com/css2?family=Yomogi&family=Long+Cang&display=swap&text=${encodeURIComponent("こんにちは你好!")}`;
const loadExtraFonts = () => {
  if (typeof document === "undefined" || document.querySelector("link[data-greet-fonts]")) return;
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = EXTRA_FONTS;
  link.dataset.greetFonts = "";
  document.head.appendChild(link);
};

/** Waits (at most 2.5 s) for the handwriting fonts so no word flashes in a plain typeface first. */
const useFontsReady = () => {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    loadExtraFonts();
    let alive = true;
    const finish = () => { if (alive) setReady(true); };
    if (!document.fonts) { finish(); return; }
    const first = GREETINGS[0];
    // the first word decides when to start; the others keep loading in the background
    document.fonts.load(`400 ${first.size}px "${first.font}"`, first.text).then(finish, finish);
    GREETINGS.slice(1).forEach(g => { document.fonts.load(`600 ${g.size}px "${g.font}"`, g.text).catch(() => {}); });
    const timer = window.setTimeout(finish, 2500);
    return () => { alive = false; window.clearTimeout(timer); };
  }, []);
  return ready;
};

const RotatingHello = ({ className = "" }: { className?: string }) => {
  const ready = useFontsReady();
  const [index, setIndex] = useState(0);
  const grain = `greet${useId().replace(/[^a-zA-Z0-9]/g, "")}`;

  useEffect(() => {
    if (!ready) return;
    const timer = window.setInterval(() => setIndex(i => (i + 1) % GREETINGS.length), STEP_MS);
    return () => window.clearInterval(timer);
  }, [ready]);

  const g = GREETINGS[index];
  return (
    <div className={`select-none ${className}`}>
      <span className="sr-only">안녕하세요! · Hello!</span>
      <svg viewBox="0 0 640 170" className="block h-auto w-full overflow-visible" aria-hidden="true">
        <defs>
          {/* graphite on paper: slightly rough edges and a fine grain in the strokes */}
          <filter id={grain} x="-10%" y="-20%" width="120%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency="1.6" numOctaves="2" seed="7" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.4" xChannelSelector="R" yChannelSelector="G" result="rough" />
            <feColorMatrix in="noise" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -0.9 1.25" result="paper" />
            <feComposite in="rough" in2="paper" operator="in" result="pencil" />
            {/* a soft light halo keeps the word readable over the picture */}
            <feMorphology in="SourceAlpha" operator="dilate" radius="3" result="wide" />
            <feGaussianBlur in="wide" stdDeviation="7" result="soft" />
            <feFlood floodColor="#fffaf6" floodOpacity="0.85" />
            <feComposite in2="soft" operator="in" result="halo" />
            <feMerge><feMergeNode in="halo" /><feMergeNode in="pencil" /></feMerge>
          </filter>
        </defs>
        {ready && (
          <g filter={`url(#${grain})`}>
            <text
              key={index}
              lang={g.lang}
              className="greet-word"
              style={{ ["--greet-ms" as string]: `${STEP_MS}ms` }}
              x={320}
              y={118}
              textAnchor="middle"
              fontFamily={`"${g.font}", cursive`}
              fontSize={g.size}
              fontWeight={g.font === HAND ? 600 : 400}
              fill="#3a3148"
              stroke="#3a3148"
              strokeWidth={g.font === PEN ? 1.8 : g.font === JA ? 1.6 : 0.8}
              strokeLinejoin="round"
            >{g.text}</text>
          </g>
        )}
      </svg>
    </div>
  );
};

export default RotatingHello;
