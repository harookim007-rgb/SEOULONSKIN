import { Check } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { useLanguage } from "@/contexts/LanguageContext";
import { LANGUAGES, type Language } from "@/i18n/languages";
import { LOCALES } from "@/i18n/locales";
import LanguageFlag from "@/components/LanguageFlag";

// Centered, scrolling list of every storefront language (opened from the globe icon in the
// header and from the mobile menu). Picking one switches the whole site at once.
const PICKER: Record<string, { title: string; current: string; close: string }> = {
  en: { title: "Choose your language", current: "Current", close: "Close" },
  es: { title: "Elige tu idioma", current: "Actual", close: "Cerrar" },
  de: { title: "Sprache wählen", current: "Aktuell", close: "Schließen" },
  fr: { title: "Choisissez votre langue", current: "Actuelle", close: "Fermer" },
  pt: { title: "Escolha seu idioma", current: "Atual", close: "Fechar" },
  ja: { title: "言語を選択", current: "選択中", close: "閉じる" },
  zh: { title: "选择语言", current: "当前", close: "关闭" },
  ...Object.fromEntries(Object.entries(LOCALES).map(([k, v]) => [k, v.picker])),
};

const LanguagePicker = ({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) => {
  const { language, setLanguage } = useLanguage();
  const text = PICKER[language] || PICKER.en;

  const pick = (code: Language) => {
    setLanguage(code);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="z-[80] w-[calc(100vw-2rem)] max-w-sm gap-0 overflow-hidden rounded-2xl p-0 sm:rounded-2xl">
        <div className="border-b border-border px-5 pb-3 pt-5">
          <DialogTitle className="text-base font-semibold">{text.title}</DialogTitle>
          <DialogDescription className="sr-only">{text.title}</DialogDescription>
        </div>
        <ul className="max-h-[min(60vh,480px)] overflow-y-auto overscroll-contain py-2" role="listbox" aria-label={text.title}>
          {LANGUAGES.map(l => {
            const active = l.code === language;
            return (
              <li key={l.code}>
                <button
                  type="button"
                  role="option"
                  aria-selected={active}
                  lang={l.code}
                  onClick={() => pick(l.code)}
                  className={`flex min-h-[52px] w-full items-center gap-3 px-5 py-2.5 text-left transition-colors hover:bg-muted/60 focus-visible:bg-muted/60 focus-visible:outline-none ${active ? "bg-primary/5" : ""}`}
                >
                  <LanguageFlag lang={l.code} className="h-[18px] w-[27px]" />
                  <span className="min-w-0 flex-1">
                    <span className={`block text-[15px] leading-tight ${active ? "font-semibold text-primary" : "text-foreground"}`}>{l.native}</span>
                    <span className="block text-xs text-muted-foreground">{l.english}</span>
                  </span>
                  {active && (
                    <span className="flex items-center gap-1 text-xs font-medium text-primary">
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span className="sr-only">{text.current}</span>
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </DialogContent>
    </Dialog>
  );
};

export default LanguagePicker;
