import { useEffect, useMemo, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ChevronLeft, ChevronRight, Heart, Minus, Plus, Star, Loader2, Zap, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";
import { useLanguage } from "@/contexts/LanguageContext";
import { localizeCategory } from "@/lib/categoryI18n";
import { useSiteSettings } from "@/hooks/useSiteSettings";
import { getLocalizedBenefit, getLocalizedBrand, getLocalizedDescription, getLocalizedProductName, productUi } from "@/lib/productI18n";
import ImageLightbox from "@/components/ImageLightbox";
import { CurrencyToggle } from "@/components/CurrencyToggle";
import SkinMatch from "@/components/SkinMatch";
import { readProductIngredients } from "@/lib/ingredients/analyze";

export interface ProductViewData {
  name: string;
  brand?: string | null;
  price: number;
  original_price?: number | null;
  image_url?: string | null;
  images?: string[] | null;          // additional images
  detail_images?: string[] | null;   // long vertical detail images
  description?: string | null;
  description_top?: string | null;
  description_bottom?: string | null;
  description_position?: "top" | "bottom" | "both" | "none" | string | null;
  image_alt?: string | null;
  stock?: number | null;
  rating?: number | null;
  review_count?: number | null;
  categories?: { name?: string; slug?: string } | null;
  translations?: any;
  benefits?: string[] | null;
  ingredients?: unknown;
}

interface Props {
  product: ProductViewData;
  preview?: boolean;
  onAddToCart?: (qty: number) => void | Promise<void>;
  onBuyNow?: (qty: number) => void;
  onToggleWishlist?: () => void;
  isWishlisted?: boolean;
  isAddingToCart?: boolean;
  // "summary" = category, pictures, price and buttons; "details" = benefits, detail images and
  // the long description. The product page renders them apart so its tab bar can sit between.
  part?: "all" | "summary" | "details";
}

const FALLBACK_IMG = "/placeholder.svg";

const ProductView = ({ product, preview = false, onAddToCart, onBuyNow, onToggleWishlist, isWishlisted, isAddingToCart, part = "all" }: Props) => {
  const showSummary = part !== "details";
  const showDetails = part !== "summary";
  const { t, formatPrice, language } = useLanguage();
  const { allowWishlist } = useSiteSettings();
  const [quantity, setQuantity] = useState(1);

  const mainImage = product.image_url || "";
  const additional = (product.images || []).filter((u) => u && u !== mainImage);
  const slides = useMemo(() => {
    const arr = [mainImage, ...additional].filter(Boolean) as string[];
    return arr.length ? arr : [FALLBACK_IMG];
  }, [mainImage, additional.join("|")]);

  const detailImages = (product.detail_images || []).filter(Boolean) as string[];
  const pos = product.description_position || "none";
  const showTop = pos === "top" || pos === "both";
  const showBottom = pos === "bottom" || pos === "both";
  const localizedName = getLocalizedProductName(product, language);
  const localizedBrand = getLocalizedBrand(product, language);
  const localizedDescription = getLocalizedDescription(product, language);
  const labels = productUi(language);
  const hasIngredients = readProductIngredients(product.ingredients).list.length > 0;
  const altBase = product.image_alt || localizedName || "product image";

  // Embla
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "start" },
    [Autoplay({ delay: 3500, stopOnInteraction: false, stopOnMouseEnter: true })],
  );
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [lightbox, setLightbox] = useState<{ images: string[]; index: number } | null>(null);

  useEffect(() => {
    if (!emblaApi) return;
    const onSel = () => setSelectedIdx(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSel);
    onSel();
    return () => { emblaApi.off("select", onSel); };
  }, [emblaApi]);

  useEffect(() => {
    if (emblaApi) emblaApi.reInit();
  }, [slides.length, emblaApi]);

  const discount = product.original_price
    ? Math.round((1 - product.price / Number(product.original_price)) * 100)
    : 0;

  const DescriptionBlock = ({ html }: { html: string }) => (
    <div
      className="prose prose-sm max-w-none text-sm text-foreground/80 font-light leading-relaxed [&_a]:text-primary [&_a]:underline [&_strong]:font-medium [&_p]:my-2"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );

  return (
    <div className="space-y-12 md:space-y-16">
      {/* Category badge above image, left aligned in empty whitespace */}
      {showSummary && product.categories?.name && (
        <div className="-mb-8 md:-mb-12">
          <span className="inline-block text-[10px] md:text-xs font-sans tracking-[0.2em] uppercase border border-border px-3 py-1.5 bg-background">
            {localizeCategory(product.categories as any, t as any, language)}
          </span>
        </div>
      )}

      {/* Top: image slider + info */}
      {showSummary && <div className="grid md:grid-cols-2 gap-8 md:gap-16">
        {/* Slider */}
        <div className="relative group">
          <div className="overflow-hidden min-h-[320px] md:min-h-[520px] bg-muted/30 flex items-center" ref={emblaRef}>
            <div className="flex h-full">
              {slides.map((src, i) => (
                <div key={i} className="relative min-w-0 shrink-0 grow-0 basis-full min-h-[320px] md:min-h-[520px] flex items-center justify-center">
                  <img
                    src={src}
                    alt={`${altBase} ${i + 1}`}
                    loading={i === 0 ? "eager" : "lazy"}
                    className="block max-w-full max-h-[72vh] w-auto h-auto object-contain cursor-zoom-in"
                    onClick={() => !preview && setLightbox({ images: slides, index: i })}
                    onError={(e) => ((e.currentTarget as HTMLImageElement).src = FALLBACK_IMG)}
                  />
                </div>
              ))}
            </div>
          </div>

          {slides.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous image"
                onClick={() => emblaApi?.scrollPrev()}
                className="absolute left-2 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-background/80 backdrop-blur flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity md:opacity-0 max-md:opacity-100"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="Next image"
                onClick={() => emblaApi?.scrollNext()}
                className="absolute right-2 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-background/80 backdrop-blur flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity md:opacity-0 max-md:opacity-100"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-background/80 backdrop-blur text-[10px] tracking-widest font-sans">
                {selectedIdx + 1} / {slides.length}
              </div>
            </>
          )}
        </div>

        {/* Info */}
        <div className="space-y-6 md:py-8">
          {localizedBrand && (
            <p className="text-xs md:text-sm font-sans font-bold tracking-[0.25em] uppercase text-primary">
              {localizedBrand}
            </p>
          )}
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-serif font-medium text-foreground">{localizedName}</h1>


          <div className="flex items-baseline gap-3 py-4 border-y border-border flex-wrap">
            {discount > 0 && <span className="text-lg font-sans font-medium text-primary">-{discount}%</span>}
            <span className="text-2xl font-sans font-medium">{formatPrice(product.price)}</span>
            {product.original_price && (
              <span className="text-sm text-muted-foreground line-through">
                {formatPrice(Number(product.original_price))}
              </span>
            )}
            <div className="ml-auto self-center">
              <CurrencyToggle />
            </div>
          </div>

          {/* Top description */}
          {showTop && (product.description_top || localizedDescription) && (
            <DescriptionBlock html={product.description_top || localizedDescription || ""} />
          )}

          {!showTop && localizedDescription && (
            <p className="text-sm text-muted-foreground font-light leading-relaxed whitespace-pre-line">
              {localizedDescription}
            </p>
          )}

          {/* Skin Match: the main block between the description and shipping. Its "View ingredients"
              opens the ingredient summary (full analysis further down, under the Ingredients tab). */}
          {hasIngredients && <SkinMatch ingredients={product.ingredients} moreHref={preview ? undefined : "#pd-ingredients"} />}

          {/* Shipping estimate by country */}
          <ShippingEstimate />


          <div className="flex items-center gap-4 pt-2">
            <div className="flex items-center border border-border">
              <Button
                variant="ghost"
                size="icon"
                className="rounded-none h-10 w-10"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
              >
                <Minus className="h-3 w-3" />
              </Button>
              <span className="w-12 text-center text-sm font-sans">{quantity}</span>
              <Button
                variant="ghost"
                size="icon"
                className="rounded-none h-10 w-10"
                onClick={() => setQuantity(quantity + 1)}
              >
                <Plus className="h-3 w-3" />
              </Button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Button
              size="cta"
              className="flex-1"
              onClick={() => !preview && onAddToCart?.(quantity)}
              disabled={preview || isAddingToCart || (product.stock ?? 0) === 0}
            >
              {isAddingToCart ? <Loader2 className="h-4 w-4 animate-spin" /> : t("pd_add_to_cart")}
            </Button>
            {onBuyNow && (
              <Button
                variant="secondary"
                size="cta"
                className="flex-1 bg-foreground text-background hover:bg-foreground/90"
                onClick={() => !preview && onBuyNow(quantity)}
                disabled={preview || (product.stock ?? 0) === 0}
              >
                <Zap className="h-3.5 w-3.5" /> {labels.buyNow}
              </Button>
            )}
            {allowWishlist && (
              <Button
                variant="outline"
                className="h-auto min-h-12 rounded-none px-6"
                aria-label={t("mp_wishlist")}
                aria-pressed={!!isWishlisted}
                onClick={() => !preview && onToggleWishlist?.()}
                disabled={preview}
              >
                <Heart className={`h-4 w-4 ${isWishlisted ? "fill-primary text-primary" : ""}`} />
              </Button>
            )}
          </div>
        </div>
      </div>}

      {/* Efficacy / benefits circles */}
      {showDetails && (product.benefits && product.benefits.length > 0) && (
        <div className="max-w-3xl mx-auto">
          <h3 className="text-center text-sm tracking-[0.3em] uppercase text-foreground/70 font-sans font-semibold mb-6">{labels.keyBenefits}</h3>
          <div className="flex flex-wrap justify-center gap-4 md:gap-8">
            {product.benefits.map((b, i) => (
              <div key={i} className="flex flex-col items-center gap-2">
                <div className="w-20 h-20 md:w-24 md:h-24 rounded-full border-2 border-primary/30 bg-primary-soft/40 flex items-center justify-center text-center px-2">
                  <span className="text-xs md:text-sm font-sans font-semibold text-foreground leading-tight">{getLocalizedBenefit(b, language)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}


      {/* Detail images (vertical scroll) */}
      {showDetails && detailImages.length > 0 && (
        <div className="space-y-0 max-w-3xl mx-auto">
          {detailImages.map((src, i) => (
            <img
              key={i}
              src={src}
              alt={`${altBase} detail ${i + 1}`}
              loading="lazy"
              className="w-full h-auto block cursor-zoom-in"
              onClick={() => !preview && setLightbox({ images: detailImages, index: i })}
              onError={(e) => ((e.currentTarget as HTMLImageElement).src = FALLBACK_IMG)}
            />
          ))}
        </div>
      )}

      {/* Bottom description */}
      {showDetails && showBottom && (product.description_bottom || localizedDescription) && (
        <div className="max-w-3xl mx-auto">
          <DescriptionBlock html={product.description_bottom || localizedDescription || ""} />
        </div>
      )}

      {lightbox && (
        <ImageLightbox
          images={lightbox.images}
          index={lightbox.index}
          alt={altBase}
          onClose={() => setLightbox(null)}
        />
      )}
    </div>
  );
};

const ShippingEstimate = () => {
  const { formatPrice, t } = useLanguage();
  const [rates, setRates] = useState<any[]>([]);
  const [country, setCountry] = useState<string>("");

  useEffect(() => {
    supabase.from("shipping_rates").select("*").eq("is_active", true).order("sort_order")
      .then(({ data }) => {
        const list = data || [];
        setRates(list);
        const saved = typeof window !== "undefined" ? localStorage.getItem("ship_country") : null;
        const pick = (saved && list.find((r: any) => r.country_code === saved)?.country_code)
          || list[0]?.country_code || "";
        setCountry(pick);
      });
  }, []);

  const current = rates.find(r => r.country_code === country);

  // One compact line: country menu, fee and delivery time.
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2 border-y border-border py-3 text-sm">
      <Truck className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
      <Select value={country} onValueChange={v => { setCountry(v); try { localStorage.setItem("ship_country", v); } catch {} }}>
        <SelectTrigger aria-label={t("ship_info" as any)} className="h-9 w-auto min-w-[8.5rem] max-w-full gap-2 rounded-none border-border bg-transparent px-2.5 text-sm">
          <SelectValue placeholder={t("ship_country_placeholder" as any)} />
        </SelectTrigger>
        <SelectContent>
          {rates.map(r => (
            <SelectItem key={r.country_code} value={r.country_code}>{r.country_name}</SelectItem>
          ))}
        </SelectContent>
      </Select>
      {current ? (
        <span className="text-muted-foreground">
          <span className="sr-only">{t("ship_fee" as any)} </span><span className="font-medium text-foreground">{formatPrice(Number(current.fee))}</span>
          {" · "}<span className="sr-only">{t("ship_eta" as any)} </span>{current.min_days}–{current.max_days} {t("ship_days" as any)}
        </span>
      ) : (
        <span className="text-xs text-muted-foreground">{t("ship_not_set" as any)}</span>
      )}
    </div>
  );
};

export default ProductView;

