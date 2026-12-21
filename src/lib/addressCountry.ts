// Works out the delivery country from what the customer typed, so checkout can pick the
// shipping rate itself. Order of trust: a country named in the address, the address's own
// script or postcode shape, an address lookup (Photon / OpenStreetMap), then the phone's
// dial code and the member's saved country.

const CODES =
  "AD AE AF AG AL AM AO AR AT AU AZ BA BB BD BE BF BG BH BI BJ BN BO BR BS BT BW BY BZ CA CD CF CG CH CI CL CM CN CO CR CU CV CY CZ DE DJ DK DM DO DZ EC EE EG ER ES ET FI FJ FM FR GA GB GD GE GH GM GN GQ GR GT GW GY HK HN HR HT HU ID IE IL IN IQ IR IS IT JM JO JP KE KG KH KI KM KN KP KR KW KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MG MH MK ML MM MN MO MR MT MU MV MW MX MY MZ NA NE NG NI NL NO NP NR NZ OM PA PE PG PH PK PL PR PT PW PY QA RO RS RU RW SA SB SC SD SE SG SI SK SL SM SN SO SR SS ST SV SY SZ TD TG TH TJ TL TM TN TO TR TT TV TW TZ UA UG US UY UZ VA VC VE VN VU WS XK YE ZA ZM ZW"
    .split(" ");

const LOCALES = ["en", "ko", "es", "de", "fr", "pt", "it", "ja", "zh", "sv", "nb", "da", "ru", "nl", "pl", "tr", "vi", "id"];

// Extra spellings people write that Intl does not give.
const ALIASES: Record<string, string[]> = {
  US: ["usa", "u.s.a", "u.s", "united states of america", "america", "미국"],
  GB: ["uk", "u.k", "england", "scotland", "wales", "great britain", "britain", "영국"],
  KR: ["korea", "republic of korea", "rep. of korea", "south korea", "대한민국", "한국", "韓国", "韩国"],
  CN: ["prc", "中国", "中华人民共和国"],
  JP: ["nippon", "nihon", "日本"],
  DE: ["deutschland", "독일"],
  ES: ["españa", "espana", "스페인"],
  NL: ["holland", "nederland"],
  AE: ["uae", "u.a.e"],
  RU: ["россия"],
  TW: ["台灣", "台湾"],
  HK: ["香港"],
};

let nameIndex: { name: string; code: string }[] | null = null;
const names = () => {
  if (nameIndex) return nameIndex;
  const seen = new Map<string, string>();
  for (const loc of LOCALES) {
    let dn: Intl.DisplayNames;
    try { dn = new Intl.DisplayNames([loc], { type: "region" }); } catch { continue; }
    for (const code of CODES) {
      const n = dn.of(code);
      if (n && n !== code && n.length > 2) seen.set(n.toLowerCase(), code);
    }
  }
  for (const [code, list] of Object.entries(ALIASES)) for (const n of list) seen.set(n.toLowerCase(), code);
  // Also a US state, so it says nothing about the country.
  seen.delete("georgia");
  // Longest names first, so "South Korea" wins over "Korea" and "Niger" does not match "Nigeria".
  nameIndex = [...seen].map(([name, code]) => ({ name, code })).sort((a, b) => b.name.length - a.name.length);
  return nameIndex;
};

/** A country written at the end of an address field ("Unter den Linden 1, Berlin, Germany", "東京都 日本"). */
export const countryNamedIn = (text: string): string | null => {
  const t = text.toLowerCase().replace(/\s+/g, " ").replace(/[\s.,;/]+$/, "").trim();
  if (!t) return null;
  for (const { name, code } of names()) {
    if (!t.endsWith(name)) continue;
    const before = t.slice(0, t.length - name.length);
    // Latin names must stand as their own word; CJK / Hangul names may follow other characters.
    const cjk = /[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]/.test(name);
    if (/(^|\s)new $/.test(before)) continue; // New Mexico, New Jersey …
    if (!before || cjk || /[\s,;/(-]$/.test(before)) return code;
  }
  return null;
};

const US_STATES = "AL AK AZ AR CA CO CT DE DC FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY".split(" ");

/** The address's script or postcode shape, when only one country writes it that way. */
export const countryFromShape = (fields: { text: string; postal: string; state: string }): string | null => {
  const { text, postal, state } = fields;
  if (/[\uac00-\ud7af]/.test(text)) return "KR";
  if (/[\u3040-\u30ff]/.test(text)) return "JP";
  const p = postal.trim().toUpperCase();
  if (/^\d{3}-\d{4}$/.test(p)) return "JP";
  if (/^[A-Z]{1,2}\d[A-Z\d]? ?\d[A-Z]{2}$/.test(p)) return "GB";
  if (/^[ABCEGHJ-NPRSTVXY]\d[ABCEGHJ-NPRSTV-Z] ?\d[ABCEGHJ-NPRSTV-Z]\d$/.test(p)) return "CA";
  if (/^\d{4} ?[A-Z]{2}$/.test(p)) return "NL";
  if (/^\d{5}-\d{4}$/.test(p)) return "US";
  if (/^\d{5}$/.test(p) && US_STATES.includes(state.trim().toUpperCase())) return "US";
  if (/^\d{2}-\d{3}$/.test(p)) return "PL";
  if (/^\d{4}-\d{3}$/.test(p)) return "PT";
  return null;
};

const DIALS: [string, string][] = [
  ["+82", "KR"], ["+81", "JP"], ["+86", "CN"], ["+852", "HK"], ["+853", "MO"], ["+886", "TW"], ["+49", "DE"],
  ["+34", "ES"], ["+33", "FR"], ["+39", "IT"], ["+44", "GB"], ["+351", "PT"], ["+46", "SE"], ["+47", "NO"],
  ["+45", "DK"], ["+31", "NL"], ["+32", "BE"], ["+41", "CH"], ["+43", "AT"], ["+48", "PL"], ["+358", "FI"],
  ["+61", "AU"], ["+64", "NZ"], ["+65", "SG"], ["+60", "MY"], ["+66", "TH"], ["+84", "VN"], ["+63", "PH"],
  ["+62", "ID"], ["+91", "IN"], ["+971", "AE"], ["+52", "MX"], ["+55", "BR"], ["+7", "RU"], ["+1", "US"],
].sort((a, b) => b[0].length - a[0].length) as [string, string][];

/** The country of an international phone number (+82 …). +1 is taken as the US. */
export const countryFromPhone = (phone: string): string | null => {
  const p = phone.replace(/[\s().-]/g, "");
  if (!p.startsWith("+")) return null;
  return DIALS.find(([d]) => p.startsWith(d))?.[1] ?? null;
};

const cache = new Map<string, string | null>();

/** Looks the address up on OpenStreetMap (Photon). Returns null when not found or offline. */
export const lookupCountry = async (query: string, signal?: AbortSignal): Promise<string | null> => {
  const q = query.trim();
  if (q.length < 6) return null;
  if (cache.has(q)) return cache.get(q)!;
  try {
    const res = await fetch(`https://photon.komoot.io/api/?limit=1&q=${encodeURIComponent(q)}`, { signal });
    if (!res.ok) return null;
    const json = await res.json();
    const code = json?.features?.[0]?.properties?.countrycode;
    const out = typeof code === "string" && code.length === 2 ? code.toUpperCase() : null;
    cache.set(q, out);
    return out;
  } catch {
    return null;
  }
};
