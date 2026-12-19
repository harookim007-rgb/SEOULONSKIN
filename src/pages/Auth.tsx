import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { supabase } from "@/integrations/supabase/client";
import { authTexts, type AuthTexts } from "@/lib/authI18n";
import { setKeepSignedIn } from "@/lib/keepSignedIn";
import { toast } from "sonner";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Checkbox } from "@/components/ui/checkbox";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Info, Loader2 } from "lucide-react";

// "sent" is the "check your inbox" screen after signing up or asking for a password link.
type Mode = "signin" | "signup" | "forgot" | "reset" | "sent";

const SAVED_EMAIL = "saved-login-email";
const MIN_PASSWORD = 8;
const savedEmail = () => { try { return localStorage.getItem(SAVED_EMAIL) || ""; } catch { return ""; } };

const errorText = (error: any, c: AuthTexts) => {
  switch (error?.code) {
    case "invalid_credentials": return c.errCredentials;
    case "user_already_exists": case "email_exists": return c.errExists;
    case "weak_password": return c.errWeak;
    case "same_password": return c.errSame;
    case "over_email_send_rate_limit": case "over_request_rate_limit": return c.errLimit;
    case "email_address_invalid": case "validation_failed": return c.errEmail;
    case "otp_expired": case "session_not_found": return c.errLink;
    default: return c.errOther;
  }
};

// The Apple button works only after Apple is switched on in Supabase, so the live store shows it
// from that moment on. Previews always show it.
const isLiveStore = /(^|\.)seoulonskin\.shop$/.test(window.location.hostname);
const useAppleEnabled = () => {
  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    fetch(`${import.meta.env.VITE_SUPABASE_URL}/auth/v1/settings`, { headers: { apikey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY } })
      .then(r => r.json()).then(s => setEnabled(!!s?.external?.apple)).catch(() => {});
  }, []);
  return enabled;
};

const FIELD = "h-[52px] w-full rounded-md border border-foreground/20 bg-white px-4 text-base text-foreground placeholder:text-muted-foreground/80 outline-none transition-colors focus:border-foreground";
const PRIMARY = "flex h-[56px] w-full items-center justify-center rounded-md bg-neutral-900 text-base font-bold text-white transition-colors hover:bg-neutral-700 disabled:opacity-60";
const SOCIAL = "flex h-[52px] w-full items-center justify-center gap-3 rounded-md border border-foreground/20 bg-white text-base font-medium text-neutral-900 transition-colors hover:bg-neutral-50 disabled:opacity-60";
const CHECK = "h-5 w-5 border-foreground/30 bg-white data-[state=checked]:border-neutral-900 data-[state=checked]:bg-neutral-900 data-[state=checked]:text-white";
const LINK = "min-h-[44px] text-[15px] text-foreground/80 hover:text-foreground hover:underline underline-offset-4";

const Auth = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirectTo = searchParams.get("redirect") || "/";
  const { user, isLoading: authLoading } = useAuth();
  const { t, language } = useLanguage();
  const c = authTexts(language);
  // The link in the password email comes back to /auth?mode=reset and signs the member in.
  const [mode, setMode] = useState<Mode>(searchParams.get("mode") === "reset" ? "reset" : "signin");
  const [email, setEmail] = useState(savedEmail);
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [saveId, setSaveId] = useState(() => !!savedEmail());
  const [keep, setKeep] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [sentFor, setSentFor] = useState<"signup" | "forgot">("signup");
  const appleEnabled = useAppleEnabled();

  const go = (next: Mode) => { setMode(next); setError(""); setPassword(""); setConfirm(""); };

  // If already signed in, route to profile completion or destination.
  useEffect(() => {
    const route = async () => {
      if (!user || mode === "reset") return;
      const { data: addr } = await supabase
        .from("addresses")
        .select("id")
        .eq("user_id", user.id)
        .limit(1)
        .maybeSingle();
      // Only a brand-new member is sent to fill in their profile; a returning member who skipped it
      // goes straight back to the store (checkout asks for the address anyway). Email members start
      // when they open the confirmation link, which can be long after signing up.
      const started = Math.max(new Date(user.created_at).getTime(), new Date(user.email_confirmed_at || 0).getTime());
      const isNew = Date.now() - started < 10 * 60_000;
      navigate(addr || !isNew ? redirectTo : "/complete-profile", { replace: true });
    };
    route();
  }, [user, navigate, redirectTo, mode]);

  // A password link that is too old comes back without signing the member in.
  useEffect(() => {
    if (mode === "reset" && !authLoading && !user) {
      setMode("forgot");
      setError(c.errLink);
    }
  }, [mode, authLoading, user, c.errLink]);

  const oauth = async (provider: "google" | "apple") => {
    if (provider === "apple" && !appleEnabled) { toast.info(c.appleSoon); return; }
    setBusy(true);
    try {
      setKeepSignedIn(true);
      const { error } = await supabase.auth.signInWithOAuth({
        provider,
        options: { redirectTo: window.location.origin + "/auth" },
      });
      if (error) toast.error(error.message || t("auth_login_fail"));
    } catch (err: any) {
      toast.error(err.message || t("auth_login_fail"));
    } finally {
      setBusy(false);
    }
  };

  const sendLink = (kind: "signup" | "forgot", address: string) => kind === "signup"
    ? supabase.auth.resend({ type: "signup", email: address, options: { emailRedirectTo: window.location.origin + "/auth" } })
    : supabase.auth.resetPasswordForEmail(address, { redirectTo: window.location.origin + "/auth?mode=reset" });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const address = email.trim();
    setError("");
    if (mode !== "reset" && !/^\S+@\S+\.\S+$/.test(address)) return setError(c.errEmail);
    if (mode === "signup" || mode === "reset") {
      if (password.length < MIN_PASSWORD) return setError(c.errWeak);
      if (password !== confirm) return setError(t("auth_password_mismatch"));
    }
    setBusy(true);
    try {
      if (mode === "signin") {
        setKeepSignedIn(keep);
        const { error } = await supabase.auth.signInWithPassword({ email: address, password });
        if (error?.code === "email_not_confirmed") {
          const { error: resendError } = await sendLink("signup", address);
          setError(resendError ? errorText(resendError, c) : c.errConfirm);
          return;
        }
        if (error) throw error;
        try {
          if (saveId) localStorage.setItem(SAVED_EMAIL, address);
          else localStorage.removeItem(SAVED_EMAIL);
        } catch { /* storage blocked: the email is just not remembered */ }
      } else if (mode === "signup") {
        const { data, error } = await supabase.auth.signUp({ email: address, password, options: { emailRedirectTo: window.location.origin + "/auth" } });
        if (error) throw error;
        // Supabase answers like this, without an error, when the email already has an account.
        if (data.user && !data.user.identities?.length) return setError(c.errExists);
        if (!data.session) { setSentFor("signup"); go("sent"); }
      } else if (mode === "forgot") {
        const { error } = await sendLink("forgot", address);
        if (error) throw error;
        setSentFor("forgot");
        go("sent");
      } else if (mode === "reset") {
        const { error } = await supabase.auth.updateUser({ password });
        if (error) throw error;
        toast.success(c.resetDone);
        navigate("/", { replace: true });
      }
    } catch (err) {
      setError(errorText(err, c));
    } finally {
      setBusy(false);
    }
  };

  const resend = async () => {
    setBusy(true);
    const { error } = await sendLink(sentFor, email.trim());
    setBusy(false);
    if (error) toast.error(errorText(error, c));
    else toast.success(c.resent);
  };

  const title = { signin: "", signup: c.signUpTitle, forgot: c.forgotTitle, reset: c.resetTitle, sent: c.sentTitle }[mode];
  const submitLabel = { signin: t("auth_login"), signup: c.signUpButton, forgot: c.forgotButton, reset: c.resetButton, sent: "" }[mode];

  return (
    <div className="min-h-dvh">
      <Navigation />
      <section className="px-4 py-12 md:py-20 min-h-[70dvh]">
        <div className="mx-auto w-full max-w-[440px] font-sans">
          <h1 lang="ko" className="text-center text-[40px] md:text-[46px] font-bold leading-tight tracking-[-0.03em] text-neutral-900" style={{ fontFamily: "'Noto Sans KR', var(--font-body), sans-serif" }}>안녕하세요</h1>
          {title && <h2 className="mt-3 text-center text-lg font-semibold font-sans">{title}</h2>}
          {mode === "forgot" && <p className="mt-2 text-center text-sm leading-relaxed text-muted-foreground">{c.forgotText}</p>}

          {mode === "sent" ? (
            <div className="mt-4 space-y-6 text-center">
              <p className="text-sm leading-relaxed text-muted-foreground break-words">{c.sentText.replace("{email}", email.trim())}</p>
              <button type="button" className={PRIMARY} onClick={() => go("signin")}>{c.back}</button>
              <button type="button" className={LINK} onClick={resend} disabled={busy}>{c.resend}</button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="mt-9 space-y-3">
              {mode !== "reset" && (
                <input type="email" name="email" autoComplete="username" inputMode="email" autoCapitalize="none" spellCheck={false} placeholder={t("auth_email")} aria-label={t("auth_email")} value={email} onChange={e => setEmail(e.target.value)} className={FIELD} />
              )}
              {mode !== "forgot" && (
                <input type="password" name="password" autoComplete={mode === "signin" ? "current-password" : "new-password"} placeholder={mode === "signin" ? t("auth_password") : c.passwordHint} aria-label={t("auth_password")} value={password} onChange={e => setPassword(e.target.value)} className={FIELD} />
              )}
              {(mode === "signup" || mode === "reset") && (
                <input type="password" name="confirm" autoComplete="new-password" placeholder={t("auth_confirm_password")} aria-label={t("auth_confirm_password")} value={confirm} onChange={e => setConfirm(e.target.value)} className={FIELD} />
              )}

              {mode === "signin" && (
                <div className="flex flex-wrap items-center gap-x-5 gap-y-1 pt-1 text-[15px]">
                  <label className="flex min-h-[36px] cursor-pointer items-center gap-2.5">
                    <Checkbox checked={saveId} onCheckedChange={v => setSaveId(v === true)} className={CHECK} />
                    {c.saveId}
                  </label>
                  <span className="flex items-center gap-1.5">
                    <label className="flex min-h-[36px] cursor-pointer items-center gap-2.5">
                      <Checkbox checked={keep} onCheckedChange={v => setKeep(v === true)} className={CHECK} />
                      {c.keep}
                    </label>
                    <Popover>
                      <PopoverTrigger type="button" aria-label={c.keepHint} className="p-1.5 text-muted-foreground hover:text-foreground"><Info className="h-4 w-4" /></PopoverTrigger>
                      <PopoverContent side="top" className="w-64 text-sm leading-relaxed">{c.keepHint}</PopoverContent>
                    </Popover>
                  </span>
                </div>
              )}

              {error && <p role="alert" className="pt-1 text-sm leading-relaxed text-red-700">{error}</p>}
              <div className="pt-3">
                <button type="submit" className={PRIMARY} disabled={busy}>{busy ? <Loader2 className="h-5 w-5 animate-spin" /> : submitLabel}</button>
              </div>
              {mode === "signup" && <p className="text-center text-xs leading-relaxed text-muted-foreground">{t("auth_terms_agree")}</p>}
            </form>
          )}

          {mode === "signin" && (
            <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4">
              <button type="button" className={LINK} onClick={() => go("signup")}>{c.signUpLink}</button>
              <button type="button" className={LINK} onClick={() => go("forgot")}>{c.forgotLink}</button>
            </div>
          )}
          {(mode === "signup" || mode === "forgot") && (
            <div className="mt-3 text-center"><button type="button" className={LINK} onClick={() => go("signin")}>{c.back}</button></div>
          )}

          {(mode === "signin" || mode === "signup") && (
            <>
              <div className="my-7 flex items-center gap-4 text-sm text-muted-foreground">
                <span className="h-px flex-1 bg-foreground/15" />{t("auth_or")}<span className="h-px flex-1 bg-foreground/15" />
              </div>
              <div className="space-y-2.5">
                <button type="button" className={SOCIAL} onClick={() => oauth("google")} disabled={busy}><GoogleIcon />{c.google}</button>
                {(appleEnabled || !isLiveStore) && (
                  <button type="button" className={SOCIAL} onClick={() => oauth("apple")} disabled={busy}><AppleIcon />{c.apple}</button>
                )}
              </div>
              {mode === "signin" && <p className="mt-5 text-center text-xs leading-relaxed text-muted-foreground">{t("auth_terms_agree")}</p>}
            </>
          )}
        </div>
      </section>
      <Footer />
    </div>
  );
};

const AppleIcon = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
    <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" />
  </svg>
);

const GoogleIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
  </svg>
);

export default Auth;
