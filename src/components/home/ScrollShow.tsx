import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useCategories, useProductQuery } from "@/hooks/useStoreData";
import { useLanguage } from "@/contexts/LanguageContext";
import { categoryIdsFor } from "@/lib/categoryTree";
import { getLocalizedBrand, getLocalizedProductName, productUi } from "@/lib/productI18n";
import type { PromoItem } from "@/lib/homeBlocks";

// "스크롤 프로모션" block: the section stays pinned below the header while the visitor scrolls,
// and the scroll position (down or up) wipes one slide over the previous one. The owner's own
// promotion slides come first, then products picked automatically.

type Slide = {
  key: string; image: string; photo: boolean; eyebrow: string; title: string; body: string;
  price?: string; oldPrice?: string; badge?: string; cta: string; link: string;
};

type Props = { source: string; categoryId: string; count: number; heading: string; promos: PromoItem[]; theme: string; pace: string; motion?: string; preview: boolean };

const THEME: Record<string, string> = {
  soft: "bg-[hsl(var(--primary-soft))] text-foreground",
  plain: "bg-background text-foreground",
  dark: "bg-foreground text-background",
};
// Scroll distance per slide, in % of the screen height.
const PACE: Record<string, number> = { fast: 60, normal: 90, slow: 130 };

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const ease = (n: number) => n * n * (3 - 2 * n);

const useReducedMotion = () => {
  const [reduced, setReduced] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return reduced;
};

// Height the sticky site header covers (0 when the header scrolls away).
const useHeaderHeight = () => {
  const [height, setHeight] = useState(0);
  useEffect(() => {
    const el = document.querySelector<HTMLElement>("[data-site-header]");
    if (!el) return;
    const measure = () => setHeight(getComputedStyle(el).position === "sticky" ? el.offsetHeight : 0);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return height;
};

const SlideLink = ({ to, className, children, ...rest }: { to: string; className?: string; children: React.ReactNode; tabIndex?: number; "aria-hidden"?: boolean }) => {
  if (/^https?:\/\//.test(to)) return <a href={to} target="_blank" rel="noopener noreferrer" className={className} {...rest}>{children}</a>;
  if (to.startsWith("/")) return <Link to={to} className={className} {...rest}>{children}</Link>;
  return <div className={className} aria-hidden={rest["aria-hidden"]}>{children}</div>;
};

const SlideImage = ({ slide }: { slide: Slide }) => slide.image
  ? <img src={slide.image} alt="" className={`h-full w-full ${slide.photo ? "object-cover" : "object-contain"}`} onError={e => { e.currentTarget.src = "/placeholder.svg"; }} />
  : <div className="h-full w-full bg-primary/15" />;

const SlideText = ({ slide, dark, heading }: { slide: Slide; dark: boolean; heading: string }) => (
  <div className="space-y-2.5 md:space-y-5 min-w-0">
    {(heading || slide.badge || slide.eyebrow) && (
      <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs md:text-sm font-sans font-semibold">
        {slide.badge && <span className="bg-primary px-2 py-0.5 text-primary-foreground tabular-nums">{slide.badge}</span>}
        <span className="opacity-75">{[heading, slide.eyebrow].filter(Boolean).join(" · ")}</span>
      </p>
    )}
    <h2 className="text-2xl md:text-4xl xl:text-5xl leading-tight pb-[0.12em] break-words line-clamp-3 [text-wrap:balance]">{slide.title}</h2>
    {slide.body && <p className="text-sm md:text-lg leading-relaxed whitespace-pre-line break-words opacity-80 line-clamp-3 md:line-clamp-5 max-w-[46ch]">{slide.body}</p>}
    {slide.price && (
      <p className="flex items-baseline gap-3 font-sans tabular-nums">
        <span className="text-xl md:text-3xl font-bold">{slide.price}</span>
        {slide.oldPrice && <span className="text-sm md:text-lg line-through opacity-60">{slide.oldPrice}</span>}
      </p>
    )}
    {slide.cta && slide.link && (
      <SlideLink to={slide.link} className={`inline-flex min-h-[44px] items-center justify-center px-7 py-2.5 text-sm font-sans font-bold transition-colors ${dark ? "bg-white text-black hover:bg-white/90" : "bg-foreground text-background hover:bg-foreground/85"}`}>
        {slide.cta}
      </SlideLink>
    )}
  </div>
);

const ScrollShow = ({ source, categoryId, count, heading, promos, theme, pace, motion = "up", preview }: Props) => {
  // "up": the next slide wipes up over the last one; "side": it slides in from the right.
  const sideways = motion === "side";
  const { language, formatPrice } = useLanguage();
  const { data: categories } = useCategories();
  const category = source === "category" ? (categories || []).find((c: any) => c.id === categoryId) : null;
  const wantsProducts = source !== "none" && (source !== "category" || !!categoryId);
  const { data: products, isPending } = useProductQuery(["scroll-show", source, categoryId, count, source === "category" ? !!categories : true], async () => {
    let query = supabase.from("products").select("*").eq("is_active", true);
    if (source === "featured") query = query.eq("is_featured", true);
    if (source === "sale") query = query.not("original_price", "is", null);
    if (source === "category") query = query.in("category_id", category ? categoryIdsFor(categories || [], category.slug) : [categoryId]);
    query = source === "ranking"
      ? query.order("manual_rank", { ascending: true, nullsFirst: false }).order("review_count", { ascending: false })
      : query.order("created_at", { ascending: false });
    // Two price columns cannot be compared in the request, so sale items are filtered here.
    const { data, error } = await query.limit(source === "sale" ? 200 : count);
    if (error) throw error;
    const list = data || [];
    return (source === "sale" ? list.filter(p => Number(p.original_price) > Number(p.price)) : list).slice(0, count);
  }, wantsProducts && (source !== "category" || !!categories));

  const slides = useMemo<Slide[]>(() => {
    const ui = productUi(language);
    const own = promos.filter(p => p.title.trim() || p.image.trim()).map((p, i) => ({
      key: `promo-${i}`, image: p.image.trim(), photo: true, eyebrow: "", title: p.title, body: p.body,
      cta: p.buttonLabel.trim(), link: p.link.trim(),
    }));
    const auto = (wantsProducts ? products || [] : []).map((p: any) => {
      const off = Number(p.original_price) > Number(p.price) ? Math.round((1 - p.price / p.original_price) * 100) : 0;
      return {
        key: p.id, image: p.image_url || p.thumbnail_url || "/placeholder.svg", photo: false,
        eyebrow: [source === "new" ? ui.new : "", getLocalizedBrand(p, language)].filter(Boolean).join(" · "),
        title: getLocalizedProductName(p, language), body: "",
        price: formatPrice(Number(p.price)), oldPrice: off > 0 ? formatPrice(Number(p.original_price)) : undefined,
        badge: off > 0 ? `-${off}%` : undefined, cta: ui.viewProduct, link: `/products/${p.slug}`,
      };
    });
    return [...own, ...auto];
  }, [promos, products, wantsProducts, source, language, formatPrice]);

  const reduced = useReducedMotion();
  const headerHeight = useHeaderHeight();
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const panels = useRef<(HTMLDivElement | null)[]>([]);
  const texts = useRef<(HTMLDivElement | null)[]>([]);
  const bars = useRef<(HTMLSpanElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const total = slides.length;
  const step = PACE[pace] || PACE.normal;
  const dark = theme === "dark";

  // Styles are written straight to the elements on each frame; going through React state on
  // every scroll event would re-render the whole section. The drawn position trails the real
  // one slightly, so the steps of a mouse wheel look continuous.
  useEffect(() => {
    if (reduced || total === 0) return;
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;
    let frame = 0;
    let shown: { p: number; intro: number } | null = null;

    const target = () => {
      const rect = section.getBoundingClientRect();
      const stageHeight = stage.offsetHeight;
      const distance = rect.height - stageHeight;
      return {
        p: distance > 0 ? clamp((headerHeight - rect.top) / distance) * (total - 1) : 0,
        intro: clamp(1 - (rect.top - headerHeight) / (stageHeight * 0.85)),
      };
    };
    const draw = ({ p, intro }: { p: number; intro: number }) => {
      // How far slide i has come in; each one rests before and after its change.
      const entered = (i: number) => (i <= 0 ? 1 : i >= total ? 0 : clamp((p - (i - 1) - 0.18) / 0.64));
      if (mediaRef.current) mediaRef.current.style.transform = `scale(${0.86 + 0.14 * ease(intro)})`;
      for (let i = 0; i < total; i++) {
        const t = ease(entered(i));
        const next = ease(entered(i + 1));
        const panel = panels.current[i];
        if (panel) {
          panel.style.visibility = t === 0 || next === 1 ? "hidden" : "visible";
          const picture = panel.firstElementChild as HTMLElement | null;
          if (sideways) {
            panel.style.clipPath = "";
            panel.style.transform = `translateX(${(1 - t) * 100 - next * 35}%)`;
            if (picture) picture.style.transform = `scale(${1.14 - 0.14 * (i === 0 ? ease(intro) : t)})`;
          } else {
            panel.style.clipPath = `inset(${(1 - t) * 100}% 0 0 0)`;
            panel.style.transform = "";
            if (picture) picture.style.transform = `translateY(${(1 - t) * 14 - next * 10}%) scale(${1.14 - 0.14 * (i === 0 ? ease(intro) : t)})`;
          }
        }
        const text = texts.current[i];
        if (text) {
          const come = i === 0 ? ease(clamp((intro - 0.4) / 0.6)) : ease(clamp((entered(i) - 0.42) / 0.5));
          const go = ease(clamp(entered(i + 1) / 0.46));
          const opacity = come * (1 - go);
          text.style.opacity = String(opacity);
          text.style.transform = sideways ? `translateX(${(1 - come) * 64 - go * 64}px)` : `translateY(${(1 - come) * 48 - go * 48}px)`;
          text.style.visibility = opacity < 0.01 ? "hidden" : "visible";
        }
        const bar = bars.current[i];
        if (bar) bar.style.transform = `scaleX(${t})`;
      }
      setActive(Math.round(p));
    };
    const tick = () => {
      frame = 0;
      const to = target();
      if (!shown) shown = to;
      else {
        shown = { p: shown.p + (to.p - shown.p) * 0.16, intro: shown.intro + (to.intro - shown.intro) * 0.16 };
        if (Math.abs(to.p - shown.p) < 0.001 && Math.abs(to.intro - shown.intro) < 0.001) shown = to;
      }
      draw(shown);
      if (shown !== to) frame = requestAnimationFrame(tick);
    };
    const wake = () => { if (!frame) frame = requestAnimationFrame(tick); };
    tick();
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);
    return () => {
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
      cancelAnimationFrame(frame);
    };
  }, [reduced, total, headerHeight, step, sideways]);

  const goTo = (i: number) => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage || total < 2) return;
    const distance = section.offsetHeight - stage.offsetHeight;
    window.scrollTo({ top: section.getBoundingClientRect().top + window.scrollY - headerHeight + (distance * i) / (total - 1), behavior: "smooth" });
  };

  if (total === 0) {
    if (wantsProducts && isPending) return <div className={`h-[70svh] ${THEME[theme] || THEME.soft}`} />;
    return preview
      ? <div className="container px-4 md:px-8"><p className="rounded-md border-2 border-dashed border-foreground/20 py-8 text-center text-sm font-sans opacity-70">스크롤 프로모션 · 조건에 맞는 상품이 없습니다. 실제 화면에는 표시되지 않습니다</p></div>
      : null;
  }

  // Visitors who turned animations off get the same slides as a plain list.
  if (reduced) {
    return (
      <section className={`py-12 md:py-20 ${THEME[theme] || THEME.soft}`}>
        <div className="container px-4 md:px-8 space-y-12 md:space-y-20">
          {slides.map(slide => (
            <div key={slide.key} className="grid gap-6 md:grid-cols-2 md:gap-14 md:items-center">
              <div className="aspect-square overflow-hidden bg-white"><SlideImage slide={slide} /></div>
              <SlideText slide={slide} dark={dark} heading={heading.trim()} />
            </div>
          ))}
        </div>
      </section>
    );
  }

  const stageHeight = `calc(100svh - ${headerHeight}px)`;
  return (
    <section ref={sectionRef} className={`relative ${THEME[theme] || THEME.soft}`} style={{ height: `calc(100svh - ${headerHeight}px + ${(total - 1) * step}svh)` }}>
      <div ref={stageRef} className="sticky overflow-hidden" style={{ top: headerHeight, height: stageHeight }}>
        <div className="container h-full px-4 md:px-8 py-4 md:py-8 grid grid-rows-[minmax(0,1fr)_auto] md:grid-rows-1 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] gap-4 md:gap-12 lg:gap-20 md:items-center">
          <div className="order-2 md:order-1 min-w-0 pb-2 md:pb-0 sm:pr-14 md:pr-0 space-y-4 md:space-y-10">
            <div className="grid items-end md:items-center">
              {slides.map((slide, i) => (
                <div key={slide.key} ref={el => { texts.current[i] = el; }} className="[grid-area:1/1] min-w-0" style={i === 0 ? undefined : { visibility: "hidden" }}>
                  <SlideText slide={slide} dark={dark} heading={heading.trim()} />
                </div>
              ))}
            </div>
            {total > 1 && (
              <div className="flex max-w-xs gap-1.5 pr-20 sm:pr-0">
                {slides.map((slide, i) => (
                  <button key={slide.key} type="button" onClick={() => goTo(i)} aria-label={slide.title || `${i + 1}`} aria-current={active === i} className="group/bar flex h-6 flex-1 items-center">
                    <span className="relative block h-[3px] w-full overflow-hidden">
                      <span className="absolute inset-0 bg-current opacity-20 transition-opacity group-hover/bar:opacity-40" />
                      <span ref={el => { bars.current[i] = el; }} className="absolute inset-0 origin-left bg-current" style={{ transform: `scaleX(${i === 0 ? 1 : 0})` }} />
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
          <div ref={mediaRef} className="order-1 md:order-2 relative h-full min-h-0 w-full overflow-hidden bg-white will-change-transform">
            {slides.map((slide, i) => (
              <div key={slide.key} ref={el => { panels.current[i] = el; }} className="absolute inset-0 overflow-hidden bg-white" style={i === 0 ? undefined : { visibility: "hidden" }}>
                <div className="h-full w-full will-change-transform">
                  <SlideLink to={slide.link} tabIndex={-1} aria-hidden className="block h-full w-full"><SlideImage slide={slide} /></SlideLink>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ScrollShow;
