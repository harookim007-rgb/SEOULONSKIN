import { DICTIONARY, type Flag } from "./dictionary";
import { CHART_PURPOSES, FUNCTIONAL } from "./i18n";

// What is saved in products.ingredients: the list as printed on the package (in order), plus
// what the admin filled in for ingredients the dictionary does not know (or wants to correct).
export type IngredientOverride = { en?: string; grade?: number | null; purposes?: string[] };
export type ProductIngredients = { list: string[]; custom?: Record<string, IngredientOverride> };

export type Ingredient = {
  raw: string;            // as typed by the admin
  ko: string | null;      // Korean name, when known
  en: string;             // name shown on the storefront
  grade: number | null;   // 1-10, null = not graded
  purposes: string[];
  flags: Flag[];
  known: boolean;         // found in the dictionary or by a family rule
};

export type GradeBand = "low" | "mid" | "high" | "unknown";
export const bandOf = (grade: number | null): GradeBand =>
  grade == null ? "unknown" : grade <= 2 ? "low" : grade <= 6 ? "mid" : "high";

// Matching ignores case, spaces and punctuation, so "Caprylic/Capric Triglyceride",
// "카프릴릭/카프릭 트라이글리세라이드" and "caprylic capric triglyceride" are all the same.
export const normalizeName = (s: string) =>
  s.toLowerCase().normalize("NFKC").replace(/[\s\-_/.,·・()（）[\]'"’`*:]/g, "");

type Known = Omit<Ingredient, "raw">;
const INDEX = new Map<string, Known>();
for (const [ko, en, grade, purposes, flags = "", aliases = []] of DICTIONARY) {
  const entry: Known = {
    ko, en, grade,
    purposes: purposes.split(/\s+/).filter(Boolean),
    flags: flags.split(/\s+/).filter(Boolean) as Flag[],
    known: true,
  };
  for (const name of [ko, en, ...aliases]) {
    const key = normalizeName(name);
    if (key && !INDEX.has(key)) INDEX.set(key, entry);
  }
}

// Families that are easier to recognise by pattern than to list one by one.
const FAMILY_RULES: { test: RegExp; make: (raw: string) => Partial<Known> }[] = [
  { test: /paraben|파라벤/i, make: () => ({ grade: 4, purposes: ["pres"], flags: ["c20"] }) },
  { test: /^(peg|피이지|폴리에틸렌글라이콜)[-\s]?\d+/i, make: () => ({ grade: 3, purposes: ["emul"], flags: ["c20"] }) },
  // Synthetic (tar) colours: Korean "적색 40호", US "Red 40", or a CI number below 70000.
  { test: /^(적색|황색|청색|녹색|등색|자색|흑색)\s*\d+\s*호|^(red|yellow|blue|green|orange|violet)\s*\d+(\s*lake)?$|^ci\s*[1-6]\d{4}$/i, make: () => ({ grade: 4, purposes: ["color"], flags: ["c20"] }) },
  { test: /^ci\s*7\d{4}$/i, make: () => ({ grade: 2, purposes: ["color"] }) },
  { test: /(extract|추출물)$/i, make: () => ({ purposes: ["cond"] }) },
  { test: /(ferment|발효)/i, make: () => ({ purposes: ["cond"] }) },
  { test: /(oil|오일)$/i, make: () => ({ purposes: ["occl", "cond"] }) },
  { test: /(butter|버터)$/i, make: () => ({ purposes: ["occl"] }) },
  { test: /(peptide|펩타이드)/i, make: () => ({ purposes: ["cond"] }) },
];

const HANGUL = /[가-힣]/;

export const lookupIngredient = (raw: string, custom?: IngredientOverride): Ingredient => {
  const name = raw.trim();
  const hit = INDEX.get(normalizeName(name));
  let base: Known;
  if (hit) {
    base = hit;
  } else {
    const rule = FAMILY_RULES.find(r => r.test.test(name));
    const made = rule?.make(name) || {};
    base = {
      ko: HANGUL.test(name) ? name : null,
      en: name,
      grade: made.grade ?? null,
      purposes: made.purposes || [],
      flags: (made.flags || []) as Flag[],
      known: !!rule && made.grade !== undefined,
    };
  }
  return {
    raw: name,
    ko: base.ko,
    en: custom?.en?.trim() || base.en,
    grade: custom && "grade" in custom ? (custom.grade ?? null) : base.grade,
    purposes: custom?.purposes?.length ? custom.purposes : base.purposes,
    flags: base.flags,
    known: base.known || !!custom?.en || (custom?.grade != null),
  };
};

// Splits a pasted ingredient list. Commas inside chemical names such as "1,2-Hexanediol"
// (a digit on both sides) are kept; line breaks also separate ingredients.
export const parseIngredientList = (text: string): string[] => {
  const out: string[] = [];
  let cur = "";
  let depth = 0;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === "(" || ch === "（" || ch === "[") depth++;
    if ((ch === ")" || ch === "）" || ch === "]") && depth > 0) depth--;
    const between = /\d/.test(text[i - 1] || "") && /\d/.test(text[i + 1] || "");
    if ((ch === "," || ch === "，" || ch === "、") && depth === 0 && !between) { out.push(cur); cur = ""; continue; }
    if (ch === "\n" || ch === "\r" || ch === ";") { out.push(cur); cur = ""; continue; }
    cur += ch;
  }
  out.push(cur);
  const seen = new Set<string>();
  return out
    .map(s => s.replace(/^[\s•·*\-–]+|[\s.]+$/g, "").replace(/\s+/g, " "))
    .filter(s => s && !/^(전성분|ingredients?|全成分|成分)\s*[:：]?$/i.test(s))
    .map(s => s.replace(/^(전성분|ingredients?|全成分|成分)\s*[:：]\s*/i, ""))
    .filter(s => { const k = normalizeName(s); if (!k || seen.has(k)) return false; seen.add(k); return true; });
};

export const readProductIngredients = (value: unknown): ProductIngredients => {
  const v = value as any;
  if (!v || typeof v !== "object") return { list: [] };
  const list = Array.isArray(v.list) ? v.list.filter((s: unknown) => typeof s === "string" && s.trim()).slice(0, 300) : [];
  const custom: Record<string, IngredientOverride> = {};
  if (v.custom && typeof v.custom === "object") {
    for (const [k, o] of Object.entries(v.custom as Record<string, any>)) {
      if (!o || typeof o !== "object") continue;
      const grade = typeof o.grade === "number" && o.grade >= 1 && o.grade <= 10 ? Math.round(o.grade) : o.grade === null ? null : undefined;
      custom[k] = {
        ...(typeof o.en === "string" && o.en.trim() ? { en: o.en.trim().slice(0, 120) } : {}),
        ...(grade !== undefined ? { grade } : {}),
        ...(Array.isArray(o.purposes) ? { purposes: o.purposes.filter((p: unknown) => typeof p === "string").slice(0, 6) } : {}),
      };
    }
  }
  return { list, custom };
};

export type IngredientAnalysis = {
  items: Ingredient[];
  bands: Record<GradeBand, Ingredient[]>;
  caution20: Ingredient[];
  allergens: Ingredient[];
  functional: { flag: (typeof FUNCTIONAL)[number]; items: Ingredient[] }[];
  purposes: { code: string; items: Ingredient[] }[];
};

export const analyzeIngredients = (data: ProductIngredients): IngredientAnalysis => {
  const items = data.list.map(raw => lookupIngredient(raw, data.custom?.[raw]));
  const bands: Record<GradeBand, Ingredient[]> = { low: [], mid: [], high: [], unknown: [] };
  items.forEach(i => bands[bandOf(i.grade)].push(i));
  return {
    items,
    bands,
    caution20: items.filter(i => i.flags.includes("c20")),
    allergens: items.filter(i => i.flags.includes("alg")),
    functional: FUNCTIONAL.map(flag => ({ flag, items: items.filter(i => i.flags.includes(flag)) })).filter(f => f.items.length > 0),
    purposes: CHART_PURPOSES
      .map(code => ({ code, items: items.filter(i => i.purposes.includes(code)) }))
      .sort((a, b) => b.items.length - a.items.length),
  };
};
