import { analyzeIngredients, readProductIngredients, type Ingredient } from "@/lib/ingredients/analyze";
import type { SkinTypeId } from "@/lib/consultationData";

// Skin Match: how strongly a product's ingredient list covers nine skin needs, and how well that
// suits the visitor's skin profile. Built only from the ingredient list and the purposes in the
// built-in dictionary (src/lib/ingredients), so it is a reading of the formula, not a test result.

export const SKIN_CATEGORIES = ["hydration", "soothing", "barrier", "acne", "oil", "antiox", "bright", "antiaging", "exfol", "uv"] as const;
export type SkinCategory = (typeof SKIN_CATEGORIES)[number];

// Dictionary purposes, MFDS functional flags and well-known ingredient names that count towards each need.
const SOURCES: Record<SkinCategory, { purposes: string[]; flag?: string; names?: RegExp }> = {
  hydration: { purposes: ["moist"] },
  soothing: { purposes: ["soothe"] },
  barrier: { purposes: ["occl", "prot"] },
  antiox: { purposes: ["antiox"] },
  bright: { purposes: ["bright"], flag: "fn-bright" },
  antiaging: { purposes: ["wrinkle"], flag: "fn-wrinkle" },
  acne: { purposes: [], flag: "fn-acne", names: /salicylic|azelaic|sulfur|tea tree|willow bark|benzoyl peroxide|zinc pca/i },
  oil: { purposes: ["abs"], names: /zinc pca|niacinamide|kaolin|bentonite|charcoal/i },
  exfol: { purposes: ["exfol"] },
  uv: { purposes: ["uv"], flag: "fn-uv" },
};

/** The main skin types a profile can pick; sensitivity is a separate yes/no. */
export const PROFILE_TYPES: SkinTypeId[] = ["dry", "extremely_dry", "normal", "oily", "combination", "dehydrated_oily", "acne_prone"];

export type SkinProfile = { type: SkinTypeId | null; sensitive: boolean };
export const EMPTY_PROFILE: SkinProfile = { type: null, sensitive: false };

// What each skin type needs most (shown with a star, "For you").
const FOCUS: Record<string, SkinCategory[]> = {
  extremely_dry: ["hydration", "barrier"],
  dry: ["hydration", "barrier"],
  normal: ["hydration", "antiox"],
  oily: ["oil", "acne"],
  combination: ["hydration", "oil"],
  dehydrated_oily: ["hydration", "oil"],
  acne_prone: ["acne", "soothing", "oil"],
  sensitive: ["soothing", "barrier"],
};

export const focusOf = (p: SkinProfile): SkinCategory[] => {
  const out = new Set<SkinCategory>();
  if (p.type) FOCUS[p.type]?.forEach(c => out.add(c));
  if (p.sensitive) FOCUS.sensitive.forEach(c => out.add(c));
  return [...out];
};

export type Level = 0 | 1 | 2 | 3 | 4;
export type CategoryScore = { id: SkinCategory; level: Level; items: Ingredient[] };
export type Verdict = "great" | "good" | "care" | "notIdeal";

export type SkinMatchResult = {
  categories: CategoryScore[];     // in SKIN_CATEGORIES order
  fragrance: Ingredient[];          // fragrance and labelled fragrance allergens
  dryingAlcohol: Ingredient[];
  count: number;
};

// Ingredients are listed from the highest amount down, so earlier ones count more.
const weightAt = (i: number) => (i < 5 ? 3 : i < 15 ? 2 : 1);
const levelOf = (score: number): Level => (score <= 0 ? 0 : score <= 2 ? 1 : score <= 5 ? 2 : score <= 9 ? 3 : 4);

export const scoreProduct = (value: unknown): SkinMatchResult | null => {
  const data = readProductIngredients(value);
  if (!data.list.length) return null;
  const { items } = analyzeIngredients(data);
  const categories = SKIN_CATEGORIES.map(id => {
    const src = SOURCES[id];
    let score = 0;
    const hits: Ingredient[] = [];
    items.forEach((ing, i) => {
      const byPurpose = ing.purposes.some(p => src.purposes.includes(p));
      const byFlag = !!src.flag && ing.flags.includes(src.flag as any);
      const byName = !!src.names && (src.names.test(ing.en) || src.names.test(ing.raw));
      if (!byPurpose && !byFlag && !byName) return;
      score += weightAt(i) + (byFlag ? 2 : 0);
      hits.push(ing);
    });
    return { id, level: levelOf(score), items: hits };
  });
  return {
    categories,
    fragrance: items.filter(i => i.purposes.includes("frag") || i.flags.includes("alg")),
    dryingAlcohol: items.filter(i => /^alcohol denat|^sd alcohol/i.test(i.en)),
    count: items.length,
  };
};

const DRY_TYPES = new Set(["dry", "extremely_dry", "dehydrated_oily"]);

/** Ingredients that call for care with this profile (they lower the verdict as well as showing a note). */
export const cautionsFor = (r: SkinMatchResult, p: SkinProfile) => {
  const out: ("fragrance" | "alcohol" | "exfol")[] = [];
  if (p.sensitive && r.fragrance.length) out.push("fragrance");
  if ((p.sensitive || (p.type && DRY_TYPES.has(p.type))) && r.dryingAlcohol.length) out.push("alcohol");
  if (p.sensitive && (r.categories.find(c => c.id === "exfol")?.level || 0) >= 3) out.push("exfol");
  return out;
};

/**
 * How well the product suits the profile, or null without a profile. The average gauge (0–4) of the
 * profile's needs, minus one per caution for this profile, sets it: below 1 "Not ideal"; otherwise
 * "Use with care" when there is a caution, else 3+ "Great match" and 1+ "Good match".
 */
export const verdictFor = (r: SkinMatchResult, p: SkinProfile): Verdict | null => {
  const focus = focusOf(p);
  if (!focus.length) return null;
  const cautions = cautionsFor(r, p);
  const avg = focus.reduce((s, c) => s + (r.categories.find(x => x.id === c)?.level || 0), 0) / focus.length - cautions.length;
  if (avg < 1) return "notIdeal";
  if (cautions.length) return "care";
  return avg >= 3 ? "great" : "good";
};

/** Rows in display order: the profile's needs first, then the strongest. */
export const orderedCategories = (r: SkinMatchResult, p: SkinProfile) => {
  const focus = focusOf(p);
  return [...r.categories].sort((a, b) => {
    const fa = focus.includes(a.id) ? 1 : 0, fb = focus.includes(b.id) ? 1 : 0;
    return fb - fa || b.level - a.level || SKIN_CATEGORIES.indexOf(a.id) - SKIN_CATEGORIES.indexOf(b.id);
  });
};
