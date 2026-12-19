import { useEffect, useState } from "react";

// The Apple button works only after Apple is switched on in Supabase, so the live store shows it
// from that moment on. Previews always show it.
const isLiveStore = /(^|\.)seoulonskin\.shop$/.test(window.location.hostname);
/** Whether Apple sign-in works, and whether its button should be shown. */
export const useAppleLogin = () => {
  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    fetch(`${import.meta.env.VITE_SUPABASE_URL}/auth/v1/settings`, { headers: { apikey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY } })
      .then(r => r.json()).then(s => setEnabled(!!s?.external?.apple)).catch(() => {});
  }, []);
  return { enabled, visible: enabled || !isLiveStore };
};
