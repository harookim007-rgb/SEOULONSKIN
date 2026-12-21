import { useState, useEffect, useMemo } from "react";
import { fromLocales } from "@/i18n/locales";
import { useSearchParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import Navigation from "@/components/Navigation";
import { PageBlocks } from "@/components/home/HomeBlocks";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import SEO from "@/components/SEO";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { localizeCategory } from "@/lib/categoryI18n";
import { categoryIdsFor, childCategories, topCategories } from "@/lib/categoryTree";
import { PRODUCT_GRID } from "@/lib/productGrid";
import { useCategories, useProductQuery } from "@/hooks/useStoreData";

const SUB_ALL: Record<string, string> = { en: "All", es: "Todo", de: "Alle", fr: "Tout", pt: "Tudo", ja: "すべて", zh: "全部", ...fromLocales("productsAll") };
const COUNT_LABEL: Record<string, string> = { en: "products", es: "productos", de: "Produkte", fr: "produits", pt: "produtos", ja: "件の商品", zh: "件商品", ...fromLocales("productsCount") };
import { getLocalizedBrand, getLocalizedProductName } from "@/lib/productI18n";

const Products = () => {
  const { t, language } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get("q") || "");
  const [category, setCategory] = useState(searchParams.get("category") || "all");
  const [sort, setSort] = useState(searchParams.get("sort") || "popular");
  const saleOnly = searchParams.get("sale") === "1";
  // Follow links that change ?category= / ?sort= while this page is already open (e.g. a menu link).
  const urlCategory = searchParams.get("category") || "all";
  const urlSort = searchParams.get("sort") || "popular";
  useEffect(() => { setCategory(urlCategory); }, [urlCategory]);
  useEffect(() => { setSort(urlSort); }, [urlSort]);

  // Categories and product lists are cached: coming back to this page, or switching between
  // tabs already seen, shows the products at once; a new tab keeps the current grid (dimmed)
  // until its products arrive instead of flashing a skeleton.
  const categories: any[] = useCategories().data || [];
  const needsCategories = category !== "all";
  const { data: rawProducts, isFetching, isPlaceholderData } = useProductQuery(
    ["list", category, sort, needsCategories ? categories.length : 0],
    async () => {
      let query = supabase.from("products").select("*").eq("is_active", true);
      if (category !== "all") {
        // A top category also shows the products filed under its subcategories.
        const ids = categoryIdsFor(categories, category);
        if (ids.length) query = query.in("category_id", ids);
      }
      // Popular = the admin ranking (랭킹 관리) first, then the most reviewed.
      if (sort === "popular") query = query.order("manual_rank", { ascending: true, nullsFirst: false }).order("review_count", { ascending: false });
      else if (sort === "newest") query = query.order("created_at", { ascending: false });
      else if (sort === "price-low") query = query.order("price", { ascending: true });
      else if (sort === "price-high") query = query.order("price", { ascending: false });
      else if (sort === "rating") query = query.order("rating", { ascending: false });
      const { data } = await query;
      return data || [];
    },
    !needsCategories || categories.length > 0,
  );
  const isLoading = rawProducts === undefined;
  const isRefining = isFetching && isPlaceholderData;
  const products = useMemo(() => {
    let list: any[] = rawProducts || [];
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter((p: any) => [
        getLocalizedProductName(p, language),
        getLocalizedBrand(p, language),
        p.name,
        p.brand,
      ].some((v) => String(v || "").toLowerCase().includes(q)));
    }
    if (saleOnly) list = list.filter((p: any) => p.original_price && Number(p.original_price) > Number(p.price));
    return list;
  }, [rawProducts, search, saleOnly, language]);

  const activeTop = useMemo(() => {
    const cat = categories.find(c => c.slug === category);
    if (!cat) return null;
    return cat.parent_id ? categories.find(c => c.id === cat.parent_id) || null : cat;
  }, [categories, category]);
  const subCategories = activeTop ? childCategories(categories, activeTop.id) : [];
  const showTop = category === "all" && sort === "popular" && !search.trim() && !saleOnly && products.length > 3;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchParams(prev => { prev.set("q", search); return prev; });
  };

  return (
    <div className="min-h-dvh">
      <SEO
        title="Shop All K-Beauty Products | SEOUL ON SKIN"
        description="Browse SEOUL ON SKIN's curated Korean beauty catalog — skincare, makeup, body and hair essentials with worldwide shipping."
        path="/products"
      />
      <Navigation />
      <PageBlocks page="products" part="top" />
      <section className="py-8 md:py-16 px-3 md:px-6 lg:px-8">
        <div className="container">
          {/* Header: title, then the category tabs underlined like a shop menu */}
          <div className="mb-6 md:mb-8 text-center">
            <h1 className="text-3xl md:text-5xl font-serif font-semibold tracking-tight">{t("products_title")}</h1>
          </div>

          <nav className="border-b border-border mb-4 md:mb-5">
            <div className="flex justify-start md:justify-center gap-6 md:gap-10 overflow-x-auto scrollbar-hide -mx-1 px-1">
              {[{ id: "all", slug: "all", label: t("products_all") }, ...topCategories(categories).map(c => ({ id: c.id, slug: c.slug, label: localizeCategory(c, t as any, language) }))].map(c => {
                const active = c.slug === "all" ? category === "all" : category === c.slug || activeTop?.id === c.id;
                return (
                  <button
                    key={c.id}
                    onClick={() => setCategory(c.slug)}
                    className={`relative shrink-0 whitespace-nowrap py-3 md:py-4 text-[13px] md:text-[15px] font-sans font-semibold uppercase tracking-[0.08em] transition-colors ${active ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}
                  >
                    {c.label}
                    <span className={`absolute inset-x-0 -bottom-px h-[2px] bg-foreground transition-transform duration-300 origin-center ${active ? "scale-x-100" : "scale-x-0"}`} />
                  </button>
                );
              })}
            </div>
          </nav>

          {/* Subcategories of the chosen top category */}
          {activeTop && subCategories.length > 0 && (
            <div className="flex md:justify-center gap-2 overflow-x-auto pb-4 md:pb-5 -mx-1 px-1 scrollbar-hide">
              {[{ id: "top", slug: activeTop.slug, label: SUB_ALL[language] || SUB_ALL.en }, ...subCategories.map(c => ({ id: c.id, slug: c.slug, label: localizeCategory(c, t as any, language) }))].map(c => (
                <button
                  key={c.id}
                  onClick={() => setCategory(c.slug)}
                  className={`shrink-0 whitespace-nowrap rounded-full border px-4 py-1.5 text-xs md:text-sm font-sans transition-colors min-h-[34px] ${category === c.slug ? "border-foreground bg-foreground text-background font-semibold" : "border-border text-muted-foreground hover:border-foreground hover:text-foreground"}`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          )}

          {/* Toolbar: count on the left, search and sort on the right */}
          <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3 mb-6 md:mb-8">
            <p className="text-xs md:text-sm font-sans text-muted-foreground">
              {isLoading ? "\u00a0" : <><span className="font-semibold text-foreground tabular-nums">{products.length}</span> {COUNT_LABEL[language] || COUNT_LABEL.en}</>}
            </p>
            <div className="flex items-center gap-2">
              <form onSubmit={handleSearch} className="relative flex-1 sm:w-64 sm:flex-none">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder={t("products_search")} aria-label={t("products_search_btn")} className="h-10 pl-9 rounded-full border-border bg-muted/40 text-sm focus-visible:bg-background" value={search}
                  onChange={e => setSearch(e.target.value)} />
              </form>
              <Select value={sort} onValueChange={setSort}>
                <SelectTrigger className="h-10 w-[140px] md:w-[160px] rounded-full text-xs md:text-sm"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="popular">{t("products_popular")}</SelectItem>
                  <SelectItem value="newest">{t("products_newest")}</SelectItem>
                  <SelectItem value="price-low">{t("products_price_low")}</SelectItem>
                  <SelectItem value="price-high">{t("products_price_high")}</SelectItem>
                  <SelectItem value="rating">{t("products_rating")}</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Grid */}
          {isLoading ? (
            <div className={PRODUCT_GRID}>
              {[...Array(10)].map((_, i) => (
                <div key={i}>
                  <div className="aspect-[3/4] bg-muted animate-pulse mb-4" />
                  <div className="h-3 bg-muted animate-pulse w-2/3 mb-2" />
                  <div className="h-3 bg-muted animate-pulse w-1/3" />
                </div>
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-20 text-muted-foreground text-sm">{t("products_no_results")}</div>
          ) : (
            <div className={`space-y-10 md:space-y-14 transition-opacity duration-200 ${isRefining ? "opacity-60" : "opacity-100"}`}>
              {/* The Ranking view (all products, popular order) shows its top 3 larger and framed. */}
              {showTop && (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-3 gap-y-6 sm:gap-6 md:gap-8 pt-3 max-w-5xl">
                  {products.slice(0, 3).map((product, i) => (
                  // On phones TOP 1 takes the full row, TOP 2 and 3 share the next one.
                  <div key={product.id} className={i === 0 ? "col-span-2 sm:col-span-1" : ""}><ProductCard product={product} rank={i + 1} /></div>
                ))}
                </div>
              )}
              <div className={PRODUCT_GRID}>
                {(showTop ? products.slice(3) : products).map(product => <ProductCard key={product.id} product={product} />)}
              </div>
            </div>
          )}
        </div>
      </section>
      <PageBlocks page="products" part="bottom" />
      <Footer />
    </div>
  );
};

export default Products;
