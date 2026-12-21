import { PRODUCT_GRID } from "@/lib/productGrid";
import { localeOf } from "@/i18n/languages";
import { fromLocales } from "@/i18n/locales";
import { useState, useEffect } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useParams, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { useCart } from "@/hooks/useCart";
import { useWishlist } from "@/hooks/useWishlist";
import { useSiteSettings } from "@/hooks/useSiteSettings";
import { useLanguage } from "@/contexts/LanguageContext";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import ProductView from "@/components/ProductView";
import ProductTabs from "@/components/ProductTabs";
import IngredientAnalysis from "@/components/IngredientAnalysis";
import { ingredientUi } from "@/lib/ingredients/i18n";
import { readProductIngredients } from "@/lib/ingredients/analyze";
import { previewSample } from "@/lib/skinMatchSamples";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";

import { Star } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { containsHangul, getLocalizedProductName, productUi, SUPPORTED_PRODUCT_LANGUAGES } from "@/lib/productI18n";
import { requireLogin } from "@/components/LoginDialog";
import {
  cafe24BuyUrlOf,
  isCafe24Checkout,
  loadCafe24Settings,
  startCafe24Checkout,
} from "@/lib/cafe24";

const ADDED_I18N: Record<string, { title: string; msg: string; checkout: string; keep: string }> = {
  en: { title: "Added to cart", msg: "This product has been added to your cart.", checkout: "Checkout now", keep: "Continue shopping" },
  es: { title: "Añadido al carrito", msg: "El producto se ha añadido al carrito.", checkout: "Pagar ahora", keep: "Seguir comprando" },
  de: { title: "Zum Warenkorb hinzugefügt", msg: "Das Produkt wurde in den Warenkorb gelegt.", checkout: "Jetzt bezahlen", keep: "Weiter einkaufen" },
  fr: { title: "Ajouté au panier", msg: "Le produit a été ajouté au panier.", checkout: "Payer maintenant", keep: "Continuer les achats" },
  pt: { title: "Adicionado ao carrinho", msg: "O produto foi adicionado ao carrinho.", checkout: "Finalizar compra", keep: "Continuar comprando" },
  ja: { title: "カートに追加しました", msg: "この商品がカートに追加されました。", checkout: "今すぐ購入", keep: "買い物を続ける" },
  zh: { title: "已加入购物车", msg: "该商品已加入购物车。", checkout: "立即购买", keep: "继续购物" },
  ...fromLocales("productAdded"),
};

const ProductDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addToCart, adding } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { allowReviews } = useSiteSettings();
  const { t, language } = useLanguage();
  const queryClient = useQueryClient();
  const [filterRating, setFilterRating] = useState(0);
  const [addedOpen, setAddedOpen] = useState(false);
  const AD = ADDED_I18N[language] || ADDED_I18N.en;

  // The product usually is already in a cached list (the card that was clicked): show it at
  // once instead of a loading screen, and fill in the rest when the full row arrives.
  const fromLists = () => {
    for (const [, list] of queryClient.getQueriesData<any>({ queryKey: ["products"] })) {
      const arr = Array.isArray(list) ? list : Array.isArray(list?.items) ? list.items : null;
      const hit = arr?.find((p: any) => p?.slug === slug && "description" in p);
      if (hit) {
        const cats = queryClient.getQueryData<any[]>(["categories"]) || [];
        return { ...hit, categories: cats.find(c => c.id === hit.category_id) || null };
      }
    }
    return undefined;
  };
  const { data: product, isPending } = useQuery({
    queryKey: ["product", slug],
    queryFn: async () => {
      const { data } = await supabase.from("products").select("*, categories(*)").eq("slug", slug).maybeSingle();
      return data ?? null;
    },
    placeholderData: fromLists,
    staleTime: 30_000,
    gcTime: 30 * 60_000,
  });
  const productId: string | undefined = product?.id;
  const relatedIds: string[] = product?.related_product_ids || [];
  const { data: related = [] } = useQuery({
    queryKey: ["products", "related", relatedIds.join(",")],
    queryFn: async () => {
      const { data } = await supabase.from("products").select("*").in("id", relatedIds).eq("is_active", true);
      return data || [];
    },
    enabled: relatedIds.length > 0,
    staleTime: 60_000,
  });
  const { data: reviews = [] } = useQuery({
    queryKey: ["reviews", productId],
    queryFn: async () => {
      const { data } = await supabase
        .from("reviews")
        .select("*, profiles(display_name)")
        .eq("product_id", productId!)
        .order("created_at", { ascending: false });
      return data || [];
    },
    enabled: !!productId,
    staleTime: 30_000,
  });

  useEffect(() => {
    // Realtime sync: refetch when this product is updated by admin
    const ch = supabase
      .channel(`product-${slug}`)
      .on("postgres_changes", { event: "UPDATE", schema: "public", table: "products" }, (payload: any) => {
        if (payload.new?.slug === slug || payload.old?.slug === slug) queryClient.invalidateQueries({ queryKey: ["product", slug] });
      })
      .subscribe();
    return () => { supabase.removeChannel(ch); };
  }, [slug, queryClient]);

  const filteredReviews = filterRating > 0 ? reviews.filter(r => r.rating === filterRating) : reviews;
  const dateFmt = localeOf(language);

  // Only reached when the product is not in any list yet (e.g. a shared link): a quiet skeleton
  // in the page's own layout rather than a "Loading..." screen.
  if (isPending && !product) return (
    <div className="min-h-dvh">
      <Navigation />
      <section className="py-8 md:py-16 px-4 md:px-6 lg:px-8">
        <div className="container max-w-6xl grid md:grid-cols-2 gap-8 md:gap-16">
          <div className="aspect-square bg-muted/50 animate-pulse" />
          <div className="space-y-4 md:py-8">
            <div className="h-3 w-24 bg-muted animate-pulse" />
            <div className="h-8 w-3/4 bg-muted animate-pulse" />
            <div className="h-6 w-32 bg-muted animate-pulse" />
          </div>
        </div>
      </section>
    </div>
  );
  if (!product) return <div className="min-h-dvh"><Navigation /><div className="flex items-center justify-center py-32 text-sm text-muted-foreground">{t("pd_not_found")}</div></div>;

  // Preview deployments only: ?sample=1|2 shows a sample ingredient list to check Skin Match.
  const sample = previewSample();
  const shown: typeof product = sample ? { ...product, ingredients: { list: sample } } as any : product;
  const pdName = getLocalizedProductName(product, language) || product.name;
  const ix = ingredientUi(language);
  const hasIngredients = readProductIngredients((shown as any).ingredients).list.length > 0;
  const pdDesc = (product.translations?.[language]?.description || product.description || `${pdName} — SEOUL ON SKIN K-Beauty`).toString().replace(/<[^>]*>/g, "").slice(0, 158);
  const pdImage = product.image_url || product.thumbnail_url || undefined;
  const pdJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: pdName,
    image: pdImage ? [pdImage] : undefined,
    description: pdDesc,
    brand: product.brand ? { "@type": "Brand", name: product.brand } : undefined,
    offers: {
      "@type": "Offer",
      priceCurrency: "USD",
      price: product.price,
      availability: (product.stock ?? 1) > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      url: `https://www.seoulonskin.shop/products/${product.slug}`,
    },
  };
  return (
    <div className="min-h-dvh">
      <SEO
        title={`${pdName} | SEOUL ON SKIN`.slice(0, 60)}
        description={pdDesc}
        path={`/products/${product.slug}`}
        image={pdImage}
        type="product"
        jsonLd={pdJsonLd}
      />
      <Navigation />
      <section className="py-8 md:py-16 px-4 md:px-6 lg:px-8">
        <div className="container max-w-6xl">
          {sample && (
            <p className="mb-4 border border-amber-300 bg-amber-50 px-3 py-2 text-xs text-amber-900">
              미리보기 전용 샘플 성분입니다 (실제 상품 성분 아님 · 실제 사이트에는 보이지 않음).
            </p>
          )}
          <ProductView
            product={shown}
            isAddingToCart={adding}
            onAddToCart={async (qty) => {
              const ok = await addToCart(product.id, qty, { silent: true });
              if (ok) setAddedOpen(true);
            }}

            onBuyNow={async (qty) => {
              if (!requireLogin(!!user)) return;
              const cafe24 = await loadCafe24Settings();
              if (isCafe24Checkout(cafe24, product)) {
                startCafe24Checkout({
                  buyUrl: cafe24BuyUrlOf(product),
                  productName: getLocalizedProductName(product, language),
                  quantity: qty,
                });
                return;
              }
              sessionStorage.setItem("buyNow", JSON.stringify({
                product_id: product.id,
                product_name: getLocalizedProductName(product, language),
                product_image: product.image_url,
                product_brand: product.brand,
                product_translations: product.translations,
                price: product.price,
                stock: product.stock,
                quantity: qty,
              }));
              navigate("/checkout?buyNow=1");
            }}
            onToggleWishlist={() => toggleWishlist(product.id)}
            isWishlisted={isWishlisted(product.id)}
            part="summary"
          />

          <div className="mt-12 md:mt-16">
            <ProductTabs tabs={[
              { id: "pd-details", label: ix("tabDetails") },
              ...(hasIngredients ? [{ id: "pd-ingredients", label: ix("tabIngredients") }] : []),
              ...(allowReviews ? [{ id: "pd-reviews", label: `${ix("tabReviews")} ${reviews.length}` }] : []),
            ]} />
          </div>

          <div id="pd-details" className="pt-10 md:pt-14">
            <ProductView product={shown} part="details" />
          </div>

          {hasIngredients && (
            <div id="pd-ingredients" className="mx-auto mt-16 md:mt-24 max-w-3xl">
              <IngredientAnalysis value={(shown as any).ingredients} />
            </div>
          )}

          {/* Related products */}
          {related.length > 0 && (
            <div className="mt-20 md:mt-28">
              <div className="border-b border-border pb-4 mb-8">
                <h2 className="text-xl md:text-2xl font-serif font-semibold tracking-tight">{productUi(language).related}</h2>
              </div>
              <div className={PRODUCT_GRID}>
                {related.map((r) => <ProductCard key={r.id} product={r} />)}
              </div>
            </div>
          )}


          {/* Reviews */}
          {allowReviews && <div id="pd-reviews" className="mt-20 md:mt-28 space-y-8">
            <div className="border-b border-border pb-4">
              <h2 className="text-xl md:text-2xl font-serif font-semibold tracking-tight">{t("pd_review_section")} ({reviews.length})</h2>
            </div>

            <div className="flex gap-2 flex-wrap">
              {[0,5,4,3,2,1].map(r => (
                <button
                  key={r}
                  onClick={() => setFilterRating(r)}
                  className={`text-xs font-sans tracking-wider uppercase px-4 py-2 border transition-colors ${
                    filterRating === r ? "bg-foreground text-background border-foreground" : "border-border text-muted-foreground"
                  }`}
                >
                  {r === 0 ? t("pd_all") : `${r}★`}
                </button>
              ))}
            </div>


            <div className="p-4 border border-border bg-muted/30 text-xs text-muted-foreground text-center">
              {({
                en: "Reviews can only be written from My Page after your order is delivered.",
                es: "Las reseñas solo se pueden escribir desde Mi Página después de la entrega.",
                de: "Bewertungen können nur nach Lieferung über Mein Konto verfasst werden.",
                fr: "Les avis ne peuvent être rédigés que depuis Mon Compte après la livraison.",
                pt: "As avaliações só podem ser escritas em Minha Conta após a entrega.",
                ja: "レビューは配送完了後、マイページから作成できます。",
                zh: "商品送达后，可在“我的页面”中撰写评价。",
                ...fromLocales("reviewAfterDelivery"),
              } as Record<string, string>)[language] || "Reviews can only be written from My Page after your order is delivered."}
            </div>

            <div className="space-y-0">
              {filteredReviews.map(review => (
                <div key={review.id} className="py-6 border-b border-border">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="flex">{[1,2,3,4,5].map(s => (
                      <Star key={s} className={`h-3.5 w-3.5 ${s <= review.rating ? "fill-accent text-accent" : "text-border"}`} />
                    ))}</div>
                    <span className="text-xs text-muted-foreground">{review.profiles?.display_name || t("pd_anonymous")}</span>
                    <span className="text-xs text-muted-foreground/60">{new Date(review.created_at).toLocaleDateString(dateFmt)}</span>
                  </div>
                  {review.title && <h4 className="text-sm font-medium mb-1">{review.title}</h4>}
                  {review.content && <p className="text-sm text-muted-foreground font-light whitespace-pre-line">{review.content}</p>}
                  {Array.isArray(review.image_urls) && review.image_urls.length > 0 && (
                    <div className="flex gap-2 mt-3 flex-wrap">
                      {review.image_urls.map((u: string, i: number) => (
                        <a key={i} href={u} target="_blank" rel="noreferrer" className="block w-24 h-24 border border-border">
                          <img src={u} alt="review" loading="lazy" className="w-full h-full object-cover" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              {filteredReviews.length === 0 && <p className="text-center text-muted-foreground py-12 text-sm">{t("pd_no_reviews")}</p>}
            </div>
          </div>}
        </div>
      </section>

      <Dialog open={addedOpen} onOpenChange={setAddedOpen}>
        <DialogContent className="max-w-sm rounded-none">
          <DialogHeader>
            <DialogTitle className="font-serif font-semibold tracking-tight text-lg">{AD.title}</DialogTitle>
            <DialogDescription className="text-sm text-muted-foreground pt-1">{AD.msg}</DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
            <Button
              variant="outline"
              className="h-auto min-h-12 min-w-0 whitespace-normal rounded-none px-3 py-3 text-xs leading-snug tracking-[0.1em] uppercase"
              onClick={() => setAddedOpen(false)}
            >
              {AD.keep}
            </Button>
            <Button
              className="h-auto min-h-12 min-w-0 whitespace-normal rounded-none px-3 py-3 text-xs leading-snug tracking-[0.1em] uppercase"
              onClick={() => { setAddedOpen(false); navigate("/checkout"); }}
            >
              {AD.checkout}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <Footer />
    </div>

  );
};

export default ProductDetail;
