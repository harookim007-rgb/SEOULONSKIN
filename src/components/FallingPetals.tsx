import { useCallback, useMemo, useRef, useState } from "react";

interface FallingPetalsProps {
  count?: number;
  className?: string;
  /** Small petals falling a short way, for a small area such as around the logo. */
  compact?: boolean;
  /** Fewer, paler, slower petals that stay in the background. */
  soft?: boolean;
}

// Cherry blossom petal in the logo's pinks: a rounded petal with the notch at its tip.
const PETAL_TONES = [
  ["350 100% 97%", "347 72% 88%", "344 58% 79%"], // blush
  ["352 90% 96%", "348 66% 85%", "345 52% 74%"],  // rose
  ["20 70% 96%", "352 60% 89%", "346 48% 80%"],   // peach blossom
];
const PETAL_PATH =
  "M0 17 C -10 13, -15 3, -12 -7 C -10 -13, -5 -16, -2 -14 L 0 -10 L 2 -14 C 5 -16, 10 -13, 12 -7 C 15 3, 10 13, 0 17 Z";
const HEART_PATH = "M0 6 C -7 1, -9 -3, -6 -6 C -4 -8, -1 -7, 0 -4 C 1 -7, 4 -8, 6 -6 C 9 -3, 7 1, 0 6 Z";

const Petal = ({ tone, gradId }: { tone: number; gradId: string }) => {
  const [a, b, c] = PETAL_TONES[tone % PETAL_TONES.length];
  return (
    <svg viewBox="-20 -20 40 40" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <radialGradient id={gradId} cx="50%" cy="70%" r="75%">
          <stop offset="0%" stopColor={`hsl(${a})`} />
          <stop offset="60%" stopColor={`hsl(${b})`} />
          <stop offset="100%" stopColor={`hsl(${c})`} />
        </radialGradient>
      </defs>
      <path d={PETAL_PATH} fill={`url(#${gradId})`} />
      <path d="M0 15 C -1 6, -1 -2, 0 -9" stroke={`hsl(${c})`} strokeWidth="0.6" strokeOpacity="0.45" fill="none" />
    </svg>
  );
};

type PetalSpec = {
  key: string; left: number; size: number; duration: number; delay: number;
  sway: number; swaySpeed: number; opacity: number; tone: number;
};
type Burst = { id: number; x: number; y: number; tone: number };

let seq = 0;
const makePetal = (i: number, fromTop = false, compact = false, soft = false): PetalSpec => {
  // compact: a short fall across a small area, so smaller and quicker petals
  // soft: pale and slow, barely noticeable
  const duration = compact ? 6 + Math.random() * 4 : soft ? 24 + Math.random() * 12 : 18 + Math.random() * 14;
  return {
    key: `sakura-${i}-${++seq}`,
    left: Math.random() * 100,
    size: compact ? 8 + Math.random() * 5 : soft ? 10 + Math.random() * 6 : 12 + Math.random() * 9,
    duration,
    delay: fromTop ? 0 : -Math.random() * duration, // start mid-fall so the area is never empty
    sway: (compact ? 12 + Math.random() * 22 : 40 + Math.random() * 80) * (Math.random() > 0.5 ? 1 : -1),
    swaySpeed: compact ? 2.5 + Math.random() * 2 : 4 + Math.random() * 3,
    opacity: compact ? 0.6 + Math.random() * 0.3 : soft ? 0.2 + Math.random() * 0.18 : 0.45 + Math.random() * 0.3,
    tone: i % PETAL_TONES.length,
  };
};

// Pieces that fly out when a petal is tapped: direction and distance for each.
const FRAGMENTS = Array.from({ length: 7 }, (_, i) => {
  const angle = (i / 7) * Math.PI * 2 + 0.3;
  const dist = 18 + (i % 3) * 6;
  return { dx: Math.cos(angle) * dist, dy: Math.sin(angle) * dist, rot: i * 52 };
});
const HEARTS = [
  { dx: 0, size: 18, delay: 0 },
  { dx: -14, size: 11, delay: 120 },
  { dx: 13, size: 12, delay: 220 },
];

/**
 * Cherry blossom petals that drift down the page. Tapping or clicking a petal makes it
 * burst into small pieces and a few hearts that float up and fade; a new petal then
 * starts again from the top. Only the petals catch clicks; everything else passes through.
 */
const FallingPetals = ({ count = 16, className = "", compact = false, soft = false }: FallingPetalsProps) => {
  const initial = useMemo(() => Array.from({ length: count }, (_, i) => makePetal(i, false, compact, soft)), [count, compact, soft]);
  const [petals, setPetals] = useState<PetalSpec[]>(initial);
  const [bursts, setBursts] = useState<Burst[]>([]);
  const box = useRef<HTMLDivElement>(null);

  const pop = useCallback((index: number, el: HTMLElement) => {
    const area = box.current?.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    if (area) {
      const id = ++seq;
      const burst = { id, x: r.left - area.left + r.width / 2, y: r.top - area.top + r.height / 2, tone: petals[index]?.tone ?? 0 };
      setBursts(list => [...list, burst]);
      window.setTimeout(() => setBursts(list => list.filter(b => b.id !== id)), 1600);
    }
    setPetals(list => list.map((p, i) => (i === index ? makePetal(i, true, compact, soft) : p)));
  }, [petals, compact, soft]);

  return (
    <div ref={box} className={`pointer-events-none absolute inset-0 motion-reduce:hidden ${className}`} aria-hidden="true">
      {/* petals stay inside the area; the burst and hearts may float past its edge */}
      <div className="absolute inset-0 overflow-hidden">
      {petals.map((p, i) => (
        <div
          key={p.key}
          className={`absolute pointer-events-auto cursor-pointer p-1.5 -m-1.5 ${compact ? "top-0" : "top-[-40px]"}`}
          onPointerDown={e => pop(i, e.currentTarget)}
          style={{
            left: `${p.left}%`,
            width: p.size + 12,
            height: p.size + 12,
            opacity: p.opacity,
            animation: `petal-fall ${p.duration}s linear ${p.delay}s infinite, petal-sway ${p.swaySpeed}s ease-in-out ${p.delay}s infinite alternate`,
            ["--sway" as string]: `${p.sway}px`,
            ...(compact ? { ["--fall-from" as string]: "-24px", ["--fall-to" as string]: "170px" } : {}),
            ...(soft ? { ["--fall-from" as string]: "-24px", ["--fall-to" as string]: "calc(100dvh + 24px)" } : {}),
          }}
        >
          <Petal tone={p.tone} gradId={p.key} />
        </div>
      ))}
      </div>

      {bursts.map(b => {
        const [, mid, deep] = PETAL_TONES[b.tone % PETAL_TONES.length];
        return (
          <div key={b.id} className="absolute" style={{ left: b.x, top: b.y }}>
            {FRAGMENTS.map((f, i) => (
              <span
                key={i}
                className="petal-fragment absolute block h-[6px] w-[5px] rounded-[60%_60%_50%_50%]"
                style={{
                  background: `hsl(${i % 2 ? mid : deep})`,
                  ["--dx" as string]: `${f.dx}px`,
                  ["--dy" as string]: `${f.dy}px`,
                  ["--rot" as string]: `${f.rot}deg`,
                }}
              />
            ))}
            {HEARTS.map((h, i) => (
              <svg
                key={i}
                viewBox="-10 -10 20 20"
                className="petal-heart absolute"
                style={{ width: h.size, height: h.size, ["--dx" as string]: `${h.dx}px`, animationDelay: `${h.delay}ms` }}
              >
                <path d={HEART_PATH} fill="hsl(348 72% 72%)" />
              </svg>
            ))}
          </div>
        );
      })}
    </div>
  );
};

export default FallingPetals;
