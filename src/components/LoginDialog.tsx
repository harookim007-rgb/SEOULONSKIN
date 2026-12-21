import { useEffect, useState } from "react";
import { fromLocales } from "@/i18n/locales";
import { Link } from "react-router-dom";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { setKeepSignedIn } from "@/lib/keepSignedIn";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import HelloArt, { preloadHello } from "@/components/hello/HelloArt";
import { AppleIcon, GoogleIcon } from "@/components/SocialIcons";
import { useAppleLogin } from "@/hooks/useAppleLogin";
import { authTexts } from "@/lib/authI18n";

export const LOGIN_EVENT = "open-login-dialog";

/** Opens the global login dialog. Returns true when the user is already signed in. */
export const requireLogin = (isSignedIn: boolean) => {
  if (isSignedIn) return true;
  window.dispatchEvent(new Event(LOGIN_EVENT));
  return false;
};

const DESC: Record<string, string> = {
  en: "Sign in to save your favorites and check out faster.",
  es: "Inicia sesión para guardar tus favoritos y comprar más rápido.",
  de: "Melden Sie sich an, um Favoriten zu speichern und schneller zu bezahlen.",
  fr: "Connectez-vous pour enregistrer vos favoris et accélérer le paiement.",
  pt: "Entre para salvar seus favoritos e finalizar a compra mais rápido.",
  ja: "ログインすると、お気に入りを保存してスムーズにお買い物できます。",
  zh: "登录后即可保存收藏，更快完成购物。",
  ...fromLocales("loginDesc"),
};

const EMAIL_LINK: Record<string, string> = {
  en: "Sign in with email", es: "Entrar con correo", de: "Mit E-Mail anmelden", fr: "Se connecter par e-mail",
  pt: "Entrar com e-mail", ja: "メールでログイン", zh: "使用邮箱登录",
  ...fromLocales("loginEmail"),
};

const SOCIAL = "flex h-[52px] w-full items-center justify-center gap-3 rounded-xl border border-foreground/15 bg-white text-[15px] font-semibold text-neutral-900 transition-colors hover:border-foreground/30 hover:bg-neutral-50 disabled:opacity-60";

const LoginDialog = () => {
  const { language } = useLanguage();
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState<"google" | "apple" | null>(null);
  const apple = useAppleLogin();
  const c = authTexts(language);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener(LOGIN_EVENT, onOpen);
    return () => window.removeEventListener(LOGIN_EVENT, onOpen);
  }, []);

  useEffect(() => { if (user) setOpen(false); }, [user]);
  useEffect(() => {
    if (user || window.location.pathname.startsWith("/admin")) return;
    const timer = window.setTimeout(preloadHello, 3000);
    return () => window.clearTimeout(timer);
  }, [user]);

  const signIn = async (provider: "google" | "apple") => {
    if (provider === "apple" && !apple.enabled) { toast.info(c.appleSoon); return; }
    setLoading(provider);
    try {
      setKeepSignedIn(true);
      const { error } = await supabase.auth.signInWithOAuth({
        provider,
        options: { redirectTo: window.location.origin + "/auth" },
      });
      if (error) toast.error(error.message);
    } catch (e: any) {
      toast.error(e?.message || "Sign-in failed");
    } finally {
      setLoading(null);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-[92vw] sm:max-w-[420px] rounded-3xl border border-primary/15 bg-gradient-to-b from-primary-soft/70 via-primary-soft/25 to-card p-0 shadow-luxury max-h-[94dvh] overflow-x-hidden overflow-y-auto">
        <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-primary/30 via-primary/60 to-primary/30" />
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-16 -right-16 w-44 h-44 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -bottom-16 -left-16 w-44 h-44 rounded-full bg-primary/8 blur-3xl" />
        </div>

        <div className="relative flex flex-col items-center px-5 pb-6 pt-10 text-center sm:px-8 sm:pb-8">
          <BrandLogo size="sm" showTagline asLink={false} />

          <DialogHeader className="mt-5 w-full space-y-0 text-center sm:text-center">
            <DialogTitle className="sr-only">안녕하세요</DialogTitle>
            <HelloArt compact className="mx-auto w-full max-w-[344px]" />
            <DialogDescription className="mx-auto max-w-[300px] pt-4 text-sm leading-relaxed text-muted-foreground [text-wrap:balance]">
              {DESC[language] || DESC.en}
            </DialogDescription>
          </DialogHeader>

          <div className="mt-5 w-full space-y-2.5">
            <button type="button" className={SOCIAL} onClick={() => signIn("google")} disabled={!!loading}>
              {loading === "google" ? <Loader2 className="h-5 w-5 animate-spin" /> : <GoogleIcon />}{c.google}
            </button>
            {apple.visible && (
              <button type="button" className={SOCIAL} onClick={() => signIn("apple")} disabled={!!loading}>
                {loading === "apple" ? <Loader2 className="h-5 w-5 animate-spin" /> : <AppleIcon />}{c.apple}
              </button>
            )}
          </div>
          <Link to="/auth" onClick={() => setOpen(false)} className="mt-2 inline-flex min-h-[44px] items-center text-sm text-foreground/75 underline-offset-4 hover:text-foreground hover:underline">{EMAIL_LINK[language] || EMAIL_LINK.en}</Link>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default LoginDialog;
