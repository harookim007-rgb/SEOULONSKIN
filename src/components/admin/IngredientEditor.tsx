import { useMemo, useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { analyzeIngredients, lookupIngredient, parseIngredientList, type IngredientOverride, type ProductIngredients } from "@/lib/ingredients/analyze";
import { PURPOSES, purposeName } from "@/lib/ingredients/i18n";
import { GradeDot } from "@/components/IngredientAnalysis";

// Product editor > 성분: paste the full ingredient list, see how each one was recognised, and
// fill in the English name, grade and purposes of the ones the built-in dictionary doesn't know.

const FLAG_LABEL: Record<string, string> = {
  c20: "20가지 주의", alg: "알레르기", "fn-uv": "자외선 차단 기능성", "fn-wrinkle": "주름 개선 기능성",
  "fn-bright": "미백 기능성", "fn-acne": "여드름 기능성", "fn-hairloss": "탈모 기능성",
};
const HANGUL = /[가-힣]/;

const IngredientEditor = ({ value, onChange }: { value: ProductIngredients; onChange: (next: ProductIngredients) => void }) => {
  // The text box keeps what the admin typed; the list is re-parsed from it on every change.
  const [text, setText] = useState(() => value.list.join(", "));
  const [onlyUnknown, setOnlyUnknown] = useState(false);
  const analysis = useMemo(() => analyzeIngredients(value), [value]);

  const setList = (t: string) => {
    setText(t);
    const list = parseIngredientList(t);
    const custom = Object.fromEntries(Object.entries(value.custom || {}).filter(([k]) => list.includes(k)));
    onChange({ list, custom });
  };
  const setCustom = (raw: string, patch: IngredientOverride) => {
    const cur = { ...(value.custom?.[raw] || {}), ...patch };
    if (!cur.en) delete cur.en;
    if (cur.purposes && cur.purposes.length === 0) delete cur.purposes;
    const custom = { ...(value.custom || {}) };
    if (Object.keys(cur).length) custom[raw] = cur; else delete custom[raw];
    onChange({ ...value, custom });
  };

  const unknown = analysis.items.filter(i => i.grade == null || (HANGUL.test(i.en)));
  const rows = onlyUnknown ? unknown : analysis.items;

  return (
    <div className="space-y-5">
      <div className="space-y-2">
        <Label className="text-base">전성분</Label>
        <p className="text-xs text-muted-foreground leading-relaxed">
          제품 뒷면이나 브랜드 사이트의 전성분을 그대로 붙여넣으세요 (쉼표나 줄바꿈으로 구분). <b>영문(INCI) 전성분</b>을 넣으면 해외 고객에게 정확한 이름으로 보여요.
          한글로 넣어도 사전에 있는 성분은 자동으로 영문 이름·등급·배합 목적이 채워져요.
        </p>
        <Textarea
          value={text}
          onChange={e => setList(e.target.value)}
          rows={6}
          placeholder="예) Water, Glycerin, Niacinamide, 1,2-Hexanediol, Butylene Glycol, ...  또는  정제수, 글리세린, 나이아신아마이드, ..."
          className="font-mono text-xs leading-relaxed"
        />
      </div>

      {analysis.items.length > 0 && (
        <>
          <div className="flex flex-wrap items-center gap-2 text-sm">
            <span className="rounded-full bg-muted px-3 py-1">전체 <b>{analysis.items.length}</b></span>
            <span className="rounded-full bg-[#7ed3df]/20 px-3 py-1">1-2 낮은 위험 <b>{analysis.bands.low.length}</b></span>
            <span className="rounded-full bg-[#f4cf48]/25 px-3 py-1">3-6 중간 위험 <b>{analysis.bands.mid.length}</b></span>
            <span className="rounded-full bg-[#ec6a64]/15 px-3 py-1">7-10 높은 위험 <b>{analysis.bands.high.length}</b></span>
            <span className="rounded-full bg-muted px-3 py-1">등급 미정 <b>{analysis.bands.unknown.length}</b></span>
            <label className="ml-auto flex items-center gap-2 text-xs text-muted-foreground">
              <input type="checkbox" checked={onlyUnknown} onChange={e => setOnlyUnknown(e.target.checked)} />
              확인이 필요한 성분만 ({unknown.length})
            </label>
          </div>

          {unknown.length > 0 && (
            <p className="rounded-md border border-amber-300/60 bg-amber-50 px-3 py-2 text-xs leading-relaxed text-amber-900">
              {unknown.length}개 성분은 사전에 없어서 등급이 &lsquo;미정&rsquo;으로 보이거나 한글 이름 그대로 보여요. 아래에서 영문 이름과 등급, 배합 목적을 넣어 주면 상품 페이지에 반영돼요.
            </p>
          )}

          <div className="divide-y rounded-md border">
            {rows.map(item => {
              const custom = value.custom?.[item.raw] || {};
              const base = lookupIngredient(item.raw);
              const needs = item.grade == null || HANGUL.test(item.en);
              return (
                <div key={item.raw} className={`grid gap-3 p-3 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] ${needs ? "bg-amber-50/40" : ""}`}>
                  <div className="flex items-start gap-3 min-w-0">
                    <GradeDot grade={item.grade} />
                    <div className="min-w-0">
                      <p className="text-sm font-medium break-words">{item.raw}</p>
                      <p className="text-xs text-muted-foreground break-words">
                        {base.known ? <>{base.ko && base.ko !== item.raw ? `${base.ko} · ` : ""}{base.en}</> : "사전에 없는 성분"}
                      </p>
                      <div className="mt-1 flex flex-wrap gap-1">
                        {item.purposes.map(p => <span key={p} className="rounded bg-muted px-1.5 py-0.5 text-[11px]">{purposeName(p, "ko")}</span>)}
                        {item.flags.map(f => <span key={f} className="rounded bg-foreground/5 px-1.5 py-0.5 text-[11px] font-medium">{FLAG_LABEL[f]}</span>)}
                      </div>
                    </div>
                  </div>
                  <div className="grid gap-2 sm:grid-cols-[1fr_120px]">
                    <Input
                      value={custom.en || ""}
                      onChange={e => setCustom(item.raw, { en: e.target.value })}
                      placeholder={base.known && !HANGUL.test(base.en) ? `영문 이름 (기본: ${base.en})` : "영문 이름 (INCI)"}
                      className="h-9 text-xs"
                    />
                    <Select
                      value={"grade" in custom ? String(custom.grade ?? "none") : "auto"}
                      onValueChange={v => {
                        if (v === "auto") {
                          const { grade: _drop, ...rest } = custom;
                          const next = { ...(value.custom || {}) };
                          if (Object.keys(rest).length) next[item.raw] = rest; else delete next[item.raw];
                          onChange({ ...value, custom: next });
                          return;
                        }
                        setCustom(item.raw, { grade: v === "none" ? null : Number(v) });
                      }}
                    >
                      <SelectTrigger className="h-9 text-xs"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="auto">등급: 자동{base.grade != null ? ` (${base.grade})` : ""}</SelectItem>
                        <SelectItem value="none">등급 미정</SelectItem>
                        {Array.from({ length: 10 }, (_, i) => i + 1).map(n => <SelectItem key={n} value={String(n)}>{n}등급</SelectItem>)}
                      </SelectContent>
                    </Select>
                    <div className="flex flex-wrap gap-1 sm:col-span-2">
                      {Object.keys(PURPOSES).map(code => {
                        const on = (custom.purposes || item.purposes).includes(code);
                        return (
                          <button
                            key={code}
                            type="button"
                            onClick={() => {
                              const cur = custom.purposes || item.purposes;
                              setCustom(item.raw, { purposes: on ? cur.filter(p => p !== code) : [...cur, code] });
                            }}
                            className={`rounded-full border px-2 py-0.5 text-[11px] transition-colors ${on ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground hover:bg-muted"}`}
                          >
                            {PURPOSES[code].ko}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">
            등급은 EWG Skin Deep 기준의 참고값이에요 (1-2 낮음, 3-6 중간, 7-10 높음). 상품 페이지에는 &lsquo;참고용이며 제품 자체의 안전성을 뜻하지 않는다&rsquo;는 안내가 함께 표시돼요.
          </p>
        </>
      )}
    </div>
  );
};

export default IngredientEditor;
