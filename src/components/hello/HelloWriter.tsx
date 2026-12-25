import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from "react";

// Sign-in greeting (owner's request, 2026-12-25), in the manner of a phone's first-start "hello".
// In the middle, one word at a time is written from left to right as if by a pen, held, then faded:
// 안녕하세요 → Hello → Hallo → Hola → Bonjour → Ciao → Olá → Hej, and round again; no "!".
// Around it, the hellos of the other languages are shown all together in a lighter ink, and the one
// that is being written in the middle darkens.
// The letters are outlines taken from open-licence handwriting fonts (hellos.json: Nanum Pen Script for
// Korean, Sacramento for the Latin words, Klee One for Japanese), so no font has to load. Every outline
// starts at its leftmost point and is stored in both directions ("f" and "r"); a thick masked line runs
// along both at once, so the ink spreads rightwards like a pen, and each outline starts when the pen
// reaches its left edge.
type Stroke = { f: string; r: string; x0: number; x1: number };
type Hello = { text: string; lang: string; box: [number, number, number, number]; strokes: Stroke[] };

const ROTATION = ["ko", "en", "de", "es", "fr", "it", "pt", "sv"];
// the words shown all together around the middle: [lang, row] (0 = above, 1 = below)
const AROUND: [string, 0 | 1][] = [
  ["en", 0], ["fr", 0], ["es", 0], ["it", 0],
  ["de", 1], ["pt", 1], ["ja", 1], ["sv", 1], ["no", 1],
];

const VIEW_W = 680;
const VIEW_H = 400;
const BASELINE = 238; // the middle word sits on this line; tails (j) hang below
const ROW_BASELINES = [78, 368];
const MAX_W = 600; // widest the middle word may be drawn, in view units
const MAX_SCALE = 1.6;
const AROUND_SCALE = 0.47;
const AROUND_GAP = 26;
const LANG_SCALE: Record<string, number> = { ja: 0.8 }; // Japanese glyphs fill the whole em
const REVEAL = 16; // width of the uncovering line, in font units (wider than the thin pen strokes)
const HOLD_MS = 1000;
const FADE_MS = 380;
const INK = "hsl(var(--foreground))"; // the shop's own dark text colour, a soft warm charcoal

const drawMs = (h: Hello) => Math.round(800 + h.box[2] * 1.6);

const reducedMotion = () => typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

const outline = (h: Hello) => h.strokes.map(s => `${s.f}Z`).join("");

const HelloWriter = ({ className = "" }: { className?: string }) => {
  const [hellos, setHellos] = useState<Hello[] | null>(null);
  const [step, setStep] = useState(0);
  const group = useRef<SVGGElement>(null);
  const uid = `hw${useId().replace(/[^a-zA-Z0-9]/g, "")}`;

  useEffect(() => {
    let alive = true;
    import("./hellos.json").then(m => { if (alive) setHellos(m.default as Hello[]); });
    return () => { alive = false; };
  }, []);

  const byLang = useMemo(() => new Map((hellos || []).map(h => [h.lang, h])), [hellos]);
  const hello = byLang.get(ROTATION[step % ROTATION.length]);

  // the words around the middle, laid out in two centred rows with a slight handwritten wobble
  const around = useMemo(() => {
    const rows: { h: Hello; x: number; y: number; scale: number }[][] = [[], []];
    for (const [lang, row] of AROUND) {
      const h = byLang.get(lang);
      if (h) rows[row].push({ h, x: 0, y: ROW_BASELINES[row], scale: AROUND_SCALE * (LANG_SCALE[lang] || 1) });
    }
    return rows.flatMap(items => {
      const width = items.reduce((w, it) => w + it.h.box[2] * it.scale, 0) + AROUND_GAP * (items.length - 1);
      let x = (VIEW_W - width) / 2;
      return items.map((it, i) => {
        const placed = { ...it, x: x - it.h.box[0] * it.scale, y: it.y + (i % 2 ? 7 : -5) };
        x += it.h.box[2] * it.scale + AROUND_GAP;
        return placed;
      });
    });
  }, [byLang]);

  // Write the current word, keep it, fade it, then move on.
  useLayoutEffect(() => {
    const g = group.current;
    if (!hello || !g) return;
    const lines = Array.from(g.querySelectorAll<SVGPathElement>("mask path"));
    const timers: number[] = [];
    const animations: Animation[] = [];
    const next = () => setStep(s => s + 1);

    if (reducedMotion() || typeof lines[0]?.animate !== "function") {
      lines.forEach(p => { p.style.strokeDasharray = "none"; });
      g.style.opacity = "1";
      timers.push(window.setTimeout(next, 2600));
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
      const across = Math.max(120, ((s.x1 - s.x0) / width) * draw);
      end = Math.max(end, delay + across);
      p.style.strokeDasharray = `${len} ${len}`;
      p.style.strokeDashoffset = `${len}`;
      animations.push(p.animate(
        [{ strokeDashoffset: len }, { strokeDashoffset: 0 }],
        { duration: across * 2, delay, easing: "linear", fill: "forwards" },
      ));
    });
    const written = end + 200;
    timers.push(window.setTimeout(() => {
      animations.push(g.animate(
        [{ opacity: 1, filter: "blur(0px)", transform: "translateY(0)" }, { opacity: 0, filter: "blur(3px)", transform: "translateY(-5px)" }],
        { duration: FADE_MS, easing: "ease-in", fill: "forwards" },
      ));
    }, written + HOLD_MS));
    timers.push(window.setTimeout(next, written + HOLD_MS + FADE_MS + 100));
    return () => {
      timers.forEach(t => window.clearTimeout(t));
      animations.forEach(a => a.cancel());
    };
  }, [hello, step]);

  let transform = "";
  if (hello) {
    const [x, , w] = hello.box;
    const scale = Math.min(MAX_SCALE, MAX_W / w);
    transform = `translate(${VIEW_W / 2 - (x + w / 2) * scale} ${BASELINE}) scale(${scale})`;
  }

  return (
    <div className={`select-none ${className}`}>
      <span className="sr-only">안녕하세요 · Hello · Hallo · Hola · Bonjour · Ciao · Olá · Hej · Hei · こんにちは</span>
      <svg viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} className="block h-auto w-full overflow-visible" aria-hidden="true">
        {around.map(({ h, x, y, scale }, i) => (
          <g key={h.lang} className="hello-around" style={{ animationDelay: `${0.15 + i * 0.07}s` }}>
            <path
              transform={`translate(${x} ${y}) scale(${scale})`}
              d={outline(h)}
              fill={INK}
              style={{ fillOpacity: hello?.lang === h.lang ? 0.92 : 0.45, transition: "fill-opacity 0.45s ease" }}
            />
          </g>
        ))}
        {hello && (
          <g ref={group} key={step} lang={hello.lang} style={{ opacity: 0, transformBox: "fill-box", transformOrigin: "center" }}>
            <g transform={transform}>
              <defs>
                <mask id={`${uid}-m${step}`} maskUnits="userSpaceOnUse" x="-200" y="-300" width="1000" height="600">
                  {hello.strokes.flatMap((s, i) => [
                    <path key={`f${i}`} data-i={i} d={s.f} fill="none" stroke="#fff" strokeWidth={REVEAL} strokeLinecap="round" strokeLinejoin="round" />,
                    <path key={`r${i}`} data-i={i} d={s.r} fill="none" stroke="#fff" strokeWidth={REVEAL} strokeLinecap="round" strokeLinejoin="round" />,
                  ])}
                </mask>
              </defs>
              <path d={outline(hello)} fill={INK} fillRule="nonzero" mask={`url(#${uid}-m${step})`} />
            </g>
          </g>
        )}
      </svg>
    </div>
  );
};

export default HelloWriter;
