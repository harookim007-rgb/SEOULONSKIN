import { useEffect, useId, useState } from "react";

// Sign-in page greeting (owner's request, 2026-12-24): "안녕하세요" in pencil handwriting, with the
// hellos of other countries drifting slowly in a row above and a row below it, all without "!".
// One muted colour for the hellos keeps it calm; the Korean word is the only strong mark.
const PEN = "Nanum Pen Script";
const HAND = "Caveat";
const JA = "Yomogi";
const ZH = "Long Cang";
type Word = [text: string, lang: string, font?: string];

const TOP: Word[] = [
  ["Hello", "en"], ["Bonjour", "fr"], ["Hola", "es"], ["Hallo", "de"], ["Ciao", "it"], ["Olá", "pt"], ["Hej", "sv"], ["Hei", "no"],
];
const BOTTOM: Word[] = [
  ["こんにちは", "ja", JA], ["Привет", "ru"], ["你好", "zh", ZH], ["Xin chào", "vi"], ["Salam", "ms"], ["Guten Tag", "de"], ["Kamusta", "tl"], ["Aloha", "haw"],
];

// Japanese and Chinese handwriting fonts are fetched with only the letters used here (a few kB).
const EXTRA_FONTS = `https://fonts.googleapis.com/css2?family=Yomogi&family=Long+Cang&display=swap&text=${encodeURIComponent("こんにちは你好")}`;

/** Waits (at most 2.5 s) for the handwriting fonts so nothing flashes in a plain typeface first. */
const useFontsReady = () => {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (!document.querySelector("link[data-hello-fonts]")) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = EXTRA_FONTS;
      link.dataset.helloFonts = "";
      document.head.appendChild(link);
    }
    let alive = true;
    const finish = () => { if (alive) setReady(true); };
    if (!document.fonts) { finish(); return; }
    Promise.all([
      document.fonts.load(`400 120px "${PEN}"`, "안녕하세요"),
      document.fonts.load(`500 24px "${HAND}"`, "Hello Привет"),
      document.fonts.load(`400 24px "${JA}"`, "こんにちは"),
      document.fonts.load(`400 24px "${ZH}"`, "你好"),
    ]).then(finish, finish);
    const timer = window.setTimeout(finish, 2500);
    return () => { alive = false; window.clearTimeout(timer); };
  }, []);
  return ready;
};

const Row = ({ words, reverse = false }: { words: Word[]; reverse?: boolean }) => {
  const list = (copy: number) => words.map(([text, lang, font], i) => (
    <span key={`${copy}-${i}`} lang={lang} className="hello-marquee-word flex shrink-0 items-center" aria-hidden={copy > 0 || undefined}>
      <span
        style={font
          // the Japanese and Chinese hands are drawn thinner than Caveat; a hairline stroke evens them out
          ? { fontFamily: `"${font}", cursive`, fontWeight: 400, fontSize: "0.88em", WebkitTextStroke: "0.5px currentColor" }
          : { fontFamily: `"${HAND}", cursive` }}
      >{text}</span>
      <span className="hello-marquee-dot" aria-hidden="true" />
    </span>
  ));
  return (
    <div className="hello-marquee">
      <div className={`hello-marquee-track ${reverse ? "hello-marquee-reverse" : ""}`}>
        {list(0)}
        {/* a second copy makes the loop seamless; it is not needed when motion is reduced */}
        <span className="contents motion-reduce:hidden">{list(1)}</span>
      </div>
    </div>
  );
};

const HelloMarquee = ({ className = "" }: { className?: string }) => {
  const ready = useFontsReady();
  const grain = `hello${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  return (
    <div className={`select-none transition-opacity duration-500 ${ready ? "opacity-100" : "opacity-0"} ${className}`}>
      <span className="sr-only">안녕하세요 · Hello</span>
      <div aria-hidden="true">
        <Row words={TOP} />
        <svg viewBox="0 0 520 150" className="mx-auto my-1 block h-auto w-full max-w-[520px] overflow-visible sm:my-2">
          <defs>
            {/* graphite on paper: slightly rough edges and a fine grain in the strokes */}
            <filter id={grain} x="-5%" y="-15%" width="110%" height="130%">
              <feTurbulence type="fractalNoise" baseFrequency="1.6" numOctaves="2" seed="7" result="noise" />
              <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.4" xChannelSelector="R" yChannelSelector="G" result="rough" />
              <feColorMatrix in="noise" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -0.9 1.25" result="paper" />
              <feComposite in="rough" in2="paper" operator="in" />
            </filter>
          </defs>
          {ready && (
            <text
              className="hello-write"
              style={{ animationDuration: "1.4s", animationDelay: "0.15s" }}
              filter={`url(#${grain})`}
              x={260}
              y={108}
              textAnchor="middle"
              fontFamily={`"${PEN}", cursive`}
              fontSize={136}
              fontWeight={400}
              fill="#2f3b55"
              stroke="#2f3b55"
              strokeWidth={1.8}
              strokeLinejoin="round"
            >안녕하세요</text>
          )}
        </svg>
        <Row words={BOTTOM} reverse />
      </div>
    </div>
  );
};

export default HelloMarquee;
