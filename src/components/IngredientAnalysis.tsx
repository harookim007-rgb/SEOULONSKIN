import { useMemo, useState, type ReactNode } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { useLanguage } from "@/contexts/LanguageContext";
import { analyzeIngredients, bandOf, readProductIngredients, type GradeBand, type Ingredient } from "@/lib/ingredients/analyze";
import { ingredientUi, purposeName } from "@/lib/ingredients/i18n";

// Ingredient analysis on the product page: grade composition, flagged groups (20 of concern,
// allergens, functional ingredients) and ingredients by purpose. Every group opens a sheet
// listing its ingredients with their grade.

export const BAND_STYLE: Record<GradeBand, { dot: string; bar: string; range: string }> = {
  low: { dot: "bg-[#7ed3df] text-white", bar: "bg-[#7ed3df]", range: "1-2" },
  mid: { dot: "bg-[#f4cf48] text-white", bar: "bg-[#f4cf48]", range: "3-6" },
  high: { dot: "bg-[#ec6a64] text-white", bar: "bg-[#ec6a64]", range: "7-10" },
  unknown: { dot: "bg-neutral-300 text-white", bar: "bg-neutral-300", range: "" },
};

export const GradeDot = ({ grade, className = "" }: { grade: number | null; className?: string }) => (
  <span className={`inline-flex h-7 min-w-[28px] shrink-0 items-center justify-center rounded-full px-1.5 font-sans text-[13px] font-bold tabular-nums ${BAND_STYLE[bandOf(grade)].dot} ${className}`}>
    {grade ?? "?"}
  </span>
);

type SheetState = { title: string; items: Ingredient[] } | null;

// compact: the short version shown next to the price (composition, flagged groups and the main
// purposes) with a link to the full analysis further down the page.
const IngredientAnalysis = ({ value, compact = false, moreHref }: { value: unknown; compact?: boolean; moreHref?: string }) => {
  const { language } = useLanguage();
  const tx = ingredientUi(language);
  const data = useMemo(() => readProductIngredients(value), [value]);
  const a = useMemo(() => analyzeIngredients(data), [data]);
  const [sheet, setSheet] = useState<SheetState>(null);

  if (a.items.length === 0) return null;

  const total = a.items.length;
  const chips: { band: GradeBand | "all"; label: string; count: number }[] = [
    { band: "all", label: tx("all"), count: total },
    { band: "low", label: tx("low"), count: a.bands.low.length },
    { band: "mid", label: tx("mid"), count: a.bands.mid.length },
    { band: "high", label: tx("high"), count: a.bands.high.length },
    ...(a.bands.unknown.length ? [{ band: "unknown" as const, label: tx("unknown"), count: a.bands.unknown.length }] : []),
  ];
  const open = (title: string, items: Ingredient[]) => items.length && setSheet({ title, items });

  const charted = a.purposes;
  const max = Math.max(1, ...charted.map(p => p.items.length));
  const top = charted.filter(p => p.items.length > 0).slice(0, 2).map(p => purposeName(p.code, language));
  const sep = language === "ja" ? "・" : language === "zh" ? "、" : ", ";

  return (
    <section className={`font-sans ${compact ? "rounded-xl border border-border p-4 md:p-5" : ""}`}>
      {compact ? (
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-sm md:text-base font-semibold uppercase tracking-[0.12em]">{tx("section")}</h3>
          {moreHref && (
            <a href={moreHref} onClick={e => { e.preventDefault(); document.getElementById(moreHref.slice(1))?.scrollIntoView({ behavior: "smooth", block: "start" }); }}
              className="flex items-center gap-0.5 text-xs md:text-sm text-muted-foreground hover:text-foreground">
              {tx("viewAll")}<ChevronRight className="h-4 w-4" />
            </a>
          )}
        </div>
      ) : (
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">{tx("section")}</h2>
      )}

      {/* Composition by grade */}
      {!compact && <h3 className="mt-8 text-base md:text-lg font-semibold">{tx("composition")}</h3>}
      <div className={`${compact ? "mt-3" : "mt-4"} -mx-1 flex gap-2 overflow-x-auto px-1 pb-1 scrollbar-hide`}>
        {chips.map(c => {
          const items = c.band === "all" ? a.items : a.bands[c.band];
          const zero = c.count === 0;
          return (
            <button
              key={c.band}
              type="button"
              disabled={zero}
              onClick={() => open(c.band === "all" ? tx("allList") : `${BAND_STYLE[c.band].range} ${c.label}`.trim(), items)}
              className={`flex shrink-0 items-center gap-2 rounded-full bg-muted/70 ${compact ? "px-3 py-2 text-xs md:text-sm" : "px-4 py-2.5 text-sm md:text-[15px]"} transition-colors hover:bg-muted disabled:cursor-default disabled:hover:bg-muted/70`}
            >
              {c.band !== "all" && (
                <span className={`inline-flex h-6 items-center justify-center rounded-full px-2 text-xs font-bold ${BAND_STYLE[c.band].dot}`}>
                  {BAND_STYLE[c.band].range || "?"}
                </span>
              )}
              <span className="text-foreground/80">{c.label}</span>
              <span className="font-bold tabular-nums">{zero && c.band === "high" ? tx("free") : c.count}</span>
            </button>
          );
        })}
      </div>
      <div className={`${compact ? "mt-3 h-2" : "mt-5 h-3"} flex w-full overflow-hidden rounded-full bg-muted`} aria-hidden="true">
        {(["unknown", "low", "mid", "high"] as GradeBand[]).map(b =>
          a.bands[b].length ? <div key={b} className={BAND_STYLE[b].bar} style={{ width: `${(a.bands[b].length / total) * 100}%` }} /> : null,
        )}
      </div>

      {/* Flagged groups */}
      <div className={compact ? "mt-4 border-t border-border pt-3" : "mt-8 border-t border-border pt-8"}>
        <button type="button" onClick={() => open(tx("allList"), a.items)} className="group flex w-full items-center justify-between text-left">
          <h3 className={compact ? "text-sm md:text-[15px] font-semibold" : "text-base md:text-lg font-semibold"}>{tx("allList")} <span className="tabular-nums">{total}</span></h3>
          <span className="flex items-center gap-1 text-sm text-muted-foreground group-hover:text-foreground">{tx("viewAll")}<ChevronRight className="h-4 w-4" /></span>
        </button>
        <div className={compact ? "mt-1" : "mt-4 space-y-1"}>
          <GroupRow label={tx("caution20")} items={a.caution20} free={tx("free")} onOpen={open} />
          <GroupRow label={tx("allergen")} items={a.allergens} free={tx("free")} onOpen={open} />
          {a.functional.map(f => <GroupRow key={f.flag} label={tx(f.flag)} items={f.items} free={tx("free")} onOpen={open} />)}
        </div>
      </div>

      {compact && top.length > 0 && (
        <p className="mt-3 border-t border-border pt-3 text-sm leading-snug text-muted-foreground">
          {renderHelp(tx("purposeHelp"), <span className="font-semibold text-foreground">{top.join(sep)}</span>)}
        </p>
      )}

      {/* By purpose */}
      {!compact && top.length > 0 && (
        <div className="mt-8 border-t border-border pt-8">
          <h3 className="text-base md:text-lg font-semibold">{tx("byPurpose")}</h3>
          <p className="mt-2 text-lg md:text-xl font-semibold leading-snug text-muted-foreground">
            {renderHelp(tx("purposeHelp"), <span className="text-foreground">{top.join(sep)}</span>)}
          </p>
          <div className="mt-6 -mx-1 flex gap-1 overflow-x-auto px-1 pb-2 scrollbar-hide">
            {charted.map(p => {
              const n = p.items.length;
              const name = purposeName(p.code, language);
              return (
                <button
                  key={p.code}
                  type="button"
                  disabled={n === 0}
                  onClick={() => open(name, p.items)}
                  className="flex w-[84px] md:w-[96px] shrink-0 flex-col items-center gap-2 rounded-lg py-1 disabled:cursor-default"
                >
                  <span className={`text-base md:text-lg font-bold tabular-nums ${n ? "" : "text-muted-foreground/50"}`}>{n}</span>
                  <span className="relative flex h-24 w-12 items-end overflow-hidden rounded-xl bg-muted/70">
                    {n > 0 && <span className="w-full rounded-xl bg-[#7ed3df] transition-[height] duration-700" style={{ height: `${Math.max(16, (n / max) * 100)}%` }} />}
                  </span>
                  <span className={`text-center text-xs md:text-sm leading-tight ${n ? "text-foreground" : "text-muted-foreground/60"}`}>{name}</span>
                </button>
              );
            })}
          </div>
          <p className="mt-6 text-xs leading-relaxed text-muted-foreground">{tx("purposeNote")}</p>
        </div>
      )}
      {!compact && <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{tx("gradeNote")}</p>}

      <Sheet open={!!sheet} onOpenChange={o => !o && setSheet(null)}>
        <SheetContent side="bottom" className="mx-auto max-h-[82dvh] w-full max-w-2xl overflow-y-auto rounded-t-2xl px-5 pb-8 pt-3 md:px-8">
          <div className="mx-auto mb-4 h-1 w-12 rounded-full bg-muted" />
          <SheetHeader className="text-left">
            <SheetTitle className="flex items-center justify-between gap-4 font-sans text-lg md:text-xl font-semibold">
              <span>{sheet?.title}</span>
              <span className="tabular-nums">{sheet?.items.length}</span>
            </SheetTitle>
            <SheetDescription className="text-sm">{tx("nameNote")}</SheetDescription>
          </SheetHeader>
          <ul className="mt-5 space-y-2">
            {sheet?.items.map(i => (
              <li key={i.raw} className="flex items-start gap-3 rounded-xl bg-muted/50 px-4 py-3.5">
                <GradeDot grade={i.grade} className="mt-0.5" />
                <div className="min-w-0">
                  <p className="font-sans text-[15px] font-medium leading-snug">{i.en}</p>
                  {(i.purposes.length > 0 || i.flags.length > 0) && (
                    <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                      {i.purposes.map(p => purposeName(p, language)).join(sep)}
                      {i.flags.includes("c20") && <span className="ml-2 rounded bg-[#ec6a64]/10 px-1.5 py-0.5 text-[11px] font-medium text-[#c9453f]">{tx("caution20")}</span>}
                      {i.flags.includes("alg") && <span className="ml-2 rounded bg-[#f4cf48]/20 px-1.5 py-0.5 text-[11px] font-medium text-[#9a7a00]">{tx("allergen")}</span>}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </SheetContent>
      </Sheet>
    </section>
  );
};

const GroupRow = ({ label, items, free, onOpen }: { label: string; items: Ingredient[]; free: string; onOpen: (title: string, items: Ingredient[]) => void }) => {
  const zero = items.length === 0;
  return (
    <button
      type="button"
      disabled={zero}
      onClick={() => onOpen(label, items)}
      className={`flex w-full items-center justify-between gap-4 rounded-md py-2.5 text-left text-sm md:text-[15px] ${zero ? "cursor-default text-muted-foreground/60" : "text-foreground hover:bg-muted/40"}`}
    >
      <span>{label}</span>
      <span className="flex items-center gap-1.5 font-bold tabular-nums">
        {zero ? free : items.length}
        {!zero && <ChevronDown className="h-4 w-4" />}
      </span>
    </button>
  );
};

// "{list} — ..." with the list rendered bold.
const renderHelp = (template: string, list: ReactNode) => {
  const [before, after] = template.split("{list}");
  return <>{before}{list}{after}</>;
};

export default IngredientAnalysis;
