import { lazy, Suspense } from "react";

// The shapes are a separate download (they are only needed on sign-in screens); the box keeps
// its size meanwhile so nothing below it moves.
const load = () => import("./HelloDrawing");
const HelloDrawing = lazy(load);
/** Fetches the shapes ahead of time, so a pop-up can start drawing as soon as it opens. */
export const preloadHello = () => { load().catch(() => {}); };

/** pencil: "안녕하세요!" in pencil handwriting instead of the brush lettering (sign-in page). */
const HelloArt = ({ compact = false, pencil = false, className = "" }: { compact?: boolean; pencil?: boolean; className?: string }) => (
  <div role="img" aria-label={pencil ? "안녕하세요! · Hello" : "안녕하세요 · Hello"} className={`select-none ${compact ? "aspect-[360/278]" : "aspect-[808/318]"} ${className}`}>
    <Suspense fallback={null}><HelloDrawing compact={compact} pencil={pencil} /></Suspense>
  </div>
);

export default HelloArt;
