import { useCallback } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import CountryPicker from "@/components/CountryPicker";
import { CO } from "@/lib/checkoutI18n";
import { addressTexts } from "@/lib/addressI18n";
import { countriesFor } from "@/lib/countries";
import type { DeliveryAddress } from "@/lib/savedAddress";
import type { Language } from "@/i18n/languages";

type Rate = { country_code: string; fee: number | string };

type Props = {
  value: DeliveryAddress;
  onChange: (next: DeliveryAddress) => void;
  language: Language;
  /** Active shipping rates: the picker shows each country's fee, and "not available" for the rest. */
  rates?: Rate[];
  formatPrice?: (n: number) => string;
  /** Shown under the phone field (e.g. "saved to your profile" / save checkbox). */
  phoneNote?: React.ReactNode;
  idPrefix?: string;
};

const LABEL = "text-xs font-medium";

/**
 * The delivery address form shared by checkout and My Page. The country comes first, chosen like
 * a phone dial code; choosing it also starts the phone number with that country's dial code.
 */
const AddressFields = ({ value, onChange, language, rates, formatPrice, phoneNote, idPrefix = "addr" }: Props) => {
  const t = CO[language] || CO.en;
  const a = addressTexts(language);
  const set = (k: keyof DeliveryAddress) => (e: React.ChangeEvent<HTMLInputElement>) => onChange({ ...value, [k]: e.target.value });
  const noteFor = useCallback((code: string) => {
    if (!rates) return "";
    const r = rates.find(x => x.country_code === code);
    return r ? (formatPrice ? formatPrice(Number(r.fee)) : String(r.fee)) : null;
  }, [rates, formatPrice]);

  const pickCountry = (code: string, dial: string) => {
    // Start the phone with the new dial code when it is empty or still only an old dial code.
    const phone = value.phone.trim();
    const onlyDial = !phone || /^\+\d{1,4}$/.test(phone) || countriesFor(language).some(c => c.dial === phone);
    onChange({ ...value, country_code: code, phone: onlyDial ? `${dial} ` : value.phone });
  };

  const id = (k: string) => `${idPrefix}-${k}`;
  return (
    <div className="space-y-4">
      <div className="space-y-1.5">
        <Label htmlFor={id("country")} className={LABEL}>{t.country} *</Label>
        <CountryPicker
          id={id("country")}
          value={value.country_code}
          onChange={pickCountry}
          language={language}
          noteFor={rates ? noteFor : undefined}
          notShipped={a.notShipped}
          placeholder={t.country_ph}
          searchPlaceholder={a.search}
          emptyText={a.noResults}
        />
        {!value.country_code && <p className="text-xs text-muted-foreground">{a.countryFirst}</p>}
      </div>
      <div className="space-y-1.5">
        <Label htmlFor={id("name")} className={LABEL}>{t.recipient} *</Label>
        <Input id={id("name")} required autoComplete="name" className="h-12 rounded-none text-base md:text-sm" value={value.full_name} onChange={set("full_name")} />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor={id("phone")} className={LABEL}>{t.phone} *</Label>
        <Input id={id("phone")} required type="tel" inputMode="tel" autoComplete="tel" className="h-12 rounded-none text-base md:text-sm" value={value.phone} onChange={set("phone")} placeholder="+82 10 1234 5678" />
        {phoneNote}
      </div>
      <div className="space-y-1.5">
        <Label htmlFor={id("line1")} className={LABEL}>{t.address} *</Label>
        <Input id={id("line1")} required autoComplete="address-line1" className="h-12 rounded-none text-base md:text-sm" value={value.address_line1} onChange={set("address_line1")} placeholder={t.address_ph} />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor={id("line2")} className={LABEL}>{t.detail}</Label>
        <Input id={id("line2")} autoComplete="address-line2" className="h-12 rounded-none text-base md:text-sm" value={value.address_line2} onChange={set("address_line2")} placeholder={t.detail_ph} />
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <div className="col-span-2 min-w-0 space-y-1.5 sm:col-span-1">
          <Label htmlFor={id("city")} className={LABEL}>{t.city} *</Label>
          <Input id={id("city")} required autoComplete="address-level2" className="h-12 rounded-none text-base md:text-sm" value={value.city} onChange={set("city")} />
        </div>
        <div className="min-w-0 space-y-1.5">
          <Label htmlFor={id("state")} className={`${LABEL} block [overflow-wrap:anywhere]`}>{t.state}</Label>
          <Input id={id("state")} autoComplete="address-level1" className="h-12 rounded-none text-base md:text-sm" value={value.state} onChange={set("state")} />
        </div>
        <div className="min-w-0 space-y-1.5">
          <Label htmlFor={id("postal")} className={`${LABEL} block [overflow-wrap:anywhere]`}>{t.postal} *</Label>
          <Input id={id("postal")} required autoComplete="postal-code" className="h-12 rounded-none text-base md:text-sm" value={value.postal_code} onChange={set("postal_code")} />
        </div>
      </div>
    </div>
  );
};

/** One-paragraph view of a saved address. */
export const AddressSummary = ({ value, language }: { value: DeliveryAddress; language: Language }) => {
  const country = countriesFor(language).find(c => c.code === value.country_code)?.name || value.country_code;
  return (
    <div className="space-y-0.5 text-sm leading-relaxed [overflow-wrap:anywhere]">
      <p className="font-medium">{value.full_name} <span className="font-normal text-muted-foreground">· {value.phone}</span></p>
      <p>{[value.address_line1, value.address_line2].filter(Boolean).join(", ")}</p>
      <p>{[value.city, value.state, value.postal_code].filter(Boolean).join(", ")}</p>
      <p className="text-muted-foreground">{country}</p>
    </div>
  );
};

export default AddressFields;
