import type { Language } from "@/contexts/LanguageContext";
import { fromLocales, LOCALES } from "@/i18n/locales";

// Purpose codes used by the dictionary. ko is for the admin screen.
// Inline names cover ko and the first seven languages; the others come from src/i18n/locales.
type Names = Record<"en" | "es" | "de" | "fr" | "pt" | "ja" | "zh", string> & { ko: string };

export const PURPOSES: Record<string, Names> = {
  moist: { ko: "피부 보습", en: "Moisturizing", es: "Hidratante", de: "Feuchtigkeit", fr: "Hydratant", pt: "Hidratante", ja: "保湿", zh: "保湿" },
  occl: { ko: "수분 증발 차단", en: "Moisture barrier", es: "Barrera de humedad", de: "Feuchtigkeitsschutz", fr: "Anti-déshydratation", pt: "Barreira de hidratação", ja: "水分蒸発防止", zh: "锁水" },
  prot: { ko: "피부 보호", en: "Skin protecting", es: "Protección cutánea", de: "Hautschutz", fr: "Protection de la peau", pt: "Proteção da pele", ja: "肌保護", zh: "肌肤保护" },
  soothe: { ko: "수렴·진정", en: "Soothing", es: "Calmante", de: "Beruhigend", fr: "Apaisant", pt: "Calmante", ja: "収れん・鎮静", zh: "舒缓镇静" },
  antiox: { ko: "항산화", en: "Antioxidant", es: "Antioxidante", de: "Antioxidativ", fr: "Antioxydant", pt: "Antioxidante", ja: "抗酸化", zh: "抗氧化" },
  bright: { ko: "피부 미백", en: "Brightening", es: "Luminosidad", de: "Aufhellend", fr: "Éclat", pt: "Clareamento", ja: "美白", zh: "美白" },
  wrinkle: { ko: "주름 개선", en: "Anti-wrinkle", es: "Antiarrugas", de: "Anti-Falten", fr: "Anti-rides", pt: "Antirrugas", ja: "シワ改善", zh: "抗皱" },
  uv: { ko: "자외선 차단", en: "UV protection", es: "Protección UV", de: "UV-Schutz", fr: "Protection UV", pt: "Proteção UV", ja: "紫外線防止", zh: "防晒" },
  exfol: { ko: "각질 제거", en: "Exfoliating", es: "Exfoliante", de: "Peeling", fr: "Exfoliant", pt: "Esfoliante", ja: "角質ケア", zh: "去角质" },
  cond: { ko: "피부 컨디셔닝", en: "Skin conditioning", es: "Acondicionador cutáneo", de: "Hautpflegend", fr: "Conditionneur cutané", pt: "Condicionador da pele", ja: "肌コンディショニング", zh: "肌肤调理" },
  hair: { ko: "모발 컨디셔닝", en: "Hair conditioning", es: "Acondicionador capilar", de: "Haarpflegend", fr: "Conditionneur capillaire", pt: "Condicionador capilar", ja: "ヘアコンディショニング", zh: "头发调理" },
  clean: { ko: "세정", en: "Cleansing", es: "Limpiador", de: "Reinigend", fr: "Nettoyant", pt: "Limpeza", ja: "洗浄", zh: "清洁" },
  emul: { ko: "유화", en: "Emulsifying", es: "Emulsionante", de: "Emulgator", fr: "Émulsifiant", pt: "Emulsificante", ja: "乳化", zh: "乳化" },
  thick: { ko: "점도 조절", en: "Viscosity control", es: "Control de viscosidad", de: "Konsistenzgeber", fr: "Contrôle de la viscosité", pt: "Controle de viscosidade", ja: "粘度調整", zh: "调节黏度" },
  solv: { ko: "용제", en: "Solvent", es: "Disolvente", de: "Lösungsmittel", fr: "Solvant", pt: "Solvente", ja: "溶剤", zh: "溶剂" },
  pres: { ko: "보존", en: "Preservative", es: "Conservante", de: "Konservierung", fr: "Conservateur", pt: "Conservante", ja: "防腐", zh: "防腐" },
  frag: { ko: "향료", en: "Fragrance", es: "Fragancia", de: "Duftstoff", fr: "Parfum", pt: "Fragrância", ja: "香料", zh: "香料" },
  ph: { ko: "pH 조절", en: "pH adjuster", es: "Regulador de pH", de: "pH-Regulator", fr: "Régulateur de pH", pt: "Regulador de pH", ja: "pH調整", zh: "调节pH" },
  color: { ko: "착색", en: "Colorant", es: "Colorante", de: "Farbstoff", fr: "Colorant", pt: "Corante", ja: "着色", zh: "着色" },
  chel: { ko: "금속이온 봉쇄", en: "Chelating", es: "Quelante", de: "Komplexbildner", fr: "Chélatant", pt: "Quelante", ja: "キレート", zh: "螯合" },
  film: { ko: "피막 형성", en: "Film forming", es: "Formador de película", de: "Filmbildner", fr: "Filmogène", pt: "Formador de filme", ja: "皮膜形成", zh: "成膜" },
  abs: { ko: "흡착", en: "Absorbent", es: "Absorbente", de: "Absorbierend", fr: "Absorbant", pt: "Absorvente", ja: "吸着", zh: "吸附" },
};

// The purposes charted under "Ingredients by purpose" (what the formula does for the skin).
export const CHART_PURPOSES = ["moist", "occl", "prot", "soothe", "antiox", "bright", "wrinkle", "uv", "exfol"];

// MFDS functional ingredient groups, shown as rows when the product has any.
export const FUNCTIONAL = ["fn-uv", "fn-wrinkle", "fn-bright", "fn-acne", "fn-hairloss"] as const;

export type UiKey =
  | "section" | "composition" | "all" | "low" | "mid" | "high" | "unknown" | "free"
  | "allList" | "viewAll" | "caution20" | "allergen"
  | "fn-uv" | "fn-wrinkle" | "fn-bright" | "fn-acne" | "fn-hairloss"
  | "byPurpose" | "purposeHelp" | "purposeNote" | "gradeNote" | "nameNote" | "close"
  | "tabDetails" | "tabIngredients" | "tabReviews" | "gradeLabel";

const UI: Record<Language, Record<UiKey, string>> = {
  en: {
    section: "Ingredients", composition: "Ingredient composition", all: "All ingredients", low: "Low risk", mid: "Moderate risk", high: "High risk", unknown: "Not graded", free: "Free",
    allList: "All ingredients", viewAll: "View all", caution20: "20 ingredients of concern", allergen: "Allergy-related ingredients",
    "fn-uv": "Functional ingredients for UV protection", "fn-wrinkle": "Functional ingredients for wrinkle care", "fn-bright": "Functional ingredients for brightening", "fn-acne": "Functional ingredients for acne-prone skin", "fn-hairloss": "Functional ingredients for hair loss care",
    byPurpose: "Ingredients by purpose", purposeHelp: "{list} — it has ingredients that help with these",
    purposeNote: "Purpose information describes why each ingredient is in the formula. It is not a claim about what the finished product does, and containing an ingredient does not guarantee that effect.",
    gradeNote: "Grades are reference values based on the EWG Skin Deep scale (1–2 low, 3–6 moderate, 7–10 high) and do not mean the product itself is unsafe.",
    nameNote: "Ingredient names follow the international INCI naming.", close: "Close",
    tabDetails: "Details", tabIngredients: "Ingredients", tabReviews: "Reviews", gradeLabel: "Grade",
  },
  es: {
    section: "Ingredientes", composition: "Composición de ingredientes", all: "Todos", low: "Riesgo bajo", mid: "Riesgo moderado", high: "Riesgo alto", unknown: "Sin clasificar", free: "Ninguno",
    allList: "Todos los ingredientes", viewAll: "Ver todos", caution20: "20 ingredientes a vigilar", allergen: "Ingredientes alérgenos",
    "fn-uv": "Ingredientes funcionales de protección UV", "fn-wrinkle": "Ingredientes funcionales antiarrugas", "fn-bright": "Ingredientes funcionales iluminadores", "fn-acne": "Ingredientes funcionales para piel con acné", "fn-hairloss": "Ingredientes funcionales contra la caída del cabello",
    byPurpose: "Ingredientes por función", purposeHelp: "{list}: contiene ingredientes que ayudan con esto",
    purposeNote: "La función indica por qué se usa cada ingrediente en la fórmula. No es una afirmación sobre el efecto del producto final, y contener un ingrediente no garantiza ese efecto.",
    gradeNote: "Las clasificaciones son valores de referencia según la escala EWG Skin Deep (1–2 bajo, 3–6 moderado, 7–10 alto) y no significan que el producto sea inseguro.",
    nameNote: "Los nombres siguen la nomenclatura internacional INCI.", close: "Cerrar",
    tabDetails: "Detalles", tabIngredients: "Ingredientes", tabReviews: "Reseñas", gradeLabel: "Nivel",
  },
  de: {
    section: "Inhaltsstoffe", composition: "Zusammensetzung", all: "Alle", low: "Geringes Risiko", mid: "Mittleres Risiko", high: "Hohes Risiko", unknown: "Ohne Einstufung", free: "Frei",
    allList: "Alle Inhaltsstoffe", viewAll: "Alle anzeigen", caution20: "20 bedenkliche Inhaltsstoffe", allergen: "Allergene Inhaltsstoffe",
    "fn-uv": "Funktionelle Inhaltsstoffe für UV-Schutz", "fn-wrinkle": "Funktionelle Inhaltsstoffe gegen Falten", "fn-bright": "Funktionelle Inhaltsstoffe zur Aufhellung", "fn-acne": "Funktionelle Inhaltsstoffe bei Akne", "fn-hairloss": "Funktionelle Inhaltsstoffe gegen Haarausfall",
    byPurpose: "Inhaltsstoffe nach Funktion", purposeHelp: "{list} – enthält Inhaltsstoffe, die dabei helfen",
    purposeNote: "Die Funktion beschreibt, warum ein Inhaltsstoff in der Rezeptur ist. Sie ist keine Aussage über die Wirkung des fertigen Produkts, und ein enthaltener Stoff garantiert diese Wirkung nicht.",
    gradeNote: "Die Stufen sind Richtwerte nach der EWG-Skin-Deep-Skala (1–2 gering, 3–6 mittel, 7–10 hoch) und bedeuten nicht, dass das Produkt unsicher ist.",
    nameNote: "Die Namen folgen der internationalen INCI-Bezeichnung.", close: "Schließen",
    tabDetails: "Details", tabIngredients: "Inhaltsstoffe", tabReviews: "Bewertungen", gradeLabel: "Stufe",
  },
  fr: {
    section: "Ingrédients", composition: "Composition", all: "Tous", low: "Risque faible", mid: "Risque modéré", high: "Risque élevé", unknown: "Non classé", free: "Aucun",
    allList: "Tous les ingrédients", viewAll: "Tout voir", caution20: "20 ingrédients à surveiller", allergen: "Ingrédients allergènes",
    "fn-uv": "Ingrédients fonctionnels de protection UV", "fn-wrinkle": "Ingrédients fonctionnels anti-rides", "fn-bright": "Ingrédients fonctionnels éclaircissants", "fn-acne": "Ingrédients fonctionnels pour peau acnéique", "fn-hairloss": "Ingrédients fonctionnels contre la chute des cheveux",
    byPurpose: "Ingrédients par fonction", purposeHelp: "{list} : contient des ingrédients qui y contribuent",
    purposeNote: "La fonction indique pourquoi chaque ingrédient est utilisé dans la formule. Ce n'est pas une allégation sur l'effet du produit fini, et la présence d'un ingrédient ne garantit pas cet effet.",
    gradeNote: "Les niveaux sont des valeurs de référence selon l'échelle EWG Skin Deep (1–2 faible, 3–6 modéré, 7–10 élevé) et ne signifient pas que le produit est dangereux.",
    nameNote: "Les noms suivent la nomenclature internationale INCI.", close: "Fermer",
    tabDetails: "Détails", tabIngredients: "Ingrédients", tabReviews: "Avis", gradeLabel: "Niveau",
  },
  pt: {
    section: "Ingredientes", composition: "Composição", all: "Todos", low: "Risco baixo", mid: "Risco moderado", high: "Risco alto", unknown: "Sem classificação", free: "Nenhum",
    allList: "Todos os ingredientes", viewAll: "Ver todos", caution20: "20 ingredientes de atenção", allergen: "Ingredientes alergênicos",
    "fn-uv": "Ingredientes funcionais de proteção UV", "fn-wrinkle": "Ingredientes funcionais antirrugas", "fn-bright": "Ingredientes funcionais clareadores", "fn-acne": "Ingredientes funcionais para pele acneica", "fn-hairloss": "Ingredientes funcionais contra queda de cabelo",
    byPurpose: "Ingredientes por função", purposeHelp: "{list}: tem ingredientes que ajudam nisso",
    purposeNote: "A função indica por que cada ingrediente está na fórmula. Não é uma alegação sobre o efeito do produto final, e conter um ingrediente não garante esse efeito.",
    gradeNote: "As classificações são valores de referência pela escala EWG Skin Deep (1–2 baixo, 3–6 moderado, 7–10 alto) e não significam que o produto seja inseguro.",
    nameNote: "Os nomes seguem a nomenclatura internacional INCI.", close: "Fechar",
    tabDetails: "Detalhes", tabIngredients: "Ingredientes", tabReviews: "Avaliações", gradeLabel: "Nível",
  },
  ja: {
    section: "成分", composition: "成分構成", all: "全成分", low: "低リスク", mid: "中リスク", high: "高リスク", unknown: "等級未定", free: "Free",
    allList: "全成分", viewAll: "すべて見る", caution20: "20の注意成分", allergen: "アレルギー注意成分",
    "fn-uv": "紫外線カットに役立つ機能性成分", "fn-wrinkle": "シワ改善に役立つ機能性成分", "fn-bright": "美白に役立つ機能性成分", "fn-acne": "ニキビ肌に役立つ機能性成分", "fn-hairloss": "抜け毛ケアに役立つ機能性成分",
    byPurpose: "目的別成分", purposeHelp: "{list}などに役立つ成分が入っています",
    purposeNote: "目的別成分は各成分の配合目的に関する情報であり、完成品の効能・効果を示すものではありません。成分が含まれているだけで効果が保証されるわけではありません。",
    gradeNote: "等級はEWG Skin Deepの基準による参考値（1–2 低、3–6 中、7–10 高）で、製品自体が安全でないことを意味するものではありません。",
    nameNote: "成分名は国際的なINCI名で表示しています。", close: "閉じる",
    tabDetails: "商品情報", tabIngredients: "成分", tabReviews: "レビュー", gradeLabel: "等級",
  },
  zh: {
    section: "成分", composition: "成分构成", all: "全部成分", low: "低风险", mid: "中风险", high: "高风险", unknown: "暂无等级", free: "无",
    allList: "全部成分", viewAll: "查看全部", caution20: "20 种需注意成分", allergen: "致敏注意成分",
    "fn-uv": "有助于防晒的功效成分", "fn-wrinkle": "有助于抗皱的功效成分", "fn-bright": "有助于美白的功效成分", "fn-acne": "有助于痘痘肌的功效成分", "fn-hairloss": "有助于防脱发的功效成分",
    byPurpose: "按用途分类的成分", purposeHelp: "含有有助于{list}等的成分",
    purposeNote: "用途信息说明各成分在配方中的作用，并非成品功效的声明；含有某成分并不代表一定具有相应效果。",
    gradeNote: "等级为参考 EWG Skin Deep 标准的参考值（1–2 低、3–6 中、7–10 高），并不代表产品本身不安全。",
    nameNote: "成分名称采用国际 INCI 命名。", close: "关闭",
    tabDetails: "商品详情", tabIngredients: "成分", tabReviews: "评价", gradeLabel: "等级",
  },
  ...fromLocales("ingredients"),
};

export const ingredientUi = (language: Language) => {
  const dict = UI[language] || UI.en;
  return (key: UiKey) => dict[key] || UI.en[key];
};

export const purposeName = (code: string, language: Language | "ko") =>
  (LOCALES as Record<string, { purposes: Record<string, string> }>)[language]?.purposes[code] ||
  (PURPOSES[code] as any)?.[language] || PURPOSES[code]?.en || code;
