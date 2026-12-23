import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { supabase } from "@/integrations/supabase/client";
import { authTexts } from "@/lib/authI18n";
import { setKeepSignedIn } from "@/lib/keepSignedIn";
import { useAppleLogin } from "@/hooks/useAppleLogin";
import { toast } from "sonner";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import FallingPetals from "@/components/FallingPetals";
import seoulBg from "@/assets/auth-seoul-bg.webp";
import HelloArt from "@/components/hello/HelloArt";
import { AppleIcon, GoogleIcon } from "@/components/SocialIcons";
import { Loader2 } from "lucide-react";

const SOCIAL = "flex h-[52px] w-full items-center justify-center gap-3 rounded-md border border-foreground/20 bg-white text-base font-medium text-neutral-900 transition-colors hover:bg-neutral-50 disabled:opacity-60";

const Auth = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirectTo = searchParams.get("redirect") || "/";
  const { user } = useAuth();
  const { t, language } = useLanguage();
  const c = authTexts(language);
  // Members sign in with Google or Apple only (owner's decision, 2026-12-22): no email or password.
  const [busy, setBusy] = useState(false);
  const apple = useAppleLogin();

  // If already signed in, route to profile completion or destination.
  useEffect(() => {
    const route = async () => {
      if (!user) return;
      const { data: addr } = await supabase
        .from("addresses")
        .select("id")
        .eq("user_id", user.id)
        .limit(1)
        .maybeSingle();
      // Only a brand-new member is sent to fill in their profile; a returning member who skipped it
      // goes straight back to the store (checkout asks for the address anyway).
      const started = Math.max(new Date(user.created_at).getTime(), new Date(user.email_confirmed_at || 0).getTime());
      const isNew = Date.now() - started < 10 * 60_000;
      navigate(addr || !isNew ? redirectTo : "/complete-profile", { replace: true });
    };
    route();
  }, [user, navigate, redirectTo]);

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

  return (
    <div className="min-h-dvh">
      <Navigation />
      <section className="relative isolate overflow-x-clip px-4 py-10 md:py-14 min-h-[70dvh]">
        {/* the owner's Seoul spring picture, faint and soft behind the greeting, fading into the page at both ends */}
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
          <img src={seoulBg} alt="" decoding="async" className="h-full w-full scale-105 object-cover object-[50%_40%] opacity-45 blur-[2px]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,hsl(var(--background)/0.55),hsl(var(--background)/0.2)_70%)]" />
          <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-background to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background to-transparent" />
        </div>
        <FallingPetals count={12} />
        <div className="flex flex-col items-center">
          <h1 className="w-full">
            <HelloArt compact pencil className="mx-auto w-full max-w-[400px] sm:hidden" />
            <HelloArt pencil className="mx-auto hidden w-full max-w-[680px] sm:block" />
          </h1>
        </div>
        <div className="relative mx-auto mt-8 w-full max-w-[440px] space-y-2.5 font-sans">
          <button type="button" className={SOCIAL} onClick={() => oauth("google")} disabled={busy}>
            {busy ? <Loader2 className="h-5 w-5 animate-spin" /> : <GoogleIcon />}{c.google}
          </button>
          {apple.visible && (
            <button type="button" className={SOCIAL} onClick={() => oauth("apple")} disabled={busy}><AppleIcon />{c.apple}</button>
          )}
          <p className="pt-3 text-center text-sm font-medium leading-relaxed text-foreground/70">{c.social}</p>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Auth;
