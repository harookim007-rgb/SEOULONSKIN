import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { LANGUAGES, type Language } from "@/i18n/languages";
import LanguageFlag from "@/components/LanguageFlag";

// 상품 편집 > 번역: the product's name, brand and description per storefront language,
// saved in products.translations. An empty language shows the English text on the store
// (or the text as typed when there is no English either), so nothing is ever invented.
export type ProductTranslation = { name?: string; brand?: string; description?: string };
export type ProductTranslations = Record<string, ProductTranslation>;

const FIELDS: { key: keyof ProductTranslation; label: string; multiline?: boolean }[] = [
  { key: "name", label: "상품명" },
  { key: "brand", label: "브랜드" },
  { key: "description", label: "설명 (요약)", multiline: true },
];

const filled = (t?: ProductTranslation) => !!(t?.name?.trim() || t?.description?.trim());

const ProductTranslationsEditor = ({
  value, onChange, original,
}: {
  value: ProductTranslations;
  onChange: (next: ProductTranslations) => void;
  original: { name: string; brand: string };
}) => {
  const [lang, setLang] = useState<Language>("en");
  const current = value[lang] || {};
  const english = value.en || {};

  const set = (key: keyof ProductTranslation, text: string) => {
    const nextLang: ProductTranslation = { ...current, [key]: text };
    if (!text.trim()) delete nextLang[key];
    const next = { ...value };
    if (Object.keys(nextLang).length) next[lang] = nextLang;
    else delete next[lang];
    onChange(next);
  };

  return (
    <div className="space-y-5">
      <div>
        <Label className="text-base">언어별 상품 정보</Label>
        <p className="mt-1 text-sm text-muted-foreground">
          고객이 선택한 언어로 상품명과 설명을 보여 줍니다. 비워 둔 언어는 영어(English)로, 영어도 없으면 입력한 원문 그대로 보입니다.
          성분과 효능은 실제 제품 정보 그대로 옮겨 주세요.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {LANGUAGES.map(l => (
          <button
            key={l.code}
            type="button"
            onClick={() => setLang(l.code)}
            className={`inline-flex min-h-[40px] items-center gap-2 rounded-full border px-3 py-1.5 text-sm transition-colors ${
              lang === l.code ? "border-primary bg-primary text-primary-foreground" : "border-border hover:bg-muted"
            }`}
          >
            <LanguageFlag lang={l.code} className="h-3 w-[18px]" />
            {l.native}
            <span className={`h-1.5 w-1.5 rounded-full ${filled(value[l.code]) ? "bg-emerald-500" : "bg-muted-foreground/30"}`} aria-label={filled(value[l.code]) ? "번역 있음" : "번역 없음"} />
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {FIELDS.map(f => {
          const placeholder = lang === "en"
            ? (f.key === "name" ? original.name : f.key === "brand" ? original.brand : "")
            : english[f.key] || (f.key === "name" ? original.name : f.key === "brand" ? original.brand : "");
          return (
            <div key={f.key} className="space-y-1.5">
              <Label>{f.label}</Label>
              {f.multiline ? (
                <Textarea rows={5} value={current[f.key] || ""} placeholder={placeholder} onChange={e => set(f.key, e.target.value)} />
              ) : (
                <Input value={current[f.key] || ""} placeholder={placeholder} onChange={e => set(f.key, e.target.value)} />
              )}
            </div>
          );
        })}
        <p className="text-xs text-muted-foreground">회색 글씨는 비워 두었을 때 고객에게 보이는 문구입니다.</p>
      </div>
    </div>
  );
};

export default ProductTranslationsEditor;
