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

const HelloDrawing = ({ compact }: { compact: boolean }) => {
  const layout = compact ? COMPACT : WIDE;
  return (
    <svg viewBox={layout.box} className="block h-full w-full overflow-visible" fillRule="evenodd" aria-hidden="true">
      <g transform={`translate(${layout.main[0]} ${layout.main[1]}) scale(${layout.main[2]})`}>
        {letters.main.map((s, i) => (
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
