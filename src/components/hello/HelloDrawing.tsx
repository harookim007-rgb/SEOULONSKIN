import { useEffect, useId, useState } from "react";
import letters from "./letters.json";

// "안녕하세요" in brush lettering with hellos from other countries around it, traced from the
// owner's own design into shapes (letters.json), so it needs no fonts. The wide layout is that
// design; the compact one is for phones and the sign-in pop-up.
type WordKey = keyof typeof letters.words;
type Place = [key: WordKey, x: number, y: number, scale: number, color?: string];
type Layout = { box: string; main: [number, number, number]; words: Place[] };

const WIDE: Layout = {
  box: "238 256 808 318",
  main: [640.4, 399, 1],
  words: [
    ["hello", 664.7, 292.2, 1], ["salam", 508.4, 298.6, 1], ["bonjour", 815.2, 312.9, 1], ["ciao", 388.1, 319.2, 1],
    ["xinchao", 923.2, 354.2, 1], ["hola", 347.4, 376.1, 1], ["konnichiwa", 964.4, 413.8, 1], ["hei", 373.3, 434.5, 1],
    ["hola", 295, 438, 0.74, "#746a66"], ["gutentag", 932.8, 477.1, 1], ["halo", 312.6, 489.7, 1], ["pershendetje", 890.1, 527.7, 1],
    ["salut", 403.2, 516.3, 1], ["aloha", 758.8, 544.7, 1], ["hi", 494.8, 543.7, 1], ["kamusta", 620, 539.9, 1],
  ],
};
const COMPACT: Layout = {
  box: "0 0 360 278",
  main: [180, 135, 0.76],
  words: [
    ["hello", 174, 24, 0.76], ["salam", 64, 26, 0.68], ["bonjour", 292, 28, 0.68], ["hola", 112, 68, 0.7],
    ["xinchao", 208, 67, 0.66], ["ciao", 35, 68, 0.72], ["konnichiwa", 312, 72, 0.62], ["hei", 38, 206, 0.8],
    ["salut", 120, 209, 0.74], ["hola", 202, 207, 0.66, "#746a66"], ["gutentag", 298, 208, 0.7], ["halo", 46, 253, 0.74],
    ["hi", 118, 253, 0.74], ["kamusta", 202, 255, 0.68], ["aloha", 304, 253, 0.74],
  ],
};

// Seconds: the five syllables are brushed in one after another, then the hellos are written around them.
const SYLLABLE = 0.15;
const WORDS_FROM = 0.85;
const WORD = 0.07;

// Pencil version of "안녕하세요!" (sign-in page, owner's request 2026-12-23): handwritten in Nanum Pen
// Script with a graphite grain, written in one syllable after another and then waving like a greeting.
// Offsets are the font's advances at 100px; each syllable leans a little so it reads as handwriting.
const PENCIL_FONT = "Nanum Pen Script";
const PENCIL_SIZE = 118;
const PENCIL: [ch: string, advance: number, dy: number, rotate: number][] = [
  ["안", 67, 2, -4], ["녕", 71.7, -3, 3], ["하", 65, 1, -2], ["세", 70.1, -2, 3], ["요", 47.9, 3, -3], ["!", 27.4, -4, 6],
];
const PENCIL_WIDTH = PENCIL.reduce((w, [, a]) => w + a, 0) * PENCIL_SIZE / 100;

const usePencilFont = () => {
  const spec = `${PENCIL_SIZE}px "${PENCIL_FONT}"`;
  const [ready, setReady] = useState(() => typeof document === "undefined" || !document.fonts || document.fonts.check(spec, "안녕하세요!"));
  useEffect(() => {
    if (ready) return;
    let done = false;
    const finish = () => { if (!done) { done = true; setReady(true); } };
    // Wait for the handwriting font so the greeting never flashes in a plain typeface first.
    document.fonts.load(spec, "안녕하세요!").then(finish, finish);
    const timer = window.setTimeout(finish, 2000);
    return () => { done = true; window.clearTimeout(timer); };
  }, [ready, spec]);
  return ready;
};

const PencilHello = () => {
  const ready = usePencilFont();
  const grain = `pencil${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  let x = -PENCIL_WIDTH / 2;
  return (
    <g filter={`url(#${grain})`} fillRule="nonzero" style={{ visibility: ready ? "visible" : "hidden" }}>
      <defs>
        {/* rough edges and a few gaps in the strokes, like graphite on paper */}
        <filter id={grain} x="-5%" y="-10%" width="110%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="1.6" numOctaves="2" seed="7" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.4" xChannelSelector="R" yChannelSelector="G" result="rough" />
          <feColorMatrix in="noise" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -0.9 1.25" result="paper" />
          <feComposite in="rough" in2="paper" operator="in" />
        </filter>
      </defs>
      {ready && PENCIL.map(([ch, advance, dy, rotate], i) => {
        const left = x;
        x += advance * PENCIL_SIZE / 100;
        return (
          <g key={i} transform={`translate(${left.toFixed(1)} ${PENCIL_SIZE * 0.3 + dy}) rotate(${rotate})`}>
            <text
              className="hello-pencil"
              style={{ animationDelay: `${i * 0.16}s, ${2.2 + i * 0.09}s` }}
              fontFamily={`"${PENCIL_FONT}", cursive`}
              fontSize={PENCIL_SIZE}
              fontWeight={400}
              fill="#2f3b55"
              stroke="#2f3b55"
              strokeWidth={1.8}
              strokeLinejoin="round"
            >{ch}</text>
          </g>
        );
      })}
    </g>
  );
};

const HelloDrawing = ({ compact, pencil = false }: { compact: boolean; pencil?: boolean }) => {
  const layout = compact ? COMPACT : WIDE;
  return (
    <svg viewBox={layout.box} className="block h-full w-full overflow-visible" fillRule="evenodd" aria-hidden="true">
      <g transform={`translate(${layout.main[0]} ${layout.main[1]}) scale(${layout.main[2]})`}>
        {pencil ? <PencilHello /> : letters.main.map((s, i) => (
          <g key={i} className="hello-brush" style={{ animationDelay: `${i * SYLLABLE}s` }}>
            <path d={s.d} fill="#2b4670" />
            <path d={s.dark} fill="#213a60" />
          </g>
        ))}
      </g>
      {layout.words.map(([key, x, y, scale, color], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${scale})`}>
          <g className="hello-float" style={{ animationDelay: `${2.6 + (i % 5) * 0.7}s`, animationDuration: `${5 + (i % 4) * 0.8}s` }}>
            <path className="hello-write" style={{ animationDelay: `${WORDS_FROM + i * WORD}s` }} d={letters.words[key].d} fill={color || letters.words[key].color} />
          </g>
        </g>
      ))}
    </svg>
  );
};

export default HelloDrawing;
