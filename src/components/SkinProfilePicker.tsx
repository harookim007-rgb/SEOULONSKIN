import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { consultTexts } from "@/lib/consultationData";
import { PROFILE_TYPES, type SkinProfile } from "@/lib/skinMatch";
import { skinMatchTexts } from "@/lib/skinMatchI18n";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Drawer, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle } from "@/components/ui/drawer";
import { toast } from "sonner";

/** Skin type cards (two columns on phones) and the separate "sensitive" switch. */
export const SkinProfilePicker = ({ value, onChange }: { value: SkinProfile; onChange: (p: SkinProfile) => void }) => {
  const { language } = useLanguage();
  const tx = skinMatchTexts(language);
  const names = consultTexts(language).skin;
  return (
    <div className="space-y-5 [word-break:keep-all]">
      <fieldset>
        <legend className="mb-2 text-sm font-semibold">{tx.skinType}</legend>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
          {PROFILE_TYPES.map(id => {
            const on = value.type === id;
            return (
              <button
                key={id}
                type="button"
                aria-pressed={on}
                onClick={() => onChange({ ...value, type: on ? null : id })}
                className={`relative flex min-h-[64px] flex-col items-start justify-center rounded-lg border px-3 py-2.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${on ? "border-foreground bg-foreground/[0.04]" : "border-border hover:border-foreground/40"}`}
              >
                <span className="pr-5 text-sm font-medium leading-snug">{names[id][0]}</span>
                <span className="mt-0.5 text-xs leading-snug text-muted-foreground">{names[id][1]}</span>
                {on && <Check className="absolute right-2 top-2 h-4 w-4" aria-hidden="true" />}
              </button>
            );
          })}
        </div>
      </fieldset>
      <label className="flex min-h-11 cursor-pointer items-center justify-between gap-4 rounded-lg border border-border px-3 py-2.5">
        <span>
          <span className="block text-sm font-medium">{tx.sensitive}</span>
          <span className="block text-xs text-muted-foreground">{tx.sensitiveSub}</span>
        </span>
        <Switch checked={value.sensitive} onCheckedChange={v => onChange({ ...value, sensitive: v })} />
      </label>
    </div>
  );
};

const isNarrow = () => typeof window !== "undefined" && window.innerWidth < 768;

/** Edits the skin profile: a bottom sheet on phones, a small dialog on larger screens. */
export const SkinProfileEditor = ({ open, onOpenChange, value, onSave }: {
  open: boolean; onOpenChange: (o: boolean) => void; value: SkinProfile; onSave: (p: SkinProfile) => Promise<void> | void;
}) => {
  const { language } = useLanguage();
  const tx = skinMatchTexts(language);
  const [draft, setDraft] = useState(value);
  const [narrow, setNarrow] = useState(isNarrow);
  useEffect(() => { if (open) { setDraft(value); setNarrow(isNarrow()); } }, [open, value]);

  const save = async () => {
    await onSave(draft);
    toast.success(tx.saved);
    onOpenChange(false);
  };
  const body = <SkinProfilePicker value={draft} onChange={setDraft} />;
  const saveBtn = (
    <Button type="button" onClick={save} className="h-12 w-full rounded-none text-sm tracking-[0.08em] uppercase">{tx.save}</Button>
  );

  if (narrow) {
    return (
      <Drawer open={open} onOpenChange={onOpenChange} shouldScaleBackground={false}>
        <DrawerContent
          className="max-h-[92dvh] font-sans"
          onOpenAutoFocus={e => {
            // Move focus into the sheet: the chosen skin type, or the first one.
            e.preventDefault();
            const root = e.currentTarget as HTMLElement;
            setTimeout(() => (root.querySelector<HTMLElement>('button[aria-pressed="true"]') || root.querySelector<HTMLElement>("button[aria-pressed]"))?.focus(), 50);
          }}
        >
          <DrawerHeader className="text-left">
            <DrawerTitle>{tx.sheetTitle}</DrawerTitle>
            <DrawerDescription>{tx.sheetSub}</DrawerDescription>
          </DrawerHeader>
          <div className="overflow-y-auto px-4 pb-4">{body}</div>
          <div className="border-t border-border bg-background px-4 pt-3" style={{ paddingBottom: "calc(env(safe-area-inset-bottom) + 12px)" }}>
            {saveBtn}
          </div>
        </DrawerContent>
      </Drawer>
    );
  }
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl max-h-[90dvh] overflow-y-auto font-sans">
        <DialogHeader>
          <DialogTitle>{tx.sheetTitle}</DialogTitle>
          <DialogDescription>{tx.sheetSub}</DialogDescription>
        </DialogHeader>
        {body}
        {saveBtn}
      </DialogContent>
    </Dialog>
  );
};
