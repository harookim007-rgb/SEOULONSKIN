// "Keep me signed in" on the sign-in page. Supabase always keeps the session in localStorage, so
// when the box is left unchecked a cookie that ends with the browser marks the visit: on the next
// start the cookie is gone and the saved session is removed. Imported first in main.tsx, so this
// runs before the Supabase client reads the session.
const FLAG = "session-only";
const COOKIE = "sos_visit=1";

export const setKeepSignedIn = (keep: boolean) => {
  try {
    if (keep) localStorage.removeItem(FLAG);
    else {
      document.cookie = `${COOKIE}; path=/; SameSite=Lax${location.protocol === "https:" ? "; Secure" : ""}`;
      // Only end the session with the browser if the browser accepted the cookie.
      if (document.cookie.includes(COOKIE)) localStorage.setItem(FLAG, "1");
    }
  } catch { /* storage blocked: the session is kept in memory anyway */ }
};

try {
  if (localStorage.getItem(FLAG) && !document.cookie.includes(COOKIE)) {
    Object.keys(localStorage).filter(k => /^sb-.+-auth-token/.test(k)).forEach(k => localStorage.removeItem(k));
    localStorage.removeItem(FLAG);
  }
} catch { /* storage blocked */ }
