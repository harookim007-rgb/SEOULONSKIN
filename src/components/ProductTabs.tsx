import { useEffect, useState } from "react";

// Tab bar on the product page (Details / Ingredients / Reviews). It sticks below the site
// header when the header itself is sticky, jumps to the section and underlines the section
// being read.

export type ProductTab = { id: string; label: string };

const headerOffset = () => {
  const el = document.querySelector<HTMLElement>("[data-site-header]");
  if (!el) return 0;
  return getComputedStyle(el).position === "sticky" ? el.getBoundingClientRect().height : 0;
};

const ProductTabs = ({ tabs }: { tabs: ProductTab[] }) => {
  const [active, setActive] = useState(tabs[0]?.id);
  const [top, setTop] = useState(0);

  useEffect(() => {
    const measure = () => setTop(headerOffset());
    measure();
    window.addEventListener("resize", measure);
    const onScroll = () => {
      const line = headerOffset() + 80;
      let current = tabs[0]?.id;
      for (const t of tabs) {
        const el = document.getElementById(t.id);
        if (el && el.getBoundingClientRect().top <= line) current = t.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("resize", measure); window.removeEventListener("scroll", onScroll); };
  }, [tabs.map(t => t.id).join("|")]); // eslint-disable-line react-hooks/exhaustive-deps

  const go = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - headerOffset() - 56;
    window.scrollTo({ top: y, behavior: "smooth" });
  };

  if (tabs.length < 2) return null;
  return (
    <div className="sticky z-30 -mx-4 md:mx-0 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/85" style={{ top }}>
      <div className="flex border-b border-border">
        {tabs.map(t => (
          <button
            key={t.id}
            type="button"
            onClick={() => go(t.id)}
            className={`relative flex-1 py-3.5 md:py-4 font-sans text-sm md:text-[15px] font-semibold uppercase tracking-[0.06em] transition-colors ${active === t.id ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}
          >
            {t.label}
            <span className={`absolute inset-x-0 -bottom-px h-[2px] bg-foreground transition-transform duration-300 ${active === t.id ? "scale-x-100" : "scale-x-0"}`} />
          </button>
        ))}
      </div>
    </div>
  );
};

export default ProductTabs;
