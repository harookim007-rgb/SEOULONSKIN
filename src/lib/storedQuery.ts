// Small helpers so that data shared by every page (site settings, menu, banners, categories)
// shows instantly: the last copy is kept in localStorage and used as the starting value, then
// refreshed in the background. Without this, each page first painted defaults (the built-in
// menu, placeholder banners, default colours) and then swapped them, which looked broken.

const PREFIX = "sos-cache:";
const VERSION = 1;

export const readStored = <T,>(key: string): T | undefined => {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    if (!raw) return undefined;
    const parsed = JSON.parse(raw);
    return parsed?.v === VERSION ? (parsed.data as T) : undefined;
  } catch {
    return undefined;
  }
};

export const writeStored = <T,>(key: string, data: T): T => {
  try { localStorage.setItem(PREFIX + key, JSON.stringify({ v: VERSION, data })); } catch { /* full or blocked */ }
  return data;
};

// Options for react-query: start from the stored copy, keep fresh data in memory across pages.
export const storedQueryOptions = <T,>(key: string, fetcher: () => Promise<T>) => {
  const stored = readStored<T>(key);
  return {
    queryKey: [key],
    queryFn: async () => writeStored(key, await fetcher()),
    ...(stored !== undefined ? { initialData: stored, initialDataUpdatedAt: 0 } : {}),
    staleTime: 60_000,
    gcTime: 30 * 60_000,
  };
};
