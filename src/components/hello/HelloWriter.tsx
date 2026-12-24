import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";

// Sign-in greeting (owner's request, 2026-12-24), in the manner of a computer's first-start "hello":
// one word at a time in the same place, written from left to right as if by a pen, held, then faded
// before the next language. 안녕하세요 comes first; no "!".
// The letters are outlines taken from open-licence handwriting fonts (hellos.json: Gaegu Bold for
// Korean, Pacifico for the Latin and Cyrillic words, Hachi Maru Pop for Japanese, ZCOOL KuaiLe for
// Chinese), so no font has to load. Every outline starts at its leftmost point and is stored in both
// directions ("f" and "r"); a thick masked line runs along both at once, so the ink spreads rightwards
// like a pen, and each outline starts when the pen reaches its left edge.
type Stroke = { f: string; r: string; x0: number; x1: number };
type Hello = { text: string; lang: string; box: [number, number, number, number]; strokes: Stroke[] };

const VIEW_W = 560;
const VIEW_H = 170;
const MAX_W = 500; // widest a word may be drawn, in view units
const MAX_H = 140; // tallest, so words with long tails (j, р) keep the same size as the others
const MAX_SCALE = 1.3;
const REVEAL = 34; // width of the uncovering line, in font units (wider than the thickest pen stroke)
const HOLD_MS = 1600;
const FADE_MS = 600;

// the Korean and Japanese hands are lighter than Pacifico; a line of the same ink evens out the weight
const EXTRA_INK: Record<string, number> = { ko: 2.6, ja: 4 };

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
    const [x, y, w, h] = hello.box;
    const scale = Math.min(MAX_SCALE, MAX_W / w, MAX_H / h);
    transform = `translate(${VIEW_W / 2 - (x + w / 2) * scale} ${VIEW_H / 2 - (y + h / 2) * scale}) scale(${scale})`;
  }

  return (
    <div className={`select-none ${className}`}>
      <span className="sr-only">안녕하세요 · Hello</span>
      <svg viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} className="block h-auto w-full overflow-visible" aria-hidden="true">
        {hello && (
          <g ref={group} key={index} lang={hello.lang} style={{ opacity: 0, transformBox: "fill-box", transformOrigin: "center" }}>
            <g transform={transform}>
              <defs>
                {/* ink that runs from the shop's rose through plum to a deep indigo, left to right */}
                <linearGradient id={`${uid}-ink`} gradientUnits="userSpaceOnUse" x1={hello.box[0]} y1={0} x2={hello.box[0] + hello.box[2]} y2={0}>
                  <stop offset="0%" stopColor="#c8436e" />
                  <stop offset="50%" stopColor="#8c3a82" />
                  <stop offset="100%" stopColor="#3d3a8c" />
                </linearGradient>
                <mask id={`${uid}-m${index}`} maskUnits="userSpaceOnUse" x="-200" y="-300" width="1000" height="600">
                  {hello.strokes.flatMap((s, i) => [
                    <path key={`f${i}`} data-i={i} d={s.f} fill="none" stroke="#fff" strokeWidth={REVEAL} strokeLinecap="round" strokeLinejoin="round" />,
                    <path key={`r${i}`} data-i={i} d={s.r} fill="none" stroke="#fff" strokeWidth={REVEAL} strokeLinecap="round" strokeLinejoin="round" />,
                  ])}
                </mask>
              </defs>
              <path d={hello.strokes.map(s => `${s.f}Z`).join("")} fill={`url(#${uid}-ink)`} fillRule="nonzero" stroke={EXTRA_INK[hello.lang] ? `url(#${uid}-ink)` : "none"} strokeWidth={EXTRA_INK[hello.lang] || 0} strokeLinejoin="round" mask={`url(#${uid}-m${index})`} />
            </g>
          </g>
        )}
      </svg>
    </div>
  );
};

export default HelloWriter;
