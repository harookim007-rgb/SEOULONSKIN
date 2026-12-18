import { useMemo } from "react";

interface FallingPetalsProps {
  count?: number;
  className?: string;
}

// Cherry blossom petal in the logo's pinks: a rounded petal with the notch at its tip.
const PETAL_TONES = [
  ["350 100% 97%", "347 72% 88%", "344 58% 79%"], // blush
  ["352 90% 96%", "348 66% 85%", "345 52% 74%"],  // rose
  ["20 70% 96%", "352 60% 89%", "346 48% 80%"],   // peach blossom
];

const Petal = ({ tone, id }: { tone: number; id: string }) => {
  const [a, b, c] = PETAL_TONES[tone % PETAL_TONES.length];
  return (
    <svg viewBox="-20 -20 40 40" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      <defs>
        <radialGradient id={id} cx="50%" cy="70%" r="75%">
          <stop offset="0%" stopColor={`hsl(${a})`} />
          <stop offset="60%" stopColor={`hsl(${b})`} />
          <stop offset="100%" stopColor={`hsl(${c})`} />
        </radialGradient>
      </defs>
      <path
        d="M0 17 C -10 13, -15 3, -12 -7 C -10 -13, -5 -16, -2 -14 L 0 -10 L 2 -14 C 5 -16, 10 -13, 12 -7 C 15 3, 10 13, 0 17 Z"
        fill={`url(#${id})`}
      />
      <path d="M0 15 C -1 6, -1 -2, 0 -9" stroke={`hsl(${c})`} strokeWidth="0.6" strokeOpacity="0.45" fill="none" />
    </svg>
  );
};

const FallingPetals = ({ count = 16, className = "" }: FallingPetalsProps) => {
  const petals = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => {
        const duration = 14 + Math.random() * 12;
        return {
          id: `sakura-${i}-${Math.random().toString(36).slice(2, 7)}`,
          left: Math.random() * 100,
          size: 11 + Math.random() * 10,
          duration,
          delay: -Math.random() * duration, // start mid-fall so the screen is never empty
          sway: (40 + Math.random() * 90) * (Math.random() > 0.5 ? 1 : -1),
          swaySpeed: 3.5 + Math.random() * 3,
          opacity: 0.55 + Math.random() * 0.35,
          tone: i % PETAL_TONES.length,
        };
      }),
    [count]
  );

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden motion-reduce:hidden ${className}`} aria-hidden="true">
      {petals.map((p) => (
        <div
          key={p.id}
          className="absolute top-[-40px]"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size,
            opacity: p.opacity,
            animation: `petal-fall ${p.duration}s linear ${p.delay}s infinite, petal-sway ${p.swaySpeed}s ease-in-out ${p.delay}s infinite alternate`,
            ["--sway" as string]: `${p.sway}px`,
          }}
        >
          <Petal tone={p.tone} id={p.id} />
        </div>
      ))}
    </div>
  );
};

export default FallingPetals;
