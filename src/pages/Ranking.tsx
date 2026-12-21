import { useEffect, useMemo, useState } from "react";
import { fromLocales } from "@/i18n/locales";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useProductQuery } from "@/hooks/useStoreData";
import Navigation from "@/components/Navigation";
import { PageBlocks } from "@/components/home/HomeBlocks";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import { useLanguage, type Language } from "@/contexts/LanguageContext";
import { getLocalizedBrand, getLocalizedProductName } from "@/lib/productI18n";

const I18N: Record<Language, Record<string, string>> = {
  en: { title: "Ranking", sold: "sold", no_data: "Not enough orders yet for this ranking.", period_week: "Weekly", period_month: "Monthly" },
  es: { title: "Ranking", sold: "vendidos", no_data: "Aún no hay pedidos suficientes para este ranking.", period_week: "Semanal", period_month: "Mensual" },
  de: { title: "Ranking", sold: "verkauft", no_data: "Noch nicht genug Bestellungen für dieses Ranking.", period_week: "Wöchentlich", period_month: "Monatlich" },
  fr: { title: "Classement", sold: "vendus", no_data: "Pas encore assez de commandes pour ce classement.", period_week: "Hebdomadaire", period_month: "Mensuel" },
  pt: { title: "Ranking", sold: "vendidos", no_data: "Ainda não há pedidos suficientes para este ranking.", period_week: "Semanal", period_month: "Mensal" },
  ja: { title: "ランキング", sold: "個販売", no_data: "このランキングを作成するための注文がまだ不足しています。", period_week: "週間", period_month: "月間" },
  zh: { title: "排行榜", sold: "件已售", no_data: "订单数量还不足以生成该排行榜。", period_week: "周榜", period_month: "月榜" },
  ...fromLocales("ranking"),
};

const useRankI18n = () => {
  const { language } = useLanguage();
  const dict = I18N[language] || I18N.en;
  return (k: string) => dict[k] || I18N.en[k] || k;
};

type Period = "week" | "month";
const PERIOD_DAYS: Record<Period, number> = { week: 7, month: 30 };

type Product = {
  id: string;
  name: string;
  slug: string;
  brand: string | null;
  price: number;
  original_price: number | null;
  image_url: string | null;
  thumbnail_url: string | null;
  is_active: boolean;
  manual_rank: number | null;
  translations?: any;
};

// Rows 4 and down: a big plain number, the picture and the details.
const RankingRow = ({ product, rank, salesCount, soldLabel }: { product: Product; rank: number; salesCount: number; soldLabel: string }) => {
  const { language, formatPrice } = useLanguage();
  const name = getLocalizedProductName(product, language);
  const brand = getLocalizedBrand(product, language);
  const img = product.thumbnail_url || product.image_url || "/placeholder.svg";
  const off = discountOf(product);
  return (
    <Link to={`/products/${product.slug}`} className="group flex items-center gap-4 md:gap-6 py-4 md:py-5 border-b border-border/70 last:border-b-0">
      <span className="w-8 md:w-10 shrink-0 text-center font-sans text-xl md:text-2xl font-bold tabular-nums text-foreground/80">{rank}</span>
      <div className="h-20 w-20 md:h-24 md:w-24 shrink-0 overflow-hidden rounded-md bg-muted/40">
        <img src={img} alt={name} className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105" loading="lazy" />
      </div>
      <div className="flex-1 min-w-0">
        {brand && <div className="mb-1 truncate font-sans text-[11px] md:text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">{brand}</div>}
        <div className="font-sans text-sm md:text-base font-medium leading-snug line-clamp-2 group-hover:underline underline-offset-4">{name}</div>
        <div className="mt-1.5 flex items-baseline gap-2 font-sans text-sm md:text-base">
          {off > 0 && <span className="font-bold text-primary">{off}%</span>}
          <span className="font-bold">{formatPrice(Number(product.price))}</span>
          {off > 0 && <span className="text-xs text-muted-foreground line-through">{formatPrice(Number(product.original_price))}</span>}
        </div>
      </div>
      {salesCount > 0 && (
        <div className="hidden sm:block shrink-0 text-right font-sans">
          <div className="text-base md:text-lg font-bold tabular-nums">{salesCount.toLocaleString()}</div>
          <div className="text-[11px] uppercase tracking-wider text-muted-foreground">{soldLabel}</div>
        </div>
      )}
    </Link>
  );
};

// TOP 1-3: tall cards with the picture first and the rank as a badge on it.
const PodiumCard = ({ product, rank, salesCount, soldLabel }: { product: Product; rank: number; salesCount: number; soldLabel: string }) => {
  const { language, formatPrice } = useLanguage();
  const name = getLocalizedProductName(product, language);
  const brand = getLocalizedBrand(product, language);
  const img = product.thumbnail_url || product.image_url || "/placeholder.svg";
  const off = discountOf(product);
  return (
    <Link to={`/products/${product.slug}`} className={`group block ${rank === 1 ? "col-span-2 md:col-span-1" : ""}`}>
      <div className={`relative aspect-square overflow-hidden rounded-lg bg-muted/40 ring-1 ${rank === 1 ? "ring-amber-400/70" : "ring-border"}`}>
        <img src={img} alt={name} className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105" loading={rank === 1 ? "eager" : "lazy"} />
        <span className={`absolute left-0 top-0 flex h-11 w-11 md:h-14 md:w-14 items-center justify-center rounded-br-lg font-sans text-lg md:text-2xl font-bold ${rank === 1 ? "bg-foreground text-amber-300" : "bg-foreground/85 text-background"}`}>{rank}</span>
      </div>
      <div className="pt-3 md:pt-4 font-sans">
        {brand && <div className="mb-1 truncate text-[11px] md:text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground">{brand}</div>}
        <div className="text-sm md:text-base font-medium leading-snug line-clamp-2 group-hover:underline underline-offset-4">{name}</div>
        <div className="mt-1.5 flex items-baseline gap-2 text-sm md:text-base">
          {off > 0 && <span className="font-bold text-primary">{off}%</span>}
          <span className="font-bold">{formatPrice(Number(product.price))}</span>
          {off > 0 && <span className="text-xs text-muted-foreground line-through">{formatPrice(Number(product.original_price))}</span>}
        </div>
        {salesCount > 0 && <div className="mt-1 text-xs text-muted-foreground tabular-nums">{salesCount.toLocaleString()} {soldLabel}</div>}
      </div>
    </Link>
  );
};

const discountOf = (p: Product) =>
  p.original_price && Number(p.original_price) > Number(p.price) ? Math.round((1 - Number(p.price) / Number(p.original_price)) * 100) : 0;

type RankItem = { product: Product; salesCount: number };

const Ranking = () => {
  const tr = useRankI18n();
  const [period, setPeriod] = useState<Period>("week");
  const periods: Period[] = ["week", "month"];

  // Cached per period: switching Weekly / Monthly keeps the current list on screen (dimmed)
  // until the other one is ready, and coming back shows it at once.
  const { data, isFetching, isPlaceholderData } = useProductQuery<RankItem[]>(["ranking", period], async () => {
    // 1. Top selling
    const { data: salesResp } = await supabase.functions.invoke("top-selling-products", {
      body: { p_skin_type: null, p_days: PERIOD_DAYS[period], p_limit: 100 },
    });
    const salesArr = (((salesResp as any)?.data ?? []) as any[]) || [];
    // 2. Manually pinned products (always shown)
    const { data: pinnedData } = await supabase
      .from("products")
      .select("id,name,slug,brand,price,original_price,image_url,thumbnail_url,is_active,manual_rank,translations")
      .eq("is_active", true)
      .not("manual_rank", "is", null)
      .order("manual_rank", { ascending: true });

    const salesIds = salesArr.map((r) => r.product_id);
    const salesMap: Record<string, number> = {};
    salesArr.forEach((r) => (salesMap[r.product_id] = Number(r.sales_count)));

    let salesProducts: Product[] = [];
    if (salesIds.length) {
      const { data } = await supabase
        .from("products")
        .select("id,name,slug,brand,price,original_price,image_url,thumbnail_url,is_active,manual_rank,translations")
        .in("id", salesIds)
        .eq("is_active", true);
      salesProducts = (data || []) as Product[];
    }

    const byId: Record<string, Product> = {};
    (pinnedData || []).forEach((p: any) => (byId[p.id] = p));
    salesProducts.forEach((p) => { if (!byId[p.id]) byId[p.id] = p; });

    const pinned = (pinnedData || []) as Product[];
    const pinnedIds = new Set(pinned.map((p) => p.id));
    const pinnedItems: RankItem[] = pinned.map((p) => ({ product: p, salesCount: salesMap[p.id] || 0 }));
    const salesItems: RankItem[] = salesArr
      .filter((r) => byId[r.product_id] && !pinnedIds.has(r.product_id))
      .map((r) => ({ product: byId[r.product_id], salesCount: Number(r.sales_count) }));
    return [...pinnedItems, ...salesItems].slice(0, 30);
  });
  const items = data || [];
  const loading = data === undefined;
  const refining = isFetching && isPlaceholderData;

  const visible = useMemo(() => items.map((it, i) => ({ ...it, rank: i + 1 })), [items]);

  return (
    <div className="min-h-dvh" data-ranking-page="sales-only">
      <SEO
        title="Best-Selling K-Beauty Ranking | SEOUL ON SKIN"
        description="See the top-selling and trending Korean beauty products at SEOUL ON SKIN, updated weekly and monthly."
        path="/ranking"
      />
      <Navigation />
      <PageBlocks page="ranking" part="top" />
      <section className="py-8 md:py-16 px-3 md:px-6 lg:px-8">
        <div className="container max-w-5xl">
          <div className="mb-8 md:mb-10 text-center">
            <h1 className="text-3xl md:text-5xl font-serif font-semibold tracking-tight">{tr("title")}</h1>
            <p className="mt-3 text-xs md:text-sm font-sans font-medium uppercase tracking-[0.25em] text-muted-foreground">Popular Product</p>
          </div>

          <div className="mb-8 md:mb-10 flex justify-center border-b border-border">
            {periods.map((p) => (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                className={`relative px-2 min-[360px]:px-3 min-[400px]:px-6 md:px-10 py-3 font-sans text-xs min-[360px]:text-[13px] min-[400px]:text-sm md:text-[15px] font-semibold uppercase tracking-[0.04em] min-[360px]:tracking-[0.08em] transition-colors ${period === p ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}
              >
                {tr(`period_${p}`)}
                <span className={`absolute inset-x-0 -bottom-px h-[2px] bg-foreground transition-transform duration-300 ${period === p ? "scale-x-100" : "scale-x-0"}`} />
              </button>
            ))}
          </div>

          {loading ? (
            <div className="space-y-10">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                {[0, 1, 2].map(i => <div key={i} className={`aspect-square rounded-lg bg-muted animate-pulse ${i === 0 ? "col-span-2 md:col-span-1" : ""}`} />)}
              </div>
              {[...Array(4)].map((_, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="h-6 w-8 bg-muted animate-pulse" />
                  <div className="h-20 w-20 rounded-md bg-muted animate-pulse" />
                  <div className="flex-1 space-y-2"><div className="h-3 w-1/3 bg-muted animate-pulse" /><div className="h-3 w-2/3 bg-muted animate-pulse" /></div>
                </div>
              ))}
            </div>
          ) : visible.length === 0 ? (
            <div className="py-20 text-center text-muted-foreground text-sm">{tr("no_data")}</div>
          ) : (
            <div className={`transition-opacity duration-200 ${refining ? "opacity-60" : "opacity-100"}`}>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-8 md:gap-6">
                {visible.slice(0, 3).map((r) => (
                  <PodiumCard key={r.product.id} rank={r.rank} salesCount={r.salesCount} product={r.product} soldLabel={tr("sold")} />
                ))}
              </div>
              {visible.length > 3 && (
                <div className="mt-10 md:mt-14 border-t-2 border-foreground">
                  {visible.slice(3).map((r) => (
                    <RankingRow key={r.product.id} rank={r.rank} salesCount={r.salesCount} product={r.product} soldLabel={tr("sold")} />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>
      <PageBlocks page="ranking" part="bottom" />
      <Footer />
    </div>
  );
};

export default Ranking;
