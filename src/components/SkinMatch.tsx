import { useEffect, useMemo, useRef, useState } from "react";
import { AlertTriangle, ChevronDown, Info, Pencil, Star } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { consultTexts } from "@/lib/consultationData";
import { fill } from "@/lib/memberI18n";
import { cautionsFor, focusOf, orderedCategories, scoreProduct, verdictFor, type Verdict } from "@/lib/skinMatch";
import { skinMatchTexts } from "@/lib/skinMatchI18n";
import { useSkinProfile } from "@/hooks/useSkinProfile";
import { SkinProfileEditor } from "@/components/SkinProfilePicker";
import IngredientAnalysis from "@/components/IngredientAnalysis";

const DOT: Record<Verdict, string> = {
  great: "bg-emerald-600", good: "bg-emerald-500/80", care: "bg-amber-500", notIdeal: "bg-muted-foreground/60",
};

// Rows shown before "Show all": three on phones, five on larger screens.
const visibleCount = () => (typeof window !== "undefined" && window.innerWidth < 768 ? 3 : 5);

/**
 * Skin Match on the product page: how strongly the ingredient list covers nine skin needs
 * (0–4 gauges), which of them matter for the visitor's skin profile, and a short verdict.
 * Hidden for products without an ingredient list.
 */
const SkinMatch = ({ ingredients, moreHref }: { ingredients: unknown; moreHref?: string }) => {
  const { language } = useLanguage();
  const tx = skinMatchTexts(language);
  const skinNames = consultTexts(language).skin;
  const { profile, save, hasProfile } = useSkinProfile();
  const result = useMemo(() => scoreProduct(ingredients), [ingredients]);
  const [editing, setEditing] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [showIngredients, setShowIngredients] = useState(false);
  const [limit, setLimit] = useState(visibleCount);
  const [drawn, setDrawn] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const onResize = () => setLimit(visibleCount());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Gauges fill when the widget comes into view (their space is reserved from the start).
  useEffect(() => {
    const el = ref.current;
    if (!el || drawn) return;
    if (!("IntersectionObserver" in window)) { setDrawn(true); return; }
    const io = new IntersectionObserver(entries => { if (entries.some(e => e.isIntersecting)) { setDrawn(true); io.disconnect(); } }, { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, [drawn, result]);

  if (!result) return null;

  const focus = focusOf(profile);
  const verdict = verdictFor(result, profile);
  const rows = orderedCategories(result, profile);
  const shown = expanded ? rows : rows.slice(0, limit);
  const catName = (id: string) => tx.cats[id as keyof typeof tx.cats];

  const strong = rows.filter(r => focus.includes(r.id) && r.level >= 3);
  const some = rows.filter(r => focus.includes(r.id) && r.level >= 2);
  // German nouns keep their capital; ja/zh/ru have no case to change.
  const lc = (id: string) => (["de", "ja", "zh", "ru"].includes(language) ? catName(id) : catName(id).toLowerCase());
  const summaryText = !hasProfile ? tx.setHint
    : cautionsFor(result, profile).length ? tx.cautionSum
    : strong.length >= 2 ? fill(tx.rich2, { a: lc(strong[0].id), b: lc(strong[1].id) })
    : strong.length === 1 ? fill(tx.rich1, { a: lc(strong[0].id) })
    : some.length ? fill(tx.some, { a: lc(some[0].id) })
    : tx.few;

  const warnings = [
    result.fragrance.length ? tx.fragrance : null,
    result.dryingAlcohol.length ? tx.alcohol : null,
    (result.categories.find(c => c.id === "exfol")?.level || 0) >= 3 ? tx.exfolNote : null,
  ].filter(Boolean) as string[];

  return (
    <section ref={ref} aria-labelledby="skin-match-title" className="skin-match rounded-xl border border-border bg-card/60 p-4 font-sans [word-break:keep-all] md:p-5">
      <div className="flex items-start justify-between gap-2">
        <h2 id="skin-match-title" className="pt-2.5 text-base font-semibold tracking-tight md:text-lg">{tx.title}</h2>
        <button
          type="button"
          onClick={() => setEditing(true)}
          aria-label={tx.edit}
          className="-mr-2 -mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Pencil className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {hasProfile ? (
        <div className="mt-1 flex flex-wrap gap-2">
          {profile.type && <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium">{skinNames[profile.type][0]}</span>}
          {profile.sensitive && <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium">{skinNames.sensitive[0]}</span>}
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setEditing(true)}
          className="mt-2 inline-flex min-h-11 items-center rounded-full border border-foreground/70 px-4 text-sm font-medium transition-colors hover:bg-foreground hover:text-background"
        >
          {tx.setSkin}
        </button>
      )}

      {verdict && (
        <p className="mt-3 flex items-center gap-2 text-sm font-semibold">
          <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${DOT[verdict]}`} aria-hidden="true" />
          {tx.verdict[verdict]}
        </p>
      )}
      <p className={`${verdict ? "mt-1" : "mt-2"} text-sm leading-relaxed text-muted-foreground`}>{summaryText}</p>

      <ul className="mt-4 space-y-3 border-t border-border pt-4">
        {shown.map(r => {
          const mine = focus.includes(r.id);
          const label = catName(r.id);
          return (
            <li key={r.id} className="skin-match-row">
              <span className="skin-match-label flex items-center gap-1 text-sm font-medium">
                {label}
                {mine && (
                  <>
                    <Star className="skin-match-star h-3.5 w-3.5 shrink-0 fill-primary text-primary" aria-hidden="true" />
                    <span className="sr-only">({tx.forYou})</span>
                  </>
                )}
              </span>
              <span
                role="meter"
                aria-valuemin={0}
                aria-valuemax={4}
                aria-valuenow={r.level}
                aria-valuetext={tx.levels[r.level]}
                aria-label={label}
                className="skin-match-gauge relative block h-2 overflow-hidden rounded-full bg-muted"
              >
                <span
                  className={`absolute inset-0 origin-left rounded-full transition-transform duration-700 ease-out motion-reduce:transition-none ${mine ? "bg-primary" : "bg-foreground/70"}`}
                  style={{ transform: `scaleX(${drawn ? r.level / 4 : 0})` }}
                />
                {/* Quarter marks, so the four steps can be read without colour */}
                <span className="absolute inset-0 grid grid-cols-4" aria-hidden="true">
                  <span /><span className="border-l-2 border-background" /><span className="border-l-2 border-background" /><span className="border-l-2 border-background" />
                </span>
              </span>
              <span className="skin-match-level text-xs text-muted-foreground tabular-nums">{tx.levels[r.level]}</span>
              <span className="skin-match-foryou text-xs font-medium text-primary">{mine ? `★ ${tx.forYou}` : ""}</span>
            </li>
          );
        })}
      </ul>
      {rows.length > limit && (
        <button
          type="button"
          onClick={() => setExpanded(v => !v)}
          aria-expanded={expanded}
          className="mt-2 inline-flex min-h-11 items-center gap-1 text-sm font-medium underline-offset-4 hover:underline"
        >
          {expanded ? tx.showLess : `+ ${fill(tx.showAll, { n: String(rows.length) })}`}
        </button>
      )}

      <div className="mt-3 space-y-1 border-t border-border pt-3">
        {warnings.length > 0 && (
          <div className="flex items-start gap-2 py-1 text-sm">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
            <div>
              {warnings.map(w => <p key={w} className="font-medium">{w}</p>)}
              <p className="text-xs text-muted-foreground">{tx.patch}</p>
            </div>
          </div>
        )}
        <button
          type="button"
          onClick={() => setShowIngredients(v => !v)}
          aria-expanded={showIngredients}
          className="inline-flex min-h-11 items-center gap-1 text-sm font-medium"
        >
          {showIngredients ? tx.hideIng : tx.viewIng}
          <ChevronDown className={`h-4 w-4 transition-transform motion-reduce:transition-none ${showIngredients ? "rotate-180" : ""}`} aria-hidden="true" />
        </button>
        {showIngredients && <div className="pb-2"><IngredientAnalysis value={ingredients} compact moreHref={moreHref} /></div>}
        <p className="flex items-start gap-1.5 text-xs leading-relaxed text-muted-foreground">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{tx.disclaimer} {tx.disclaimer2}</span>
        </p>
      </div>

      <SkinProfileEditor open={editing} onOpenChange={setEditing} value={profile} onSave={save} />
    </section>
  );
};

export default SkinMatch;
