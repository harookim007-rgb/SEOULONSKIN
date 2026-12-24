import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";

// Sign-in greeting (owner's request, 2026-12-24), in the manner of a computer's first-start "hello":
// one word at a time in the same place, written stroke by stroke as if by a pen, held, then faded
// before the next language. 안녕하세요 comes first; no "!".
// The letters are outlines taken from open-licence handwriting fonts (hellos.json: Nanum Pen Script,
// Marck Script, Yomogi, Long Cang), so no font has to load and every word draws the same way.
// Each outline is uncovered by a thick line that runs along it, which reads as the pen moving.
type Hello = { text: string; lang: string; box: [number, number, number, number]; d: string[] };

const VIEW_W = 520;
const VIEW_H = 150;
const MAX_W = 470; // widest a word may be drawn, in view units
const MAX_SCALE = 1.35;
const REVEAL = 16; // width of the uncovering line, in font units (a little wider than the pen strokes)
const HOLD_MS = 1500;
const FADE_MS = 550;
const INK = "#2b3550";

const drawMs = (h: Hello) => (h.lang === "ko" || h.lang === "ja" ? 2300 : 1800);

const reducedMotion = () => typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

const HelloWriter = ({ className = "" }: { className?: string }) => {
  const [hellos, setHellos] = useState<Hello[] | null>(null);
  const [index, setIndex] = useState(0);
  const group = useRef<SVGGElement>(null);
  const maskId = `hw${useId().replace(/[^a-zA-Z0-9]/g, "")}`;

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
    const strokes = Array.from(g.querySelectorAll<SVGPathElement>("mask path"));
    const timers: number[] = [];
    const animations: Animation[] = [];
    const next = () => setIndex(i => (i + 1) % hellos.length);

    if (reducedMotion() || typeof strokes[0]?.animate !== "function") {
      strokes.forEach(p => { p.style.strokeDasharray = "none"; });
      g.style.opacity = "1";
      timers.push(window.setTimeout(next, 3200));
      return () => timers.forEach(t => window.clearTimeout(t));
    }

    const lengths = strokes.map(p => p.getTotalLength());
    const total = lengths.reduce((a, b) => a + b, 0) || 1;
    const draw = drawMs(hello);
    let start = 0;
    g.style.opacity = "1";
    g.style.filter = "none";
    strokes.forEach((p, i) => {
      const len = lengths[i] + 1;
      // a contour is fully uncovered a little after half its outline has been travelled, so the next
      // one starts while it finishes: the word flows on like handwriting
      const duration = Math.max(120, (lengths[i] / total) * draw * 1.6);
      p.style.strokeDasharray = `${len} ${len}`;
      p.style.strokeDashoffset = `${len}`;
      animations.push(p.animate(
        [{ strokeDashoffset: len }, { strokeDashoffset: 0 }],
        { duration, delay: start, easing: "cubic-bezier(0.45, 0.05, 0.35, 1)", fill: "forwards" },
      ));
      start += (lengths[i] / total) * draw;
    });
    const written = start + 250;
    timers.push(window.setTimeout(() => {
      animations.push(g.animate(
        [{ opacity: 1, filter: "blur(0px)", transform: "translateY(0)" }, { opacity: 0, filter: "blur(3px)", transform: "translateY(-4px)" }],
        { duration: FADE_MS, easing: "ease-in", fill: "forwards" },
      ));
    }, written + HOLD_MS));
    timers.push(window.setTimeout(next, written + HOLD_MS + FADE_MS + 120));
    return () => {
      timers.forEach(t => window.clearTimeout(t));
      animations.forEach(a => a.cancel());
    };
  }, [hellos, index]);

  const hello = hellos?.[index];
  let transform = "";
  if (hello) {
    const [x, y, w, h] = hello.box;
    const scale = Math.min(MAX_SCALE, MAX_W / w);
    transform = `translate(${VIEW_W / 2 - (x + w / 2) * scale} ${VIEW_H / 2 - (y + h / 2) * scale}) scale(${scale})`;
  }

  return (
    <div className={`select-none ${className}`}>
      <span className="sr-only">안녕하세요 · Hello</span>
      <svg viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} className="block h-auto w-full overflow-visible" aria-hidden="true">
        {hello && (
          <g ref={group} key={index} lang={hello.lang} style={{ opacity: 0, transformBox: "fill-box", transformOrigin: "center" }}>
            <g transform={transform}>
              <mask id={`${maskId}-${index}`} maskUnits="userSpaceOnUse" x="-100" y="-200" width="800" height="400">
                {hello.d.map((d, i) => (
                  <path key={i} d={d} fill="none" stroke="#fff" strokeWidth={REVEAL} strokeLinecap="round" strokeLinejoin="round" />
                ))}
              </mask>
              {/* the Japanese hand is drawn thinner than the others; a hairline of ink evens it out */}
              <path d={hello.d.join("")} fill={INK} fillRule="nonzero" stroke={hello.lang === "ja" ? INK : "none"} strokeWidth={2.6} strokeLinejoin="round" mask={`url(#${maskId}-${index})`} />
            </g>
          </g>
        )}
      </svg>
    </div>
  );
};

export default HelloWriter;
