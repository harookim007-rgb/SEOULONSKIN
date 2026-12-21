// The shape every locale file in src/i18n/locales has. Each section matches one text map in
// the app (named in the comment), so a missing or extra key is a type error.
import type { translations } from "@/contexts/LanguageContext";
import type { AuthTexts } from "@/lib/authI18n";
import type { SupportText } from "@/components/support/supportTexts";
import type { Texts as ConsultTexts } from "@/lib/consultationData";
import type { HairText } from "@/lib/hairConsultData";
import type { UiKey as IngredientUiKey } from "@/lib/ingredients/i18n";

export type LocaleBundle = {
  /** LanguageContext t() keys */
  ui: Record<keyof typeof translations.en, string>;
  currencyNotice: string;
  /** src/lib/authI18n.ts */
  auth: AuthTexts;
  /** src/components/support/supportTexts.ts */
  support: SupportText;
  /** src/lib/consultationData.ts */
  consult: ConsultTexts;
  /** src/lib/hairConsultData.ts */
  hair: HairText;
  /** src/pages/Checkout.tsx */
  checkout: Record<CheckoutKey, string>;
  coupon: { label: string; ph: string; apply: string; remove: string; discount: string; applied: string; not_found: string; not_started: string; expired: string; used_up: string; min_order: string };
  /** src/lib/ingredients/i18n.ts */
  ingredients: Record<IngredientUiKey, string>;
  purposes: Record<string, string>;
  /** src/lib/productI18n.ts */
  benefits: Record<string, string>;
  product: { new: string; buyNow: string; viewProduct: string; keyBenefits: string; related: string; outOfStock: string };
  /** src/components/Hero.tsx */
  hero: { titles: string[]; subtitles: string[] };
  /** small maps, one per component */
  consultAdd: { add: string; added: string };
  reviewPhoto: { attach: string; max: (n: number) => string; login: string; fail: string };
  siteGate: { title: string; desc: string };
  popup: { close: string; day: string; week: string };
  reviewReminder: { title: string; body: (name: string, more: number) => string; cta: string; close: string };
  paymentTrust: string;
  loginDesc: string;
  loginEmail: string;
  navJoin: string;
  wishlist: { login: string; added: string; removed: string };
  cart: { login: string; added: string; fail: string };
  supportHint: string;
  supportAttach: { attach: string; max: string; uploadFail: string };
  myReview: { write: string; notice: string; title: string; content: string; submit: string; done: string; success: string; dup: string; fail: string; rating: string; waiting: (n: number) => string };
  myPage: { points: string; reorder: string; deadline: string; expired: string; expireH: string; expireM: string; autoCancelled: string; reorderToast: (n: number) => string; subtotal: string; shipping: string; statusPending: string; statusConfirmed: string; statusShipping: string; statusDelivered: string; statusCancelled: string };
  myDates: { all: string; m1: string; m3: string; m6: string; y1: string; from: string; to: string; none: string };
  contact: { type: string; order: string; noOrder: string; product: string; allProducts: string; name: string; emailTitle: string; emailNote: string; chatTitle: string; chatNote: string; chatBtn: string; pickType: string };
  ranking: { title: string; sold: string; no_data: string; period_week: string; period_month: string };
  productsAll: string;
  productsCount: string;
  productAdded: { title: string; msg: string; checkout: string; keep: string };
  reviewAfterDelivery: string;
  /** Language picker */
  picker: { title: string; current: string; close: string };
};

export type CheckoutKey =
  | "title" | "subtitle_a" | "subtitle_b" | "hours" | "shipping_info" | "recipient" | "phone"
  | "country" | "country_ph" | "address" | "address_ph" | "detail" | "detail_ph" | "city" | "state"
  | "postal" | "req" | "req_ph" | "bank_section" | "depositor" | "depositor_ph" | "deposit_to" | "holder"
  | "points_label" | "use_all" | "summary" | "subtotal" | "shipping_fee" | "est" | "days" | "points"
  | "total" | "processing" | "submit" | "confirm_title" | "edit" | "confirm" | "login_req" | "cart_empty"
  | "err_country" | "err_required" | "placed_title" | "placed_sub_a" | "placed_sub_b" | "bank_info"
  | "bank" | "account" | "holder_l" | "business" | "order_no" | "subtotal_l" | "shipping_l"
  | "points_used" | "amount_due" | "deadline" | "to_orders" | "continue" | "copied" | "success" | "fail";
