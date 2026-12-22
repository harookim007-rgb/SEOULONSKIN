import { useEffect, useState } from "react";
import { Pencil } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import AddressFields, { AddressSummary } from "@/components/AddressFields";
import { addressTexts } from "@/lib/addressI18n";
import { CO } from "@/lib/checkoutI18n";
import { memberTexts, isValidPhone } from "@/lib/memberI18n";
import { emptyDeliveryAddress, isCompleteAddress, loadSavedAddress, saveDefaultAddress, type DeliveryAddress } from "@/lib/savedAddress";
import type { Language } from "@/i18n/languages";

/** My Page: the member's saved delivery address, which every order uses until it is changed. */
const SavedAddressCard = ({ userId, fallbackPhone }: { userId: string; fallbackPhone?: string }) => {
  const { language, formatPrice } = useLanguage();
  const lang = language as Language;
  const a = addressTexts(lang);
  const t = CO[lang] || CO.en;
  const M = memberTexts(language);
  const [saved, setSaved] = useState<(DeliveryAddress & { id: string }) | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [draft, setDraft] = useState<DeliveryAddress | null>(null);
  const [rates, setRates] = useState<{ country_code: string; fee: number }[]>([]);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    loadSavedAddress(userId).then(s => { setSaved(s); setLoaded(true); });
    supabase.from("shipping_rates").select("country_code, fee").eq("is_active", true)
      .then(({ data }) => setRates((data as any) || []));
  }, [userId]);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft) return;
    if (!isCompleteAddress(draft)) { toast.error(`${!draft.country_code ? t.country : t.address} ${t.err_required}`); return; }
    if (!isValidPhone(draft.phone)) { toast.error(M.phoneInvalid); return; }
    setBusy(true);
    const { error } = await saveDefaultAddress(userId, draft, saved?.id);
    setBusy(false);
    if (error) { toast.error(error.message); return; }
    setSaved(await loadSavedAddress(userId));
    setDraft(null);
    toast.success(a.addrSaved);
  };

  return (
    <div className="pb-4 border-b border-border">
      <div className="mb-2 flex items-center justify-between gap-3">
        <p className="text-xs font-sans tracking-wider uppercase text-muted-foreground">{a.myAddress}</p>
        {!draft && loaded && (
          <Button size="sm" variant="outline" className="min-h-[40px] rounded-none gap-1.5"
            onClick={() => setDraft(saved ? { ...saved } : { ...emptyDeliveryAddress, phone: fallbackPhone || "" })}>
            <Pencil className="h-3.5 w-3.5" /> {saved ? M.edit : a.add}
          </Button>
        )}
      </div>
      {draft ? (
        <form className="space-y-4" onSubmit={save}>
          <AddressFields value={draft} onChange={setDraft} language={lang} rates={rates} formatPrice={formatPrice} idPrefix="mp" />
          <div className="flex gap-2">
            <Button type="submit" className="min-h-[44px] rounded-none px-6" disabled={busy}>{M.save}</Button>
            <Button type="button" variant="ghost" className="min-h-[44px] rounded-none" onClick={() => setDraft(null)}>{M.cancel}</Button>
          </div>
        </form>
      ) : !loaded ? (
        <div className="h-16 animate-pulse bg-muted/50" />
      ) : saved ? (
        <AddressSummary value={saved} language={lang} />
      ) : (
        <p className="text-sm text-muted-foreground">{a.noAddress}</p>
      )}
    </div>
  );
};

export default SavedAddressCard;
