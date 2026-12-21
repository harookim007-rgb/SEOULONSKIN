import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ProductCard from "@/components/ProductCard";

// A row of products that slides sideways: swipe on phones, arrows / mouse wheel / drag on PC.
// The mouse wheel moves the row only while it can still move that way, then the page scrolls on.
const ProductRail = ({ products, label }: { products: any[]; label: string }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: true });
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const [dragging, setDragging] = useState(false);

  const update = () => {
    const el = ref.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft <= 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 });
  };

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return; // trackpads already scroll sideways
      const max = el.scrollWidth - el.clientWidth;
      if (max <= 0) return;
      if ((e.deltaY < 0 && el.scrollLeft <= 0) || (e.deltaY > 0 && el.scrollLeft >= max - 1)) return;
      e.preventDefault();
      el.scrollLeft = Math.max(0, Math.min(max, el.scrollLeft + e.deltaY));
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      el.removeEventListener("wheel", onWheel);
    };
  }, [products.length]);

  const page = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: "smooth" });
  };

  // Drag with the mouse (touch already swipes natively).
  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0 || !ref.current) return;
    drag.current = { x: e.clientX, left: ref.current.scrollLeft, moved: false };
  };
  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || !ref.current) return;
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) > 6) { d.moved = true; setDragging(true); }
    if (d.moved) ref.current.scrollLeft = d.left - dx;
  };
  const endDrag = () => {
    if (drag.current?.moved) setTimeout(() => setDragging(false), 0);
    drag.current = null;
  };

  if (!products.length) return null;

  const arrow = "absolute top-[38%] z-10 hidden md:flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/95 text-foreground shadow-sm transition-opacity hover:border-primary hover:text-primary disabled:pointer-events-none disabled:opacity-0";

  return (
    <div className="relative" role="region" aria-roledescription="carousel" aria-label={label}>
      <button type="button" aria-label="Previous" className={`${arrow} -left-2 lg:-left-5`} onClick={() => page(-1)} disabled={edge.start}>
        <ChevronLeft className="h-5 w-5" />
      </button>
      <div
        ref={ref}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        onClickCapture={e => { if (dragging) { e.preventDefault(); e.stopPropagation(); } }}
        onDragStart={e => e.preventDefault()}
        className={`-mx-3 flex gap-3 overflow-x-auto overscroll-x-contain px-3 pb-2 md:mx-0 md:gap-5 md:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${dragging ? "cursor-grabbing select-none" : "snap-x snap-mandatory"}`}
      >
        {products.map(product => (
          <div key={product.id} className="w-[44%] shrink-0 snap-start sm:w-[31%] md:w-[23%] lg:w-[18.6%]">
            <ProductCard product={product} />
          </div>
        ))}
      </div>
      <button type="button" aria-label="Next" className={`${arrow} -right-2 lg:-right-5`} onClick={() => page(1)} disabled={edge.end}>
        <ChevronRight className="h-5 w-5" />
      </button>
    </div>
  );
};

export default ProductRail;
