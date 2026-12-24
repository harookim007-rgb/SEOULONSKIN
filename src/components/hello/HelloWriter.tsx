import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";

// Sign-in greeting (owner's request, 2026-12-24), in the manner of a computer's first-start "hello":
// one word at a time in the same place, written from left to right as if by a pen, held, then faded
// before the next language. 안녕하세요 comes first; no "!".
// The letters are outlines taken from open-licence handwriting fonts (hellos.json: Nanum Pen Script for
// Korean, Sacramento for the Latin words, Great Vibes for Russian, Klee One for Japanese and Chinese),
// so no font has to load. Every outline starts at its leftmost point and is stored in both
// directions ("f" and "r"); a thick masked line runs along both at once, so the ink spreads rightwards
// like a pen, and each outline starts when the pen reaches its left edge.
type Stroke = { f: string; r: string; x0: number; x1: number };
type Hello = { text: string; lang: string; box: [number, number, number, number]; strokes: Stroke[] };

const VIEW_W = 680;
const VIEW_H = 236;
const BASELINE = 150; // every word sits on the same line, like handwriting on paper; tails (j, р) hang below
const MAX_W = 620; // widest a word may be drawn, in view units
const MAX_SCALE = 1.8;
// Japanese and Chinese glyphs fill the whole em, so they are drawn a little smaller to match the others
const LANG_SCALE: Record<string, number> = { ja: 1.4, zh: 1.4 };
const REVEAL = 16; // width of the uncovering line, in font units (wider than the thin pen strokes)
const HOLD_MS = 1600;
const INK = "hsl(var(--foreground))"; // the shop's own dark text colour, a soft warm charcoal
const FADE_MS = 600;

const drawMs = (h: Hello) => Math.round(1500 + h.box[2] * 2.4);

const reducedMotion = () => typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

const HelloWriter = ({ className = "" }: { className?: string }) => {
  const [hellos, setHellos] = useState<Hello[] | null>(null);
  const [index, setIndex] = useState(0);
  const group = useRef<SVGGElement>(null);
  const uid = `hw${useId().replace(/[^a-zA-Z0-9]/g, "")}`;

  useEffect(() => {
    let alive = true;
    import("./hellos.json").then(m => { if (alive) setHellos(m.default as Hello[]); });
    return () => { alive = false; };
  }, []);

  // Write the current word, keep it, fade it, then move on.
  useLayoutEffect(() => {
    const g = group.current;
    if (!hellos || !g) return;
    const hello = hellos[index];
    const lines = Array.from(g.querySelectorAll<SVGPathElement>("mask path"));
    const timers: number[] = [];
    const animations: Animation[] = [];
    const next = () => setIndex(i => (i + 1) % hellos.length);

    if (reducedMotion() || typeof lines[0]?.animate !== "function") {
      lines.forEach(p => { p.style.strokeDasharray = "none"; });
      g.style.opacity = "1";
      timers.push(window.setTimeout(next, 3200));
      return () => timers.forEach(t => window.clearTimeout(t));
    }

    const [x0, , width] = hello.box;
    const draw = drawMs(hello);
    let end = 0;
    g.style.opacity = "1";
    lines.forEach(p => {
      const s = hello.strokes[Number(p.dataset.i)];
      const len = p.getTotalLength() + 1;
      // the pen moves at an even speed across the word: an outline starts when the pen reaches its left
      // edge and is filled by the time the pen passes its right edge (both directions meet there)
      const delay = ((s.x0 - x0) / width) * draw;
      const across = Math.max(160, ((s.x1 - s.x0) / width) * draw);
      const duration = across * 2;
      end = Math.max(end, delay + across);
      p.style.strokeDasharray = `${len} ${len}`;
      p.style.strokeDashoffset = `${len}`;
      animations.push(p.animate(
        [{ strokeDashoffset: len }, { strokeDashoffset: 0 }],
        { duration, delay, easing: "linear", fill: "forwards" },
      ));
    });
    const written = end + 300;
    timers.push(window.setTimeout(() => {
      animations.push(g.animate(
        [{ opacity: 1, filter: "blur(0px)", transform: "translateY(0)" }, { opacity: 0, filter: "blur(4px)", transform: "translateY(-6px)" }],
        { duration: FADE_MS, easing: "ease-in", fill: "forwards" },
      ));
    }, written + HOLD_MS));
    timers.push(window.setTimeout(next, written + HOLD_MS + FADE_MS + 150));
    return () => {
      timers.forEach(t => window.clearTimeout(t));
      animations.forEach(a => a.cancel());
    };
  }, [hellos, index]);

  const hello = hellos?.[index];
  let transform = "";
  if (hello) {
    const [x, , w] = hello.box;
    const scale = Math.min(LANG_SCALE[hello.lang] || MAX_SCALE, MAX_W / w);
    transform = `translate(${VIEW_W / 2 - (x + w / 2) * scale} ${BASELINE}) scale(${scale})`;
  }

  return (
    <div className={`select-none ${className}`}>
      <span className="sr-only">안녕하세요 · Hello</span>
      <svg viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} className="block h-auto w-full overflow-visible" aria-hidden="true">
        {hello && (
          <g ref={group} key={index} lang={hello.lang} style={{ opacity: 0, transformBox: "fill-box", transformOrigin: "center" }}>
            <g transform={transform}>
              <defs>
                <mask id={`${uid}-m${index}`} maskUnits="userSpaceOnUse" x="-200" y="-300" width="1000" height="600">
                  {hello.strokes.flatMap((s, i) => [
                    <path key={`f${i}`} data-i={i} d={s.f} fill="none" stroke="#fff" strokeWidth={REVEAL} strokeLinecap="round" strokeLinejoin="round" />,
                    <path key={`r${i}`} data-i={i} d={s.r} fill="none" stroke="#fff" strokeWidth={REVEAL} strokeLinecap="round" strokeLinejoin="round" />,
                  ])}
                </mask>
              </defs>
              <path d={hello.strokes.map(s => `${s.f}Z`).join("")} fill={INK} fillRule="nonzero" mask={`url(#${uid}-m${index})`} />
            </g>
          </g>
        )}
      </svg>
    </div>
  );
};

export default HelloWriter;
