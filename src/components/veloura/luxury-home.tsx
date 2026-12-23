import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Eye,
  Heart,
  Pause,
  Play,
  Plus,
  ShoppingBag,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  articles,
  campaignImages,
  defaultCustomerReviews,
  defaultHeroSlides,
  departmentCategories,
  formatPrice,
  lookBundles,
  productPrice,
  type Product,
} from "@/lib/veloura-data";
import { useHeroSlides, useReviews } from "@/lib/api";
import { assetUrl } from "@/lib/live-catalog";
import { SHOP_DEPARTMENTS, matchesDepartment } from "@/lib/product-audience";
import { useVelouraStore } from "@/lib/veloura-store";
import { QuickViewModal } from "./advanced-features";
import { Price } from "./shopping-ui";

// ── 1. Full-Bleed Story Hero (100% preserves Admin Panel useHeroSlides CRUD) ─
export function LuxuryStoryHero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStart = useRef<number | null>(null);
  const { data: heroData } = useHeroSlides();

  const sourceSlides = heroData?.slides?.length ? heroData.slides : defaultHeroSlides;
  const slides = useMemo(
    () =>
      sourceSlides.map((s) => ({
        id: s.id,
        label: s.eyebrow ?? "",
        headline: s.title ?? "Refined Layers for Every Day.",
        text: s.description ?? "",
        cta: s.cta_label ?? "Shop Collection",
        ctaHref: s.cta_href ?? "/shop",
        image: s.image_url ? assetUrl(s.image_url) : campaignImages.one,
      })),
    [sourceSlides]
  );

  const safeIndex = index >= slides.length ? 0 : index;
  const slide = slides[safeIndex] ?? slides[0];

  useEffect(() => {
    if (paused || slides.length <= 1) return;
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % slides.length), 6000);
    return () => window.clearInterval(timer);
  }, [paused, slides.length, safeIndex]);

  const go = (dir: number) => setIndex((i) => (i + dir + slides.length) % slides.length);
  if (!slide) return null;

  const isAccessoriesCta = slide.ctaHref.includes("category=Accessories");

  return (
    <section
      id="hero"
      aria-roledescription="carousel"
      aria-label="Veloura Apparel campaign"
      className="relative h-[88svh] min-h-[580px] max-h-[920px] w-full overflow-hidden bg-primary md:h-[92svh]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => {
        touchStart.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        const start = touchStart.current;
        if (start === null) return;
        const end = e.changedTouches[0]?.clientX ?? start;
        if (start - end > 40) go(1);
        if (end - start > 40) go(-1);
        touchStart.current = null;
      }}
    >
      {/* Background campaign slides */}
      {slides.map((hero, i) => (
        <img
          key={hero.id ?? hero.headline ?? i}
          src={hero.image}
          alt={i === safeIndex ? hero.headline : ""}
          aria-hidden={i !== safeIndex}
          width={1600}
          height={1067}
          loading={i === 0 ? "eager" : "lazy"}
          fetchPriority={i === 0 ? "high" : "auto"}
          referrerPolicy="no-referrer"
          className={`absolute inset-0 h-full w-full object-cover object-top transition-all duration-1000 ease-out ${
            i === safeIndex ? "scale-100 opacity-100" : "scale-105 opacity-0"
          }`}
        />
      ))}

      {/* Cinematic directional scrim for crisp readability */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/35 md:bg-gradient-to-r md:from-black/75 md:via-black/25 md:to-transparent" />

      {/* Instagram-story segmented progress bar right under floating header */}
      {slides.length > 1 ? (
        <div className="absolute inset-x-4 top-[118px] z-20 mx-auto flex max-w-[1440px] gap-2 md:inset-x-10 md:top-[124px]">
          {slides.map((s, i) => (
            <button
              key={s.id ?? i}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Jump to slide ${i + 1}`}
              className="group relative h-[2px] flex-1 overflow-hidden rounded-full bg-white/30"
            >
              <span
                key={`${safeIndex}-${i}-${paused}`}
                className={`block h-full bg-white ${
                  i < safeIndex
                    ? "w-full"
                    : i === safeIndex
                      ? paused
                        ? "w-1/2"
                        : "story-bar-fill w-full"
                      : "w-0"
                }`}
              />
            </button>
          ))}
        </div>
      ) : null}

      {/* Bottom-anchored editorial content */}
      <div className="relative z-10 mx-auto flex h-full max-w-[1440px] flex-col justify-end px-5 pb-9 pt-36 text-white sm:px-8 md:pb-14 lg:px-12">
        <div key={safeIndex} className="max-w-2xl">
          {slide.label ? (
            <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-white/80">
              {slide.label}
            </p>
          ) : null}
          <h1 className="mt-3 font-display text-[clamp(2.6rem,9vw,5.4rem)] font-normal leading-[0.98] tracking-[-0.015em] text-white text-balance">
            {slide.headline}
          </h1>
          {slide.text ? (
            <p className="mt-4 max-w-md text-sm leading-6 text-white/85 sm:text-base sm:leading-7">
              {slide.text}
            </p>
          ) : null}

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <Button
              asChild
              size="lg"
              className="rounded-full bg-white px-7 text-xs font-semibold uppercase tracking-[0.14em] text-black hover:bg-neutral-200 transition-colors"
            >
              {isAccessoriesCta ? (
                <Link to="/shop" search={{ category: "Accessories" } as never}>
                  {slide.cta} <ArrowRight className="size-4" />
                </Link>
              ) : (
                <Link
                  to={
                    (slide.ctaHref.startsWith("/") ? slide.ctaHref : "/shop") as
                      | "/shop"
                      | "/new-arrivals"
                      | "/collections"
                      | "/sale"
                  }
                >
                  {slide.cta} <ArrowRight className="size-4" />
                </Link>
              )}
            </Button>

            {/* Quick editorial jump links */}
            <div className="flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/90">
              <Link
                to="/shop"
                search={{ department: "Mens" } as never}
                className="underline underline-offset-4 hover:text-white"
              >
                Men
              </Link>
              <span className="text-white/40">·</span>
              <Link
                to="/shop"
                search={{ department: "Womens" } as never}
                className="underline underline-offset-4 hover:text-white"
              >
                Women
              </Link>
              <span className="text-white/40">·</span>
              <Link
                to="/shop"
                search={{ department: "Kids" } as never}
                className="underline underline-offset-4 hover:text-white"
              >
                Kids
              </Link>
            </div>
          </div>
        </div>

        {/* Minimal bottom bar controls */}
        {slides.length > 1 ? (
          <div className="mt-8 flex items-center justify-between border-t border-white/20 pt-4">
            <span className="text-[11px] font-medium tracking-[0.2em] text-white/80 tabular-nums">
              {String(safeIndex + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                aria-label={paused ? "Play slides" : "Pause slides"}
                onClick={() => setPaused((v) => !v)}
                className="grid size-8 place-items-center rounded-full border border-white/25 text-white transition-colors hover:bg-white/15"
              >
                {paused ? <Play className="size-3.5" /> : <Pause className="size-3.5" />}
              </button>
              <button
                type="button"
                aria-label="Previous slide"
                onClick={() => go(-1)}
                className="grid size-8 place-items-center rounded-full border border-white/25 text-white transition-colors hover:bg-white/15"
              >
                <ArrowLeft className="size-3.5" />
              </button>
              <button
                type="button"
                aria-label="Next slide"
                onClick={() => go(1)}
                className="grid size-8 place-items-center rounded-full border border-white/25 text-white transition-colors hover:bg-white/15"
              >
                <ArrowRight className="size-3.5" />
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}

// ── 2. Swipeable Story Circles Strip (Mobile-First Quick Nav) ────────────────
export function StoryCirclesStrip() {
  const catImg = (list: ReadonlyArray<{ image: string }>, idx: number): string =>
    list[idx]?.image ?? list[0]?.image ?? campaignImages.one;

  const circles: Array<{
    label: string;
    dept: "Mens" | "Womens" | "Kids";
    cat?: string | undefined;
    image: string;
  }> = [
    { label: "Men", dept: "Mens", image: catImg(departmentCategories.Mens, 0) },
    { label: "Women", dept: "Womens", image: catImg(departmentCategories.Womens, 0) },
    { label: "Kids", dept: "Kids", image: catImg(departmentCategories.Kids, 0) },
    { label: "Dresses", dept: "Womens", cat: "Dresses", image: catImg(departmentCategories.Womens, 1) },
    { label: "Knitwear", dept: "Womens", cat: "Knitwear", image: catImg(departmentCategories.Womens, 2) },
    { label: "Footwear", dept: "Womens", cat: "Footwear", image: catImg(departmentCategories.Womens, 3) },
    { label: "Handbags", dept: "Womens", cat: "Handbags", image: catImg(departmentCategories.Womens, 4) },
    { label: "Shirts", dept: "Mens", cat: "Shirts", image: catImg(departmentCategories.Mens, 1) },
    { label: "Trousers", dept: "Mens", cat: "Trousers", image: catImg(departmentCategories.Mens, 3) },
    { label: "Kids Sets", dept: "Kids", cat: "Kids Sets", image: catImg(departmentCategories.Kids, 2) },
  ];

  return (
    <section
      aria-label="Quick category navigation"
      className="w-full border-b border-border bg-background py-6 md:py-8"
    >
      <div className="no-scrollbar mx-auto flex max-w-[1440px] gap-4 overflow-x-auto px-5 snap-x snap-mandatory sm:px-8 lg:justify-between lg:gap-5 lg:px-12">
        {circles.map((item) => (
          <Link
            key={item.label}
            to="/shop"
            search={(item.cat ? { department: item.dept, category: item.cat } : { department: item.dept }) as never}
            className="group flex shrink-0 snap-start flex-col items-center gap-2 focus-veloura"
          >
            <div className="relative h-[68px] w-[68px] rounded-full border border-border/80 p-[3px] transition-colors group-hover:border-primary sm:h-[78px] sm:w-[78px]">
              <img
                src={item.image}
                alt={item.label}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-full w-full rounded-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <span className="whitespace-nowrap text-[11px] font-medium tracking-[0.04em] text-foreground/85 group-hover:text-foreground">
              {item.label}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

// ── 2B. Editorial Craft & Promise Ribbon (Warm Sand Tonal Divider) ───────────
export function LuxuryMarqueeBar() {
  const items = [
    "Free Delivery Over Rs. 15,000",
    "Cash On Delivery Nationwide",
    "7-Day Effortless Size Exchange",
    "Men · Women · Kids Essentials",
    "Interactive Inch & CM Size Guide",
    "Small-Batch Tailoring",
  ];

  return (
    <div
      aria-label="Store highlights"
      className="marquee-container border-b border-border bg-muted py-3 text-foreground/80"
    >
      <div className="marquee-track flex items-center gap-10 pr-10">
        {[...items, ...items].map((label, i) => (
          <span
            key={`${label}-${i}`}
            className="flex items-center gap-10 text-[10px] font-semibold uppercase tracking-[0.22em] whitespace-nowrap"
          >
            <span>{label}</span>
            <span className="size-1 rounded-full bg-sage" aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  );
}

// ── 3. Full-Bleed Editorial Billboard + Floating Mini Product Card ───────────
export function FloatingBillboardFeature({ products }: { products: Product[] }) {
  const { addToCart } = useVelouraStore();
  const [added, setAdded] = useState(false);

  const heroProduct =
    products.find((p) => p.slug === "veloura-signature-jacket") ?? products[0];
  if (!heroProduct) return null;

  const handleQuickAdd = () => {
    addToCart(heroProduct, heroProduct.sizes[1] ?? heroProduct.sizes[0] ?? "M", heroProduct.colors[0] ?? "Black", 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <section className="w-full bg-background pt-2 md:pt-8">
      <div className="mx-auto max-w-[1440px] md:px-8 lg:px-12">
        <div className="relative h-[540px] w-full overflow-hidden bg-primary md:h-[640px] md:rounded-lg">
          <img
            src={campaignImages.one}
            alt="Signature Leather Outerwear Campaign"
            loading="lazy"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center transition-transform duration-[1200ms] hover:scale-[1.03]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />

          {/* Editorial Title Top-Left */}
          <div className="absolute left-5 top-6 max-w-sm text-white sm:left-8 sm:top-8 md:left-10 md:top-10">
            <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-white/80">
              Icon Piece · AW26
            </p>
            <h2 className="mt-2 font-display text-4xl leading-[1.02] sm:text-5xl md:text-6xl">
              Crafted in Full-Grain Leather.
            </h2>
          </div>

          {/* Floating Frosted Pure-White Mini Product Card */}
          <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3 rounded-lg border border-white/50 bg-white/95 p-3 text-foreground shadow-2xl backdrop-blur-xl sm:bottom-8 sm:left-8 sm:right-auto sm:w-[360px]">
            <Link to="/product/$slug" params={{ slug: heroProduct.slug }} className="shrink-0">
              <img
                src={heroProduct.images[0]}
                alt={heroProduct.name}
                className="h-[74px] w-[60px] rounded-md object-cover bg-muted"
              />
            </Link>
            <div className="min-w-0 flex-1">
              <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                Featured Piece
              </p>
              <Link
                to="/product/$slug"
                params={{ slug: heroProduct.slug }}
                className="block truncate text-sm font-semibold text-foreground hover:text-sage"
              >
                {heroProduct.name}
              </Link>
              <div className="mt-0.5 tabular-nums text-xs">
                <Price product={heroProduct} />
              </div>
            </div>
            <button
              type="button"
              onClick={handleQuickAdd}
              className={`flex h-10 shrink-0 items-center gap-1 rounded-full px-4 text-[11px] font-semibold uppercase tracking-[0.1em] transition-colors ${
                added ? "bg-sage text-white" : "bg-primary text-primary-foreground hover:bg-primary/90"
              }`}
              aria-label={`Quick add ${heroProduct.name}`}
            >
              {added ? <Check className="size-3.5" /> : <Plus className="size-3.5" />}
              {added ? "Added" : "Add"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── 4. Swipeable Product Card with Inline Direct Size Picker ─────────────────
function LuxurySwipeCard({
  product,
  compactMobile = false,
}: {
  product: Product;
  compactMobile?: boolean | undefined;
}) {
  const { addToCart, toggleWishlist, isWishlisted } = useVelouraStore();
  const wished = isWishlisted(product.id);
  const [quickViewOpen, setQuickViewOpen] = useState(false);
  const [pickedSize, setPickedSize] = useState<string | null>(null);
  const [quickAdded, setQuickAdded] = useState(false);

  const tagLabel =
    product.salePrice && product.price > product.salePrice
      ? `−${Math.round((1 - product.salePrice / product.price) * 100)}%`
      : product.newArrival
        ? "New"
        : null;

  const handleInstantSizeAdd = (size: string) => {
    addToCart(product, size, product.colors[0] ?? "Black", 1);
    setPickedSize(size);
    setTimeout(() => setPickedSize(null), 1300);
  };

  const handleCompactAdd = () => {
    addToCart(product, product.sizes[1] ?? product.sizes[0] ?? "M", product.colors[0] ?? "Black", 1);
    setQuickAdded(true);
    setTimeout(() => setQuickAdded(false), 1300);
  };

  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[3/4] overflow-hidden rounded-md bg-muted">
        <Link to="/product/$slug" params={{ slug: product.slug }} className="block h-full w-full">
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          />
          {product.images[1] ? (
            <img
              src={product.images[1]}
              alt=""
              loading="lazy"
              referrerPolicy="no-referrer"
              className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />
          ) : null}
        </Link>

        {tagLabel ? (
          <span className="pointer-events-none absolute left-2.5 top-2.5 rounded-sm bg-background/90 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-foreground backdrop-blur-sm tabular-nums">
            {tagLabel}
          </span>
        ) : null}

        <div className="absolute right-2.5 top-2.5 flex flex-col gap-1.5">
          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label={wished ? `Remove ${product.name} from wishlist` : `Save ${product.name}`}
            className="grid size-8 place-items-center rounded-full bg-background/85 text-foreground backdrop-blur-md transition-colors hover:bg-background"
          >
            <Heart className={`size-3.5 ${wished ? "fill-current text-sage" : ""}`} />
          </button>
          <button
            type="button"
            onClick={() => setQuickViewOpen(true)}
            aria-label={`Quick view ${product.name}`}
            className="hidden size-8 place-items-center rounded-full bg-background/85 text-foreground opacity-0 backdrop-blur-md transition-all hover:bg-background group-hover:opacity-100 md:grid"
          >
            <Eye className="size-3.5" />
          </button>
        </div>

        {/* Direct tap size-selector strip (slide-up on desktop hover; compact pill on mobile 2x2 grid) */}
        {compactMobile ? (
          <button
            type="button"
            onClick={handleCompactAdd}
            aria-label={`Quick add ${product.name}`}
            className={`absolute bottom-2 right-2 flex h-8 items-center gap-1 rounded-full px-3 text-[10px] font-semibold uppercase tracking-[0.08em] backdrop-blur-md transition-colors md:hidden ${
              quickAdded
                ? "bg-sage text-white"
                : "bg-background/90 text-foreground hover:bg-primary hover:text-primary-foreground"
            }`}
          >
            {quickAdded ? <Check className="size-3" /> : <Plus className="size-3" />}
            {quickAdded ? "Added" : "Add"}
          </button>
        ) : null}

        <div
          className={`no-scrollbar absolute inset-x-2 bottom-2 flex flex-nowrap items-center justify-center gap-1 overflow-x-auto rounded-md bg-background/90 p-1.5 backdrop-blur-md transition-all duration-300 ${
            compactMobile
              ? "hidden md:flex md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100"
              : "md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100"
          }`}
        >
          {product.sizes.slice(0, 5).map((sz) => (
            <button
              key={sz}
              type="button"
              onClick={() => handleInstantSizeAdd(sz)}
              className={`min-w-[30px] shrink-0 rounded-sm px-1.5 py-1 text-[10px] font-semibold transition-colors ${
                pickedSize === sz
                  ? "bg-sage text-white"
                  : "bg-secondary text-foreground hover:bg-primary hover:text-primary-foreground"
              }`}
              title={`Add size ${sz} to bag`}
            >
              {pickedSize === sz ? "✓" : sz}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-3 flex flex-col gap-0.5">
        <div className="flex items-start justify-between gap-2">
          <Link
            to="/product/$slug"
            params={{ slug: product.slug }}
            className="line-clamp-1 text-sm font-medium text-foreground hover:text-sage transition-colors"
          >
            {product.name}
          </Link>
        </div>
        <div className="flex items-center justify-between gap-2">
          <div className="tabular-nums text-xs">
            <Price product={product} />
          </div>
          <span className="text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
            {product.category}
          </span>
        </div>
      </div>

      {quickViewOpen ? (
        <QuickViewModal product={product} onClose={() => setQuickViewOpen(false)} />
      ) : null}
    </article>
  );
}

// ── 5. Department Swipe Rail (Men / Women / Kids Tabs) ───────────────────────
export function DepartmentSwipeRail({ products }: { products: Product[] }) {
  const [dept, setDept] = useState<(typeof SHOP_DEPARTMENTS)[number]>("Mens");
  const deptLabel = dept === "Mens" ? "Men" : dept === "Womens" ? "Women" : "Kids";

  const filtered = useMemo(
    () => products.filter((p) => matchesDepartment(p.audience, dept)).slice(0, 8),
    [products, dept]
  );

  return (
    <section className="w-full bg-background py-14 md:py-20">
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-col gap-4 px-5 sm:px-8 md:flex-row md:items-end md:justify-between lg:px-12">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Seasonal Edit
            </p>
            <h2 className="mt-1.5 font-display text-4xl leading-none sm:text-5xl">
              {deptLabel}&rsquo;s Latest.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Choose department rail"
            className="flex w-fit gap-1 rounded-full border border-border bg-secondary p-1"
          >
            {SHOP_DEPARTMENTS.map((d) => {
              const label = d === "Mens" ? "Men" : d === "Womens" ? "Women" : "Kids";
              return (
                <button
                  key={d}
                  type="button"
                  role="tab"
                  aria-selected={dept === d}
                  onClick={() => setDept(d)}
                  className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                    dept === d
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Horizontal snap-scroll rail on mobile (peeking next card!), crisp 4-col grid on desktop */}
        <div className="no-scrollbar mt-7 flex gap-4 overflow-x-auto px-5 snap-x snap-mandatory sm:px-8 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible lg:grid-cols-4 lg:px-12">
          {filtered.map((product) => (
            <div
              key={product.id}
              className="w-[72vw] max-w-[300px] shrink-0 snap-start md:w-auto md:max-w-none"
            >
              <LuxurySwipeCard product={product} />
            </div>
          ))}
        </div>

        <div className="mt-8 flex justify-center px-5">
          <Button asChild variant="outline" className="rounded-full px-7">
            <Link to="/shop" search={{ department: dept } as never}>
              Explore All {deptLabel} <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

// ── 6. Jet-Black Contrast Interactive "Shop The Look" Hotspot Band ───────────
export function DarkHotspotLookbook({ products }: { products: Product[] }) {
  const { addToCart } = useVelouraStore();
  const [activeSpot, setActiveSpot] = useState(0);
  const [pickedSize, setPickedSize] = useState<string>("");

  const hotspots = useMemo(() => {
    const defs = [
      {
        num: "1",
        label: "Sage Overshirt",
        slug: "veloura-essential-overshirt",
        x: "66%",
        y: "44%",
      },
      {
        num: "2",
        label: "Studio Shirt",
        slug: "veloura-studio-shirt",
        x: "34%",
        y: "42%",
      },
      {
        num: "3",
        label: "Pleated Trouser",
        slug: "veloura-everyday-trouser",
        x: "38%",
        y: "76%",
      },
    ];
    return defs.map((d, idx) => ({
      ...d,
      product: products.find((p) => p.slug === d.slug) ?? products[idx] ?? null,
    }));
  }, [products]);

  const active = hotspots[activeSpot] ?? hotspots[0];
  const product = active?.product;

  useEffect(() => {
    if (product) setPickedSize(product.sizes[1] ?? product.sizes[0] ?? "M");
  }, [product?.id]);

  if (!product) return null;

  return (
    <section className="w-full bg-[#0F172A] py-16 text-white md:py-24">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-white/60">
              Interactive Lookbook
            </p>
            <h2 className="mt-2 font-display text-4xl leading-none text-white sm:text-5xl md:text-6xl">
              Tap the Look. Wear the Set.
            </h2>
          </div>
          <p className="text-xs text-white/60">Select numbered dots on the outfit to shop each piece.</p>
        </div>

        <div className="grid items-center gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:gap-12">
          {/* Interactive photo with numbered clickable dots */}
          <div className="relative aspect-[4/5] max-h-[640px] w-full overflow-hidden rounded-lg bg-neutral-900">
            <img
              src={campaignImages.two}
              alt="Shop the Look editorial outfit"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-top"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />

            {hotspots.map((spot, idx) => {
              const isSelected = activeSpot === idx;
              return (
                <button
                  key={spot.num}
                  type="button"
                  onClick={() => setActiveSpot(idx)}
                  aria-label={`Inspect ${spot.label}`}
                  style={{ left: spot.x, top: spot.y }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full border text-xs font-bold transition-all duration-300 ${
                    isSelected
                      ? "scale-110 border-white bg-white text-black shadow-[0_0_0_6px_rgba(255,255,255,0.22)]"
                      : "border-white/70 bg-black/60 text-white backdrop-blur-md hover:scale-105 hover:bg-white hover:text-black"
                  }`}
                >
                  {spot.num}
                </button>
              );
            })}
          </div>

          {/* Active Hotspot Product Card */}
          <div className="flex flex-col gap-6">
            {/* Numbered switcher tabs */}
            <div className="flex gap-2">
              {hotspots.map((spot, idx) => (
                <button
                  key={spot.num}
                  type="button"
                  onClick={() => setActiveSpot(idx)}
                  className={`rounded-full border px-3.5 py-1.5 text-[11px] font-medium transition-colors ${
                    activeSpot === idx
                      ? "border-white bg-white text-black"
                      : "border-white/20 text-white/70 hover:border-white/50 hover:text-white"
                  }`}
                >
                  {spot.num}. {spot.label}
                </button>
              ))}
            </div>

            <div className="rounded-lg border border-white/15 bg-white/[0.06] p-5 backdrop-blur-md">
              <div className="flex gap-4">
                <Link to="/product/$slug" params={{ slug: product.slug }} className="shrink-0">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="h-32 w-24 rounded-md object-cover bg-neutral-800"
                  />
                </Link>
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/60">
                    {product.category}
                  </p>
                  <Link
                    to="/product/$slug"
                    params={{ slug: product.slug }}
                    className="mt-1 block font-display text-2xl leading-tight text-white hover:underline"
                  >
                    {product.name}
                  </Link>
                  <p className="mt-2 text-base font-semibold tabular-nums text-white">
                    {formatPrice(productPrice(product))}
                  </p>
                </div>
              </div>

              <div className="mt-5">
                <p className="text-[10px] uppercase tracking-[0.18em] text-white/60">Select Size</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {product.sizes.map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setPickedSize(sz)}
                      className={`rounded-sm border px-3 py-1.5 text-xs font-medium transition-colors ${
                        pickedSize === sz
                          ? "border-white bg-white text-black"
                          : "border-white/25 text-white/80 hover:border-white/60"
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-5 flex gap-3">
                <Button
                  type="button"
                  onClick={() =>
                    addToCart(product, pickedSize || product.sizes[0] || "M", product.colors[0] ?? "Black", 1)
                  }
                  className="flex-1 rounded-full bg-white text-xs font-semibold uppercase tracking-[0.12em] text-black hover:bg-neutral-200"
                >
                  <ShoppingBag className="size-3.5" /> Add to Bag
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="rounded-full border-white/30 bg-transparent text-xs text-white hover:bg-white/10 hover:text-white"
                >
                  <Link to="/product/$slug" params={{ slug: product.slug }}>
                    Details
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── 7. Full-Bleed Zero-Gap 2-Panel Split Posters (Women | Kids) ──────────────
export function SplitPostersSection() {
  const posters = [
    {
      label: "Women's Edit",
      title: "Soft Tailoring & Leather Goods.",
      cta: "Shop Women",
      department: "Womens" as const,
      image: departmentCategories.Womens[0]?.image ?? campaignImages.one,
    },
    {
      label: "Kids' Edit",
      title: "Built for Comfort & Play.",
      cta: "Shop Kids",
      department: "Kids" as const,
      image: departmentCategories.Kids[0]?.image ?? campaignImages.two,
    },
  ];

  return (
    <section className="grid w-full grid-cols-1 md:grid-cols-2">
      {posters.map((poster) => (
        <Link
          key={poster.label}
          to="/shop"
          search={{ department: poster.department } as never}
          className="group relative aspect-[4/5] max-h-[680px] w-full overflow-hidden bg-primary focus-veloura"
        >
          <img
            src={poster.image}
            alt={poster.label}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-top transition-transform duration-[1100ms] ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-7 text-white sm:p-10">
            <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-white/80">
              {poster.label}
            </p>
            <h2 className="mt-2 max-w-sm font-display text-4xl leading-[1.02] sm:text-5xl">
              {poster.title}
            </h2>
            <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-white underline underline-offset-4">
              {poster.cta} <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
            </span>
          </div>
        </Link>
      ))}
    </section>
  );
}

// ── 8. Tight 2×2 Bestsellers Showcase ────────────────────────────────────────
export function BestsellersPowerGrid({ products }: { products: Product[] }) {
  const best = useMemo(() => {
    const pickSlugs = [
      "veloura-womens-trench-coat",
      "veloura-womens-leather-loafers",
      "veloura-kids-puffer-jacket",
      "veloura-wide-leg-denim",
    ];
    const picked = pickSlugs
      .map((slug) => products.find((p) => p.slug === slug))
      .filter(Boolean) as Product[];
    return picked.length >= 4 ? picked : products.filter((p) => p.bestSeller).slice(0, 4);
  }, [products]);

  return (
    <section className="w-full bg-background py-14 md:py-20">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-7 flex items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Most Wanted
            </p>
            <h2 className="mt-1.5 font-display text-4xl leading-none sm:text-5xl">
              Bestsellers.
            </h2>
          </div>
          <Link
            to="/best-sellers"
            className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground underline underline-offset-4 hover:text-foreground"
          >
            View all →
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
          {best.map((product) => (
            <LuxurySwipeCard key={product.id} product={product} compactMobile />
          ))}
        </div>
      </div>
    </section>
  );
}

// ── 9. Sleek Outfit Bundle Strip ("Wear It Together") ────────────────────────
export function LuxuryBundleStrip({ products }: { products: Product[] }) {
  const { addManyToCart } = useVelouraStore();
  const [bundleIdx, setBundleIdx] = useState(0);
  const [added, setAdded] = useState(false);

  const bundle = lookBundles[bundleIdx] ?? lookBundles[0]!;
  const items = useMemo(
    () =>
      bundle.slugs
        .map((slug) => products.find((p) => p.slug === slug))
        .filter(Boolean) as Product[],
    [bundle, products]
  );

  const total = items.reduce((sum, item) => sum + productPrice(item), 0);
  if (items.length < 3) return null;

  return (
    <section className="w-full border-y border-border bg-muted py-14 md:py-20">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Curated Trio
            </p>
            <h2 className="mt-1.5 font-display text-4xl leading-none sm:text-5xl">
              Wear It Together.
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">{bundle.subtitle}</p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {lookBundles.map((b, i) => (
              <button
                key={b.id}
                type="button"
                onClick={() => setBundleIdx(i)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  bundleIdx === i
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-muted-foreground hover:text-foreground"
                }`}
              >
                {b.name}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid items-center gap-6 lg:grid-cols-[1.6fr_0.8fr]">
          <div className="grid grid-cols-3 gap-3 sm:gap-4">
            {items.map((item) => (
              <Link
                key={item.id}
                to="/product/$slug"
                params={{ slug: item.slug }}
                className="group flex flex-col"
              >
                <div className="aspect-[3/4] overflow-hidden rounded-md bg-card">
                  <img
                    src={item.images[0]}
                    alt={item.name}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <p className="mt-2 line-clamp-1 text-xs font-medium text-foreground">{item.name}</p>
                <p className="text-[11px] tabular-nums text-muted-foreground">
                  {formatPrice(productPrice(item))}
                </p>
              </Link>
            ))}
          </div>

          <div className="flex flex-col justify-center rounded-lg border border-border bg-card p-6">
            <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
              3-Piece Look Total
            </p>
            <p className="mt-2 font-display text-5xl leading-none tabular-nums text-foreground">
              {formatPrice(total)}
            </p>
            <p className="mt-2 text-xs text-muted-foreground">
              Free delivery unlocked on orders over Rs. 15,000.
            </p>
            <Button
              type="button"
              variant="editorial"
              size="lg"
              className="mt-6 w-full rounded-full"
              onClick={() => {
                addManyToCart(items.map((item) => ({ product: item })));
                setAdded(true);
                setTimeout(() => setAdded(false), 1800);
              }}
            >
              {added ? "Complete Look Added ✓" : "Add Complete Look"}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── 10. Swipeable Reviews + Compact Journal Strip ────────────────────────────
export function HorizontalReviewsStrip() {
  const { data } = useReviews();
  const liveReviews = data?.reviews ?? [];
  const shown =
    liveReviews.length >= 3
      ? liveReviews.slice(0, 3).map((r) => ({
          id: r.id,
          customer_name: r.customer_name,
          city: "Verified Buyer",
          rating: r.rating || 5,
          title: r.title ?? "Verified purchase",
          body: r.body ?? "",
          item: "",
        }))
      : defaultCustomerReviews;

  return (
    <section className="w-full bg-background py-14 md:py-20">
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-7 flex flex-col gap-2 px-5 sm:flex-row sm:items-end sm:justify-between sm:px-8 lg:px-12">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Verified Buyers
            </p>
            <h2 className="mt-1.5 font-display text-4xl leading-none sm:text-5xl">
              Worn Across Pakistan.
            </h2>
          </div>
          <p className="text-xs tabular-nums text-muted-foreground">4.8 / 5 average fit rating</p>
        </div>

        <div className="no-scrollbar flex gap-4 overflow-x-auto px-5 snap-x snap-mandatory sm:px-8 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible lg:px-12">
          {shown.map((review) => (
            <blockquote
              key={review.id}
              className="flex w-[80vw] max-w-[340px] shrink-0 snap-start flex-col justify-between rounded-lg border border-border bg-card p-6 md:w-auto md:max-w-none"
            >
              <div>
                <p className="text-xs tracking-[0.2em] text-sage">
                  {"★".repeat(Math.min(5, Math.max(1, Math.round(review.rating))))}
                </p>
                <p className="mt-3 font-display text-2xl leading-snug text-foreground">
                  {review.title}
                </p>
                <p className="mt-2.5 text-sm leading-6 text-muted-foreground">{review.body}</p>
              </div>
              <footer className="mt-5 border-t border-border pt-3 text-xs text-muted-foreground">
                <span className="font-semibold text-foreground">{review.customer_name}</span> ·{" "}
                {review.city}
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CompactJournalStrip() {
  return (
    <section className="w-full border-y border-border bg-muted py-14 md:py-20">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-7 flex items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
              The Journal
            </p>
            <h2 className="mt-1.5 font-display text-4xl leading-none sm:text-5xl">
              Style Notes.
            </h2>
          </div>
          <Link
            to="/journal"
            className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground underline underline-offset-4 hover:text-foreground"
          >
            Read all →
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {articles.slice(0, 2).map((article) => (
            <Link
              key={article.slug}
              to="/journal/$slug"
              params={{ slug: article.slug }}
              className="group grid gap-4 overflow-hidden rounded-lg border border-border bg-card p-3 sm:grid-cols-[0.9fr_1.1fr] sm:items-center focus-veloura"
            >
              <div className="aspect-[4/3] overflow-hidden rounded-md bg-muted">
                <img
                  src={article.image}
                  alt={article.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="px-2 pb-2 sm:p-4">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-sage">
                  {article.category}
                </p>
                <h3 className="mt-2 font-display text-2xl leading-tight text-foreground group-hover:text-sage transition-colors">
                  {article.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-xs leading-5 text-muted-foreground">
                  {article.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-foreground underline underline-offset-4">
                  Read story <ArrowRight className="size-3" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
