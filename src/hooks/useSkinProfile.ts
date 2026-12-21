import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { EMPTY_PROFILE, PROFILE_TYPES, type SkinProfile } from "@/lib/skinMatch";

// The visitor's skin profile for Skin Match. Visitors keep it in this browser; members also keep it
// in their account (auth user_metadata.skin), so it follows them to other devices. A profile set
// before signing in is carried into the account when the account has none.
const KEY = "skin-profile";
const EVENT = "skin-profile-changed";
// The account a browser-only profile was already sent to (several widgets use this hook at once).
let pushedFor: string | null = null;

const clean = (v: unknown): SkinProfile | null => {
  const o = v as any;
  if (!o || typeof o !== "object") return null;
  const type = PROFILE_TYPES.includes(o.type) ? o.type : null;
  const sensitive = o.sensitive === true;
  return type || sensitive ? { type, sensitive } : null;
};

const readLocal = (): SkinProfile | null => {
  try { return clean(JSON.parse(localStorage.getItem(KEY) || "null")); } catch { return null; }
};

export const useSkinProfile = () => {
  const { user } = useAuth();
  const fromAccount = clean(user?.user_metadata?.skin);
  const [profile, setProfile] = useState<SkinProfile>(() => fromAccount || readLocal() || EMPTY_PROFILE);

  // Follow the account when it signs in, and push a browser-only profile into it once.
  useEffect(() => {
    if (fromAccount) {
      setProfile(fromAccount);
      try { localStorage.setItem(KEY, JSON.stringify(fromAccount)); } catch { /* storage blocked */ }
    } else if (user && pushedFor !== user.id) {
      const local = readLocal();
      if (local) { pushedFor = user.id; supabase.auth.updateUser({ data: { skin: local } }).then(() => {}, () => {}); }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id, JSON.stringify(fromAccount)]);

  // Other widgets on the page (and other tabs) saved a new profile.
  useEffect(() => {
    const sync = () => setProfile(readLocal() || EMPTY_PROFILE);
    const onStorage = (e: StorageEvent) => { if (e.key === KEY) sync(); };
    window.addEventListener(EVENT, sync);
    window.addEventListener("storage", onStorage);
    return () => { window.removeEventListener(EVENT, sync); window.removeEventListener("storage", onStorage); };
  }, []);

  const save = useCallback(async (next: SkinProfile) => {
    setProfile(next);
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* storage blocked */ }
    window.dispatchEvent(new Event(EVENT));
    if (user) await supabase.auth.updateUser({ data: { skin: next } }).then(() => {}, () => {});
  }, [user]);

  return { profile, save, hasProfile: !!(profile.type || profile.sensitive) };
};

/** Mounted once in App: moves a profile saved in this browser into the account after sign-in / sign-up. */
export const SkinProfileSync = () => { useSkinProfile(); return null; };
