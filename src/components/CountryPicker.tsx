import { useMemo, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { countriesFor, countryEnglishName } from "@/lib/countries";
import type { Language } from "@/i18n/languages";

/** Emoji flag from an ISO code (shows the two letters where the system has no flag font). */
export const flagOf = (code: string) =>
  code.length === 2 ? String.fromCodePoint(...[...code.toUpperCase()].map(ch => 0x1f1a5 + ch.charCodeAt(0))) : "";

type Props = {
  value: string;
  onChange: (code: string, dial: string) => void;
  language: Language;
  /** Right-hand note per country, e.g. the shipping fee; null = not shipped there. */
  noteFor?: (code: string) => string | null;
  notShipped?: string;
  placeholder: string;
  searchPlaceholder: string;
  emptyText: string;
  id?: string;
  invalid?: boolean;
};

/**
 * Country picker like a phone dial-code picker: every country with its flag and dial code,
 * searchable by its name in the visitor's language, in English, by code or by dial code.
 * Countries we ship to come first.
 */
const CountryPicker = ({ value, onChange, language, noteFor, notShipped, placeholder, searchPlaceholder, emptyText, id, invalid }: Props) => {
  const [open, setOpen] = useState(false);
  const all = useMemo(() => countriesFor(language), [language]);
  const ordered = useMemo(() => {
    if (!noteFor) return { ships: all, rest: [] as typeof all };
    return { ships: all.filter(c => noteFor(c.code) !== null), rest: all.filter(c => noteFor(c.code) === null) };
  }, [all, noteFor]);
  const current = all.find(c => c.code === value);

  const item = (c: (typeof all)[number]) => {
    const note = noteFor ? (noteFor(c.code) ?? notShipped ?? "") : "";
    return (
      <CommandItem
        key={c.code}
        value={`${c.name} ${countryEnglishName(c.code)} ${c.code} ${c.dial}`}
        onSelect={() => { onChange(c.code, c.dial); setOpen(false); }}
        className="min-h-11 gap-3 px-3"
      >
        <span className="text-lg leading-none" aria-hidden>{flagOf(c.code)}</span>
        <span className="min-w-0 flex-1 [overflow-wrap:anywhere]">{c.name}</span>
        <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
          {note && `${note} · `}{c.dial}
        </span>
        {c.code === value && <Check className="h-4 w-4 shrink-0" />}
      </CommandItem>
    );
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          id={id}
          type="button"
          role="combobox"
          aria-expanded={open}
          aria-invalid={invalid || undefined}
          className={`flex min-h-12 w-full items-center gap-3 border bg-background px-3 py-2 text-left text-base md:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${invalid ? "border-destructive" : "border-input"}`}
        >
          {current ? (
            <>
              <span className="text-lg leading-none" aria-hidden>{flagOf(current.code)}</span>
              <span className="min-w-0 flex-1 [overflow-wrap:anywhere]">{current.name}</span>
              <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{current.dial}</span>
            </>
          ) : (
            <span className="flex-1 text-muted-foreground">{placeholder}</span>
          )}
          <ChevronDown className="h-4 w-4 shrink-0 opacity-60" />
        </button>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-[var(--radix-popover-trigger-width)] min-w-[min(18rem,calc(100vw-2rem))] max-w-[calc(100vw-2rem)] p-0">
        {/* Plain "contains" search (each word), so "germ" finds Germany only, not every fuzzy match. */}
        <Command filter={(value, search) => search.toLowerCase().split(/\s+/).every(w => value.toLowerCase().includes(w)) ? 1 : 0}>
          <CommandInput placeholder={searchPlaceholder} className="text-base md:text-sm" />
          <CommandList className="max-h-[min(320px,50dvh)]">
            <CommandEmpty>{emptyText}</CommandEmpty>
            <CommandGroup>{ordered.ships.map(item)}</CommandGroup>
            {ordered.rest.length > 0 && <CommandGroup className="border-t border-border">{ordered.rest.map(item)}</CommandGroup>}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
};

export default CountryPicker;
