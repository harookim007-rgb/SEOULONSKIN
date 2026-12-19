import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { supabase } from "@/integrations/supabase/client";
import { authTexts, type AuthTexts } from "@/lib/authI18n";
import { setKeepSignedIn } from "@/lib/keepSignedIn";
import { useAppleLogin } from "@/hooks/useAppleLogin";
import { toast } from "sonner";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import BrandLogo from "@/components/BrandLogo";
import HelloArt from "@/components/hello/HelloArt";
import { AppleIcon, GoogleIcon } from "@/components/SocialIcons";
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
  const apple = useAppleLogin();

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
    if (provider === "apple" && !apple.enabled) { toast.info(c.appleSoon); return; }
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
      <section className="px-4 py-10 md:py-12 min-h-[70dvh]">
        <div className="flex flex-col items-center">
          <BrandLogo size="lg" asLink={false} />
          {/* Only on the first screen: signing up and passwords keep the form near the top */}
          {mode === "signin" && (
            <h1 className="mt-6 w-full md:mt-7">
              <HelloArt compact className="mx-auto w-full max-w-[400px] sm:hidden" />
              <HelloArt className="mx-auto hidden w-full max-w-[680px] sm:block" />
            </h1>
          )}
        </div>
        <div className="mx-auto w-full max-w-[440px] font-sans">
          {title && <h1 className="mt-8 text-center text-2xl font-semibold font-sans">{title}</h1>}
          {mode === "forgot" && <p className="mt-2 text-center text-sm leading-relaxed text-muted-foreground">{c.forgotText}</p>}

          {mode === "sent" ? (
            <div className="mt-4 space-y-6 text-center">
              <p className="text-sm leading-relaxed text-muted-foreground break-words">{c.sentText.replace("{email}", email.trim())}</p>
              <button type="button" className={PRIMARY} onClick={() => go("signin")}>{c.back}</button>
              <button type="button" className={LINK} onClick={resend} disabled={busy}>{c.resend}</button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="mt-7 space-y-3">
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
                {apple.visible && (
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

export default Auth;
