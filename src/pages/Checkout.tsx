import PaymentTrustInfo from "@/components/PaymentTrustInfo";
import { fromLocales } from "@/i18n/locales";
import { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { useCart } from "@/hooks/useCart";
import { useLanguage } from "@/contexts/LanguageContext";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Copy, Wallet, Clock } from "lucide-react";
import { toast } from "sonner";
import { getLocalizedProductName } from "@/lib/productI18n";


import type { Language } from "@/i18n/languages";
import { memberTexts, isValidPhone, fill } from "@/lib/memberI18n";
import { localeOf } from "@/i18n/languages";
import { shipTexts } from "@/lib/checkoutShipI18n";
import AddressFields, { AddressSummary } from "@/components/AddressFields";
import { addressTexts } from "@/lib/addressI18n";
import { emptyDeliveryAddress, isCompleteAddress, loadSavedAddress, saveDefaultAddress, type DeliveryAddress } from "@/lib/savedAddress";
import { countryEnglishName } from "@/lib/countries";
type LangKey = Language;

import { CO } from "@/lib/checkoutI18n";

const COUPON_T: Record<LangKey, {
  label: string; ph: string; apply: string; remove: string; discount: string; applied: string;
  not_found: string; not_started: string; expired: string; used_up: string; min_order: string;
}> = {
  en: { label: "Coupon Code", ph: "Enter code", apply: "Apply", remove: "Remove", discount: "Coupon", applied: "Coupon applied.", not_found: "This coupon code is not valid.", not_started: "This coupon is not active yet.", expired: "This coupon has expired.", used_up: "This coupon has reached its usage limit.", min_order: "Minimum order amount for this coupon:" },
  es: { label: "Código de cupón", ph: "Introduce el código", apply: "Aplicar", remove: "Quitar", discount: "Cupón", applied: "Cupón aplicado.", not_found: "Este código de cupón no es válido.", not_started: "Este cupón aún no está activo.", expired: "Este cupón ha caducado.", used_up: "Este cupón ha alcanzado su límite de uso.", min_order: "Importe mínimo de pedido para este cupón:" },
  de: { label: "Gutscheincode", ph: "Code eingeben", apply: "Einlösen", remove: "Entfernen", discount: "Gutschein", applied: "Gutschein eingelöst.", not_found: "Dieser Gutscheincode ist ungültig.", not_started: "Dieser Gutschein ist noch nicht aktiv.", expired: "Dieser Gutschein ist abgelaufen.", used_up: "Dieser Gutschein wurde bereits maximal eingelöst.", min_order: "Mindestbestellwert für diesen Gutschein:" },
  fr: { label: "Code promo", ph: "Saisir le code", apply: "Appliquer", remove: "Retirer", discount: "Code promo", applied: "Code promo appliqué.", not_found: "Ce code promo n'est pas valide.", not_started: "Ce code promo n'est pas encore actif.", expired: "Ce code promo a expiré.", used_up: "Ce code promo a atteint sa limite d'utilisation.", min_order: "Montant minimum de commande pour ce code :" },
  pt: { label: "Código do cupom", ph: "Digite o código", apply: "Aplicar", remove: "Remover", discount: "Cupom", applied: "Cupom aplicado.", not_found: "Este código de cupom não é válido.", not_started: "Este cupom ainda não está ativo.", expired: "Este cupom expirou.", used_up: "Este cupom atingiu o limite de uso.", min_order: "Valor mínimo do pedido para este cupom:" },
  ja: { label: "クーポンコード", ph: "コードを入力", apply: "適用", remove: "解除", discount: "クーポン", applied: "クーポンを適用しました。", not_found: "このクーポンコードは無効です。", not_started: "このクーポンはまだ利用できません。", expired: "このクーポンは有効期限が切れています。", used_up: "このクーポンは利用上限に達しました。", min_order: "このクーポンの最低注文金額:" },
  zh: { label: "优惠码", ph: "请输入优惠码", apply: "使用", remove: "取消", discount: "优惠券", applied: "优惠券已使用。", not_found: "该优惠码无效。", not_started: "该优惠券尚未生效。", expired: "该优惠券已过期。", used_up: "该优惠券已达到使用上限。", min_order: "该优惠券的最低订单金额：" },
  ...fromLocales("coupon"),
};

const Checkout = () => {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const isBuyNow = params.get("buyNow") === "1";
  const { user } = useAuth();
  const { items: cartItems, total: cartTotal, clearCart } = useCart();
  const { formatPrice, language } = useLanguage();
  const t = CO[(language as LangKey)] || CO.en;
  const [isProcessing, setIsProcessing] = useState(false);
  const [address, setAddress] = useState<DeliveryAddress>(emptyDeliveryAddress);
  const [deliveryRequest, setDeliveryRequest] = useState("");
  const [depositor, setDepositor] = useState("");
  const [rates, setRates] = useState<any[]>([]);
  const [settings, setSettings] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  // Save the phone typed here to the member's profile (checked by default), so the next order and
  // the support chat fill it in.
  const [savePhone, setSavePhone] = useState(true);
  const [pointsToUse, setPointsToUse] = useState(0);
  const [couponInput, setCouponInput] = useState("");
  const [coupon, setCoupon] = useState<{ code: string; discount: number } | null>(null);
  const [couponBusy, setCouponBusy] = useState(false);
  const ct = COUPON_T[(language as LangKey)] || COUPON_T.en;
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [completed, setCompleted] = useState<any>(null);
  const st = shipTexts(language as LangKey);
  const at = addressTexts(language as LangKey);
  // The member's saved address is used as it is; the form opens for a first order or "Change".
  // A first order asks to save the address (checked), so later orders need no typing.
  const [savedAddr, setSavedAddr] = useState<(DeliveryAddress & { id: string }) | null>(null);
  const [editingAddr, setEditingAddr] = useState(true);
  const [saveAddr, setSaveAddr] = useState(true);
  const [feeAgreed, setFeeAgreed] = useState(false);
  const regionName = useMemo(() => {
    // An empty or unknown code must not throw: the country is not chosen yet on a first order.
    try {
      const dn = new Intl.DisplayNames([localeOf(language as LangKey)], { type: "region" });
      return (c: string) => { if (!c) return ""; try { return dn.of(c) || c; } catch { return c; } };
    } catch { return (c: string) => c; }
  }, [language]);

  const buyNowItem = useMemo(() => {
    if (!isBuyNow) return null;
    try { return JSON.parse(sessionStorage.getItem("buyNow") || "null"); } catch { return null; }
  }, [isBuyNow]);

  const items = buyNowItem
    ? [{
        id: "buy-now",
        product_id: buyNowItem.product_id,
        quantity: buyNowItem.quantity || 1,
        product: {
          id: buyNowItem.product_id, name: buyNowItem.product_name,
          price: buyNowItem.price, image_url: buyNowItem.product_image,
          stock: buyNowItem.stock, original_price: null,
          brand: buyNowItem.product_brand || null,
          translations: buyNowItem.product_translations || null,
        },
      }]
    : cartItems;
  const subtotal = buyNowItem ? buyNowItem.price * (buyNowItem.quantity || 1) : cartTotal;

  useEffect(() => {
    supabase.from("shipping_rates").select("*").eq("is_active", true).order("sort_order")
      .then(({ data }) => setRates(data || []));
  }, []);

  // Bank details are admin-only in the table; customers get the checkout fields through this function.
  useEffect(() => {
    if (!user) return;
    supabase.rpc("get_checkout_payment_info")
      .then(({ data }) => setSettings(Array.isArray(data) ? data[0] ?? null : data));
  }, [user]);

  useEffect(() => {
    if (!user) return;
    Promise.all([
      supabase.from("profiles").select("*").eq("user_id", user.id).maybeSingle(),
      loadSavedAddress(user.id),
    ]).then(([{ data: prof }, saved]) => {
      setProfile(prof);
      const phone = saved?.phone || prof?.phone || "";
      if (saved) {
        setSavedAddr(saved);
        setAddress({ ...saved, phone });
        setEditingAddr(!isCompleteAddress({ ...saved, phone }));
      } else {
        setAddress(a => ({ ...a, phone: a.phone || phone }));
        setEditingAddr(true);
      }
    });
  }, [user]);

  const currentRate = rates.find(r => r.country_code === address.country_code);
  const shippingFee = Number(currentRate?.fee || 0);
  const couponDiscount = Math.min(coupon?.discount || 0, subtotal);
  const maxPoints = Math.min(profile?.points || 0, subtotal - couponDiscount);
  const pointsApplied = Math.max(0, Math.min(pointsToUse || 0, maxPoints));
  const total = Math.max(0, subtotal - couponDiscount + shippingFee - pointsApplied);
  // A new country or fee needs a fresh confirmation.
  useEffect(() => { setFeeAgreed(false); }, [address.country_code, shippingFee]);

  // Returns the applied coupon, or null with a message explaining why the code was rejected.
  const checkCoupon = async (code: string) => {
    const { data, error } = await supabase.rpc("validate_coupon" as any, { _code: code, _subtotal: subtotal } as any);
    const row: any = Array.isArray(data) ? data[0] : data;
    if (error || !row) return { coupon: null, message: error?.message || ct.not_found };
    if (!row.valid) {
      const message = row.reason === "min_order"
        ? `${ct.min_order} ${formatPrice(Number(row.min_order_amount))}`
        : (ct as any)[row.reason] || ct.not_found;
      return { coupon: null, message };
    }
    return { coupon: { code: row.code as string, discount: Number(row.discount) }, message: "" };
  };

  const applyCoupon = async () => {
    const code = couponInput.trim();
    if (!code || couponBusy) return;
    setCouponBusy(true);
    const result = await checkCoupon(code);
    setCouponBusy(false);
    if (!result.coupon) { toast.error(result.message); return; }
    setCoupon(result.coupon);
    setCouponInput("");
    toast.success(ct.applied);
  };

  // The discount depends on the order amount, so re-check whenever the amount changes.
  const couponCode = coupon?.code;
  useEffect(() => {
    if (!couponCode) return;
    let cancelled = false;
    checkCoupon(couponCode).then(result => {
      if (cancelled) return;
      if (!result.coupon) toast.error(result.message);
      setCoupon(result.coupon);
    });
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [subtotal, couponCode]);
  const deadlineHours = settings?.payment_deadline_hours || 48;

  const validate = () => {
    const req: [string, string][] = [
      [address.full_name, t.recipient], [address.phone, t.phone],
      [address.address_line1, t.address], [address.city, t.city],
      [address.postal_code, t.postal], [address.country_code, t.country],
      [depositor, t.depositor],
    ];
    for (const [v, l] of req) if (!v?.trim()) { toast.error(`${l} ${t.err_required}`); return false; }
    if (!isValidPhone(address.phone)) { toast.error(memberTexts(language).phoneInvalid); return false; }
    if (!currentRate) {
      toast.error(address.country_code ? fill(st.noShip, { country: regionName(address.country_code) }) : t.err_country);
      setEditingAddr(true);
      return false;
    }
    if (!feeAgreed) { toast.error(st.errAgree); return false; }
    return true;
  };

  const placeOrder = async () => {
    if (!user || !items.length) return;
    setIsProcessing(true);
    try {
      if (coupon) {
        const result = await checkCoupon(coupon.code);
        if (!result.coupon || result.coupon.discount !== coupon.discount) {
          setCoupon(result.coupon);
          throw new Error(result.message || ct.not_found);
        }
      }
      const deadline = new Date(Date.now() + deadlineHours * 60 * 60 * 1000).toISOString();
      const shipping_address = {
        ...address, country: currentRate?.country_name || countryEnglishName(address.country_code),
        delivery_request: deliveryRequest,
      };
      const { data: order, error } = await supabase.from("orders").insert({
        user_id: user.id,
        total, subtotal, shipping_fee: shippingFee,
        shipping_country: currentRate?.country_code,
        shipping_address, payment_method: "bank_transfer",
        depositor_name: depositor, payment_deadline: deadline,
        points_used: pointsApplied, status: "pending",
        coupon_code: coupon?.code || null, discount: couponDiscount,
      } as any).select().single();
      if (error) throw error;

      const orderItems = items.map(it => ({
        order_id: order.id, product_id: it.product_id,
        product_name: getLocalizedProductName(it.product, language as LangKey), product_image: it.product.image_url,
        price: it.product.price, quantity: it.quantity,
      }));
      await supabase.from("order_items").insert(orderItems);

      if (pointsApplied > 0) {
        await supabase.from("profiles").update({ points: (profile?.points || 0) - pointsApplied } as any).eq("user_id", user.id);
        await supabase.from("point_transactions").insert({
          user_id: user.id, amount: -pointsApplied, reason: "order_payment", order_id: order.id,
        } as any);
      }

      if (savePhone && address.phone.trim() && address.phone.trim() !== (profile?.phone || "")) {
        await supabase.from("profiles").update({ phone: address.phone.trim() } as any).eq("user_id", user.id).then(() => {}, () => {});
      }

      // Saved as the member's one address only when they asked (first order, or after "Change").
      if (editingAddr && saveAddr) await saveDefaultAddress(user.id, address, savedAddr?.id).then(() => {}, () => {});

      if (buyNowItem) sessionStorage.removeItem("buyNow"); else await clearCart();

      // Fire-and-forget order confirmation email
      supabase.functions.invoke("send-order-confirmation", {
        body: { orderId: order.id },
      }).catch((err) => console.error("order confirmation email failed:", err));

      setCompleted({ order, deadline });
      toast.success(t.success);
    } catch (err: any) {
      toast.error(err?.message || t.fail);
    } finally {
      setIsProcessing(false);
      setConfirmOpen(false);
    }
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setConfirmOpen(true);
  };

  if (!user) return <div className="min-h-dvh"><Navigation /><div className="text-center py-32 text-sm text-muted-foreground">{t.login_req}</div><Footer /></div>;
  if (items.length === 0 && !completed) return <div className="min-h-dvh"><Navigation /><div className="text-center py-32 text-sm text-muted-foreground">{t.cart_empty}</div><Footer /></div>;

  if (completed) {
    const ord = completed.order;
    return (
      <div className="min-h-dvh">
        <Navigation />
        <section className="py-12 md:py-20">
          <div className="container max-w-2xl">
            <h1 className="text-2xl md:text-3xl font-serif font-semibold tracking-tight mb-2">{t.placed_title}</h1>
            <p className="text-sm text-muted-foreground mb-8">{t.placed_sub_a} <strong>{deadlineHours}{language === "ja" ? "時間" : language === "zh" ? "小时" : " " + t.hours}</strong> {t.placed_sub_b}</p>

            <div className="border-2 border-foreground p-6 space-y-5 bg-card">
              <div className="flex items-center gap-2 text-xs tracking-[0.18em] uppercase font-sans font-bold"><Wallet className="h-4 w-4" /> {t.bank_info}</div>
              <div className="space-y-3 text-sm">
                <Row label={t.bank} value={settings?.bank_name} />
                <Row label={t.account} value={settings?.account_number} copyable copiedMsg={t.copied} />
                <Row label={t.holder_l} value={settings?.account_holder} />
                <Row label={t.business} value={settings?.business_name} />
                <Row label={t.depositor} value={depositor} />
                <Row label={t.order_no} value={ord.id.slice(0, 8).toUpperCase()} />
              </div>
              <div className="border-t border-border pt-4 space-y-1.5 text-sm [&>div]:gap-4 [&>div>span:last-child]:tabular-nums [&>div>span:last-child]:whitespace-nowrap">
                <div className="flex justify-between"><span className="text-muted-foreground">{t.subtotal_l}</span><span>{formatPrice(Number(ord.subtotal))}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">{t.shipping_l}</span><span>{formatPrice(Number(ord.shipping_fee))}</span></div>
                {Number(ord.discount) > 0 && <div className="flex justify-between text-primary"><span>{ct.discount}{ord.coupon_code ? ` (${ord.coupon_code})` : ""}</span><span>-{formatPrice(Number(ord.discount))}</span></div>}
                {Number(ord.points_used) > 0 && <div className="flex justify-between text-primary"><span>{t.points_used}</span><span>-{formatPrice(Number(ord.points_used))}</span></div>}
                <div className="flex justify-between font-bold text-lg pt-2 border-t border-border"><span>{t.amount_due}</span><span>{formatPrice(Number(ord.total))}</span></div>
              </div>
              <div className="flex items-start gap-2 text-xs text-muted-foreground border-t border-border pt-3">
                <Clock className="h-3.5 w-3.5 mt-0.5 shrink-0" />
                <span>{t.deadline} {new Date(completed.deadline).toLocaleString(language)}</span>
              </div>
              {settings?.instructions && <p className="text-xs text-muted-foreground border-t border-border pt-3 whitespace-pre-line">{settings.instructions}</p>}
            </div>
            <div className="mt-4"><PaymentTrustInfo /></div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6">
              <Button variant="outline" size="cta" onClick={() => navigate("/mypage")}>{t.to_orders}</Button>
              <Button size="cta" onClick={() => navigate("/products")}>{t.continue}</Button>
            </div>
          </div>
        </section>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-dvh">
      <Navigation />
      <section className="py-12 md:py-16">
        <div className="container max-w-4xl">
          <h1 className="text-2xl md:text-3xl font-serif font-semibold tracking-tight mb-2">{t.title}</h1>
          <p className="text-sm text-muted-foreground mb-8">{t.subtitle_a} <strong>{t.bank_section}</strong> · {t.subtitle_b} {deadlineHours} {t.hours}.</p>

          <form onSubmit={onSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-8">
              <div className="space-y-5">
                <h2 className="text-sm font-sans font-medium tracking-[0.15em] uppercase border-b border-border pb-3">{t.shipping_info}</h2>
                {!editingAddr && savedAddr ? (
                  <div className="space-y-3 border border-border p-4">
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-xs font-medium text-muted-foreground">{at.savedNote}</p>
                      <Button type="button" variant="outline" size="sm" className="h-auto min-h-10 rounded-none px-4" onClick={() => { setEditingAddr(true); setSaveAddr(false); }}>
                        {st.change}
                      </Button>
                    </div>
                    <AddressSummary value={address} language={language as LangKey} />
                    {currentRate ? (
                      <p className="text-xs text-muted-foreground">{t.shipping_fee}: <span className="text-foreground">{formatPrice(shippingFee)}</span> · {t.est} {currentRate.min_days}–{currentRate.max_days} {t.days}</p>
                    ) : rates.length > 0 && (
                      <p className="text-xs text-destructive">{fill(st.noShip, { country: regionName(address.country_code) })}</p>
                    )}
                  </div>
                ) : (
                  <>
                    <AddressFields
                      value={address}
                      onChange={setAddress}
                      language={language as LangKey}
                      rates={rates}
                      formatPrice={formatPrice}
                      idPrefix="co"
                      phoneNote={address.phone.trim() && address.phone.trim() === (profile?.phone || "") ? (
                        <p className="text-[11px] text-muted-foreground">{memberTexts(language).phoneFromProfile}</p>
                      ) : (
                        <label className="flex items-start gap-2 pt-1 text-[11px] leading-snug text-muted-foreground">
                          <input type="checkbox" checked={savePhone} onChange={e => setSavePhone(e.target.checked)} className="mt-0.5 h-3.5 w-3.5 accent-primary" />
                          {memberTexts(language).savePhone}
                        </label>
                      )}
                    />
                    {address.country_code && rates.length > 0 && !currentRate && (
                      <p className="text-xs text-destructive" role="alert">{fill(st.noShip, { country: regionName(address.country_code) })}</p>
                    )}
                    <label className="flex items-start gap-2.5 border border-border bg-muted/40 p-3 text-sm leading-snug cursor-pointer">
                      <input type="checkbox" checked={saveAddr} onChange={e => setSaveAddr(e.target.checked)} className="mt-0.5 h-4 w-4 shrink-0 accent-primary" />
                      <span>{at.saveAddr}</span>
                    </label>
                  </>
                )}
                <div className="space-y-1 pt-2">
                  <Label className="text-xs tracking-wider uppercase">{t.req}</Label>
                  <Textarea className="rounded-none" rows={3} value={deliveryRequest} onChange={e => setDeliveryRequest(e.target.value)} placeholder={t.req_ph} />
                </div>
              </div>

              <div className="space-y-5">
                <h2 className="text-sm font-sans font-medium tracking-[0.15em] uppercase border-b border-border pb-3">{t.bank_section}</h2>
                <PaymentTrustInfo />
                <div className="space-y-1"><Label className="text-xs tracking-wider uppercase">{t.depositor} *</Label><Input required className="rounded-none" value={depositor} onChange={e => setDepositor(e.target.value)} placeholder={t.depositor_ph} /></div>
                {settings && (
                  <div className="text-xs text-muted-foreground bg-muted/50 p-3 border border-border space-y-0.5">
                    <div>{t.deposit_to} <strong>{settings.bank_name} {settings.account_number}</strong></div>
                    <div>{t.holder} <strong>{settings.account_holder}</strong></div>
                  </div>
                )}
                <div className="space-y-1 pt-2 border-t border-border">
                  <Label htmlFor="coupon-code" className="text-xs tracking-wider uppercase">{ct.label}</Label>
                  {coupon ? (
                    <div className="flex items-center justify-between gap-2 border border-border px-3 py-2 text-sm">
                      <span className="min-w-0 truncate font-medium">{coupon.code} <span className="text-primary">-{formatPrice(couponDiscount)}</span></span>
                      <Button type="button" variant="ghost" size="sm" className="rounded-none shrink-0" onClick={() => setCoupon(null)}>{ct.remove}</Button>
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      <Input
                        id="coupon-code" className="rounded-none uppercase" value={couponInput} placeholder={ct.ph}
                        onChange={e => setCouponInput(e.target.value)}
                        onKeyDown={e => { if (e.key === "Enter") { e.preventDefault(); applyCoupon(); } }}
                      />
                      <Button type="button" variant="outline" className="rounded-none shrink-0" disabled={couponBusy || !couponInput.trim()} onClick={applyCoupon}>{ct.apply}</Button>
                    </div>
                  )}
                </div>
                {(profile?.points || 0) > 0 && (
                  <div className="space-y-1 pt-2 border-t border-border">
                    <Label className="text-xs tracking-wider uppercase">{t.points_label} {(profile?.points || 0).toLocaleString()}P)</Label>
                    <div className="flex gap-2">
                      <Input type="number" min={0} max={maxPoints} className="rounded-none" value={pointsToUse} onChange={e => setPointsToUse(Number(e.target.value) || 0)} />
                      <Button type="button" variant="outline" className="rounded-none" onClick={() => setPointsToUse(maxPoints)}>{t.use_all}</Button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div>
              <div className="sticky top-36 border border-border p-5 sm:p-6 space-y-4">
                <h2 className="text-sm font-sans font-semibold uppercase tracking-[0.06em]">{t.summary}</h2>
                <ul className="space-y-3">
                  {items.map(it => (
                    <li key={it.id} className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 text-sm">
                      <span className="min-w-0 line-clamp-2 [overflow-wrap:anywhere]">{getLocalizedProductName(it.product, language as LangKey)}</span>
                      <span className="text-right tabular-nums whitespace-nowrap">{formatPrice(it.product.price * it.quantity)}</span>
                      <span className="text-xs text-muted-foreground">×{it.quantity}</span>
                    </li>
                  ))}
                </ul>
                <dl className="border-t border-border pt-3 space-y-2 text-sm">
                  <SumRow label={t.subtotal} value={formatPrice(subtotal)} />
                  <SumRow
                    label={t.shipping_fee}
                    sub={currentRate ? `${regionName(currentRate.country_code)} · ${t.est} ${currentRate.min_days}–${currentRate.max_days} ${t.days}` : undefined}
                    value={formatPrice(shippingFee)}
                  />
                  {couponDiscount > 0 && <SumRow accent label={`${ct.discount} (${coupon?.code})`} value={`-${formatPrice(couponDiscount)}`} />}
                  {pointsApplied > 0 && <SumRow accent label={t.points} value={`-${formatPrice(pointsApplied)}`} />}
                  <SumRow total label={t.total} value={formatPrice(total)} />
                </dl>
                {currentRate && (
                  <label className="flex items-start gap-2.5 border border-border bg-muted/40 p-3 text-xs leading-relaxed cursor-pointer">
                    <input type="checkbox" checked={feeAgreed} onChange={e => setFeeAgreed(e.target.checked)} className="mt-0.5 h-4 w-4 shrink-0 accent-primary" />
                    <span>{fill(st.agree, { fee: formatPrice(shippingFee), country: regionName(currentRate.country_code) })}</span>
                  </label>
                )}
                <Button type="submit" size="cta" className="w-full flex-col gap-0.5" disabled={isProcessing || !feeAgreed} aria-busy={isProcessing}>
                  {isProcessing ? t.processing : <CtaLabel text={t.submit} />}
                </Button>
              </div>
            </div>
          </form>
        </div>
      </section>
      <Footer />

      <AlertDialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t.confirm_title}</AlertDialogTitle>
            <AlertDialogDescription asChild>
              <div className="text-sm text-foreground/80 space-y-1 pt-2">
                <div><strong>{address.full_name}</strong> · {address.phone}</div>
                <div>{address.address_line1} {address.address_line2}</div>
                <div>{address.city} {address.state} {address.postal_code}</div>
                <div>{regionName(address.country_code)}</div>
                <div className="pt-3 border-t border-border mt-3">
                  {t.total}: <strong>{formatPrice(total)}</strong> ({t.shipping_fee} {formatPrice(shippingFee)})
                </div>
              </div>
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t.edit}</AlertDialogCancel>
            <AlertDialogAction onClick={placeOrder} disabled={isProcessing}>{isProcessing ? t.processing : t.confirm}</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

/** One line of the order summary: label (with an optional note under it) and a right-aligned amount. */
const SumRow = ({ label, sub, value, accent, total }: { label: string; sub?: string; value: string; accent?: boolean; total?: boolean }) => (
  <div className={`grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-4 ${accent ? "text-primary" : ""} ${total ? "border-t border-border pt-3 mt-1 text-base font-bold" : ""}`}>
    <dt className={`min-w-0 [overflow-wrap:anywhere] ${accent || total ? "" : "text-muted-foreground"}`}>{label}</dt>
    <dd className="text-right tabular-nums whitespace-nowrap">{value}</dd>
    {sub && <dd className="col-span-2 text-xs text-muted-foreground leading-snug">{sub}</dd>}
  </div>
);

/** "Place order / Get payment info" → main action on top, the part after " / " as a smaller note. */
const CtaLabel = ({ text }: { text: string }) => {
  const [main, ...rest] = text.split(" / ");
  return (
    <>
      <span>{main}</span>
      {rest.length > 0 && <span className="text-xs font-normal opacity-85">{rest.join(" / ")}</span>}
    </>
  );
};

const Row = ({ label, value, copyable, copiedMsg }: { label: string; value?: string; copyable?: boolean; copiedMsg?: string }) => (
  <div className="flex justify-between items-center">
    <span className="text-muted-foreground">{label}</span>
    <div className="flex items-center gap-2">
      <span className="font-medium">{value || "-"}</span>
      {copyable && value && (
        <button type="button" onClick={() => { navigator.clipboard.writeText(value); toast.success(copiedMsg || "Copied"); }}
          className="text-muted-foreground hover:text-foreground"><Copy className="h-3.5 w-3.5" /></button>
      )}
    </div>
  </div>
);

export default Checkout;
