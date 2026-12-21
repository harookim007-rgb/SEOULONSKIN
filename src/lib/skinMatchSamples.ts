// Sample ingredient lists for checking Skin Match on a Vercel preview, where no real product has
// an ingredient list yet. Used only with ?sample=1 or ?sample=2 on a host that is not the live
// store, so customers never see them. They are made-up formulas, not any real product's list.
const LIVE_HOSTS = new Set(["seoulonskin.shop", "www.seoulonskin.shop"]);

const SAMPLES: Record<string, string[]> = {
  // Moisturising and soothing, no fragrance: should suit dry and sensitive skin.
  "1": ["Water", "Glycerin", "Butylene Glycol", "Centella Asiatica Extract", "Panthenol", "Sodium Hyaluronate", "Squalane",
    "Ceramide NP", "Madecassoside", "Allantoin", "Betaine", "Trehalose", "Cholesterol", "Caprylic/Capric Triglyceride",
    "1,2-Hexanediol", "Tocopherol"],
  // Exfoliating acids, drying alcohol and fragrance: a "use with care" for sensitive or dry skin.
  "2": ["Water", "Alcohol Denat.", "Glycolic Acid", "Salicylic Acid", "Lactic Acid", "Gluconolactone", "Niacinamide",
    "Hamamelis Virginiana (Witch Hazel) Water", "Zinc PCA", "Kaolin", "Butylene Glycol", "Fragrance", "Limonene", "Linalool"],
};

/** The sample list asked for in the URL, or null (always null on the live store). */
export const previewSample = (): string[] | null => {
  if (typeof window === "undefined" || LIVE_HOSTS.has(window.location.hostname)) return null;
  const key = new URLSearchParams(window.location.search).get("sample");
  return (key && SAMPLES[key]) || null;
};
