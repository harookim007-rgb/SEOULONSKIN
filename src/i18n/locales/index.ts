import type { LocaleBundle } from "../types";
import it from "./it";
import sv from "./sv";
import no from "./no";
import da from "./da";
import ru from "./ru";

// Languages whose texts live in one file per language. The older languages (en, es, de, fr,
// pt, ja, zh) are still written inline in each text map; every map adds these through
// fromLocales(), so the two sets never drift apart.
export const LOCALES = { it, sv, no, da, ru } as const;
export type FileLanguage = keyof typeof LOCALES;

/** One section of every file-based locale, keyed by language, to spread into a text map. */
export const fromLocales = <K extends keyof LocaleBundle>(section: K) =>
  Object.fromEntries(Object.entries(LOCALES).map(([code, b]) => [code, b[section]])) as Record<FileLanguage, LocaleBundle[K]>;
