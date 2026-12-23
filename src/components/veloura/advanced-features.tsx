import { useEffect, useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  Check,
  Gift,
  Heart,
  MapPin,
  Ruler,
  Scale,
  Share2,
  ShieldCheck,
  Truck,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { formatPrice, productPrice, storeConfig, type Product } from "@/lib/veloura-data";
import { useVelouraStore } from "@/lib/veloura-store";
import { Price, Rating } from "./shopping-ui";
import { InteractiveSizeGuideModal } from "./size-guide-modal";

// ── 1. Free Shipping Progress Bar (Cart Drawer & Checkout) ───────────────────
export function FreeShippingProgressBar({
  subtotal,
  threshold = storeConfig.freeShippingThreshold,
}: {
  subtotal: number;
  threshold?: number;
}) {
  const remaining = Math.max(0, threshold - subtotal);
  const progress = Math.min(100, (subtotal / Math.max(1, threshold)) * 100);
  const unlocked = remaining === 0;

  return (
    <div className="border-b border-border bg-secondary/45 px-5 py-3.5">
      <div className="flex items-center justify-between gap-2 text-xs">
        <span className="flex items-center gap-1.5 font-medium text-foreground">
          <Truck className={`size-3.5 ${unlocked ? "text-sage" : "text-muted-foreground"}`} />
          {unlocked ? (
            <span className="text-sage font-semibold">Complimentary delivery unlocked!</span>
          ) : (
            <span>
              Add <strong className="tabular-nums">{formatPrice(remaining)}</strong> for free delivery
            </span>
          )}
        </span>
        <span className="tabular-nums text-[11px] text-muted-foreground">{Math.round(progress)}%</span>
      </div>
      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-muted">
        <div
          className="h-full rounded-full bg-sage transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}

// ── 2. Order Note & Gift Message (Cart Drawer) ───────────────────────────────
export function CartOrderNote() {
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const existing = localStorage.getItem("veloura-order-note");
      if (existing) {
        setNote(existing);
        setSaved(true);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const handleSave = () => {
    try {
      localStorage.setItem("veloura-order-note", note.trim());
      setSaved(Boolean(note.trim()));
      toast.success(note.trim() ? "Order note saved." : "Order note cleared.");
    } catch {
      // ignore storage errors
    }
  };

  return (
    <div className="border-t border-border/70 py-3">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
      >
        <span className="flex items-center gap-2">
          <Gift className="size-3.5 text-sage" />
          {saved ? "Gift / order note added" : "Add gift message or delivery note"}
        </span>
        <span className="text-[11px] underline underline-offset-4">{open ? "Hide" : saved ? "Edit" : "Add"}</span>
      </button>

      {open ? (
        <div className="mt-2.5 space-y-2">
          <textarea
            rows={2}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Write a gift message or delivery instruction (e.g. Call before arriving)..."
            className="w-full rounded-md border border-border bg-background px-3 py-2 text-xs outline-hidden focus-veloura"
          />
          <Button type="button" size="sm" variant="outline" onClick={handleSave}>
            Save Note
          </Button>
        </div>
      ) : null}
    </div>
  );
}

// ── 3. Smart Bag Upsell ("Pair With Your Bag") ───────────────────────────────
export function CartSmartUpsell({
  allProducts,
  cartProductIds,
}: {
  allProducts: Product[];
  cartProductIds: string[];
}) {
  const { addToCart } = useVelouraStore();
  const suggestions = useMemo(() => {
    return allProducts
      .filter((p) => !cartProductIds.includes(p.id) && p.stock > 0 && productPrice(p) <= 6000)
      .slice(0, 2);
  }, [allProducts, cartProductIds]);

  if (!suggestions.length) return null;

  return (
    <div className="mt-6 border-t border-border pt-5">
      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
        Complete Your Order
      </p>
      <div className="mt-3 space-y-3">
        {suggestions.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-3 rounded-md border border-border bg-background/70 p-2.5"
          >
            <img
              src={item.images[0]}
              alt={item.name}
              className="h-14 w-12 shrink-0 rounded-sm object-cover bg-muted"
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold text-foreground">{item.name}</p>
              <p className="mt-0.5 text-[11px] tabular-nums text-muted-foreground">
                {formatPrice(productPrice(item))}
              </p>
            </div>
            <Button
              type="button"
              size="sm"
              variant="outline"
              className="shrink-0"
              onClick={() => addToCart(item, item.sizes[0] ?? "One Size", item.colors[0] ?? "Black", 1)}
            >
              Add
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── 4. Live Delivery Date Estimator (Product Detail Page) ────────────────────
const CITY_TRANSIT_DAYS: Record<string, { min: number; max: number; cod: boolean; label: string }> = {
  Lahore: { min: 1, max: 2, cod: true, label: "Same / next dispatch" },
  Islamabad: { min: 2, max: 3, cod: true, label: "Express courier" },
  Rawalpindi: { min: 2, max: 3, cod: true, label: "Express courier" },
  Karachi: { min: 3, max: 4, cod: true, label: "Air cargo tracked" },
  Faisalabad: { min: 2, max: 3, cod: true, label: "Standard tracked" },
  Multan: { min: 3, max: 4, cod: true, label: "Standard tracked" },
  Peshawar: { min: 3, max: 5, cod: true, label: "Standard tracked" },
  Quetta: { min: 4, max: 6, cod: true, label: "Standard tracked" },
  International: { min: 6, max: 10, cod: false, label: "DHL / FedEx Express" },
};

function addBusinessDays(start: Date, days: number): Date {
  const result = new Date(start);
  let added = 0;
  while (added < days) {
    result.setDate(result.getDate() + 1);
    if (result.getDay() !== 0) added++; // skip Sundays
  }
  return result;
}

export function DeliveryEstimator() {
  const [city, setCity] = useState<string>("Lahore");
  const info = CITY_TRANSIT_DAYS[city] ?? CITY_TRANSIT_DAYS["Lahore"]!;

  const etaRange = useMemo(() => {
    const today = new Date();
    const minDate = addBusinessDays(today, info.min);
    const maxDate = addBusinessDays(today, info.max);
    const fmt = (d: Date) =>
      d.toLocaleDateString("en-PK", { weekday: "short", month: "short", day: "numeric" });
    return `${fmt(minDate)} – ${fmt(maxDate)}`;
  }, [info]);

  return (
    <div className="mt-6 rounded-md border border-border bg-secondary/40 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
          <MapPin className="size-3.5 text-sage" /> Delivery Estimate
        </span>
        <select
          aria-label="Select delivery city"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="rounded-sm border border-border bg-background px-2.5 py-1 text-xs font-medium text-foreground focus-veloura"
        >
          {Object.keys(CITY_TRANSIT_DAYS).map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-medium text-foreground tabular-nums">
          Est. arrival: <span className="text-sage">{etaRange}</span>
        </span>
        <span className="text-[11px] text-muted-foreground">{info.label}</span>
      </div>
      <p className="mt-2 flex items-center gap-1.5 text-[11px] text-muted-foreground">
        <ShieldCheck className="size-3.5 text-sage shrink-0" />
        {info.cod ? "Cash on Delivery available · 7-day size exchange" : "Prepaid international express · Duties calculated at checkout"}
      </p>
    </div>
  );
}

// ── 5. Share Product Button (Product Detail Page) ────────────────────────────
export function ShareProductButton({ product }: { product: Product }) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: `${product.name} — VELOURA APPAREL`,
          text: product.description,
          url,
        });
        return;
      } catch {
        // user cancelled or unavailable, fall through to copy
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      toast.success("Product link copied!");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Could not copy link.");
    }
  };

  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      onClick={() => void handleShare()}
      className="gap-1.5 text-xs text-muted-foreground hover:text-foreground"
      aria-label="Share product"
    >
      {copied ? <Check className="size-3.5 text-sage" /> : <Share2 className="size-3.5" />}
      {copied ? "Copied" : "Share"}
    </Button>
  );
}

// ── 6. Sticky Add to Cart Bar (Product Detail Page) ──────────────────────────
export function StickyAddToCartBar({
  product,
  selectedSize,
  selectedColor,
  onAdd,
}: {
  product: Product;
  selectedSize: string;
  selectedColor: string;
  onAdd: () => void;
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 560);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-[66px] z-30 border-t border-border bg-background/95 px-4 py-3 backdrop-blur-md shadow-lg md:bottom-0 md:px-8">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <img
            src={product.images[0]}
            alt={product.name}
            className="hidden h-12 w-10 shrink-0 rounded-sm object-cover sm:block"
          />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-foreground">{product.name}</p>
            <p className="text-[11px] text-muted-foreground tabular-nums">
              {selectedColor} · {selectedSize} · {formatPrice(productPrice(product))}
            </p>
          </div>
        </div>
        <Button
          type="button"
          variant="editorial"
          size="sm"
          disabled={product.stock <= 0}
          onClick={onAdd}
          className="shrink-0 px-6"
        >
          {product.stock <= 0 ? "Out of Stock" : "Add to Bag"}
        </Button>
      </div>
    </div>
  );
}

// ── 7. Full Quick View Modal (from ProductCard) ──────────────────────────────
export function QuickViewModal({
  product,
  onClose,
}: {
  product: Product;
  onClose: () => void;
}) {
  const { addToCart, toggleWishlist, isWishlisted } = useVelouraStore();
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] ?? "One Size");
  const [selectedColor, setSelectedColor] = useState(product.colors[0] ?? "Black");
  const [activeImage, setActiveImage] = useState(0);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const wished = isWishlisted(product.id);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !sizeGuideOpen) onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, sizeGuideOpen]);

  return (
    <>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
        role="dialog"
        aria-modal="true"
        aria-labelledby="quick-view-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <div className="relative grid max-h-[90svh] w-full max-w-3xl overflow-y-auto rounded-md border border-border bg-background shadow-2xl md:grid-cols-[0.95fr_1.05fr]">
          <Button
            variant="glass"
            size="icon"
            onClick={onClose}
            aria-label="Close quick view"
            className="absolute right-3 top-3 z-10 rounded-full"
          >
            <X className="size-4" />
          </Button>

          <div className="relative bg-muted">
            <img
              src={product.images[activeImage] ?? product.images[0]}
              alt={product.name}
              className="aspect-[4/5] h-full w-full object-cover"
            />
            {product.images.length > 1 ? (
              <div className="absolute bottom-3 left-3 flex gap-1.5">
                {product.images.map((src, i) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setActiveImage(i)}
                    aria-label={`View image ${i + 1}`}
                    className={`h-12 w-10 overflow-hidden rounded-sm border transition-all ${
                      activeImage === i ? "border-primary ring-1 ring-primary" : "border-white/60 opacity-80"
                    }`}
                  >
                    <img src={src} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            ) : null}
          </div>

          <div className="flex flex-col justify-between p-6">
            <div>
              <p className="editorial-label">{product.category}</p>
              <h2 id="quick-view-title" className="mt-2 font-display text-3xl leading-tight">
                {product.name}
              </h2>
              <div className="mt-3 flex flex-wrap items-center gap-3 tabular-nums">
                <Price product={product} />
                <Rating product={product} />
              </div>
              <p className="mt-4 text-sm leading-6 text-muted-foreground line-clamp-3">
                {product.description}
              </p>

              <div className="mt-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  Color: <span className="text-foreground">{selectedColor}</span>
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {product.colors.map((c) => (
                    <Button
                      key={c}
                      type="button"
                      size="chip"
                      variant={selectedColor === c ? "editorial" : "outline"}
                      onClick={() => setSelectedColor(c)}
                    >
                      <span className={`swatch swatch-${c.toLowerCase()}`} /> {c}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="mt-5">
                <div className="flex items-center justify-between">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    Size: <span className="text-foreground">{selectedSize}</span>
                  </p>
                  <button
                    type="button"
                    onClick={() => setSizeGuideOpen(true)}
                    className="inline-flex items-center gap-1 text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground underline underline-offset-4 hover:text-foreground"
                  >
                    <Ruler className="size-3" /> Size guide
                  </button>
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {product.sizes.map((s) => (
                    <Button
                      key={s}
                      type="button"
                      size="chip"
                      variant={selectedSize === s ? "editorial" : "outline"}
                      onClick={() => setSelectedSize(s)}
                    >
                      {s}
                    </Button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-2.5 border-t border-border pt-4">
              <div className="flex gap-2">
                <Button
                  type="button"
                  variant="editorial"
                  className="flex-1"
                  disabled={product.stock <= 0}
                  onClick={() => {
                    addToCart(product, selectedSize, selectedColor, 1);
                    onClose();
                  }}
                >
                  Add to Bag
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={() => toggleWishlist(product.id)}
                  aria-label="Toggle wishlist"
                >
                  <Heart className={`size-4 ${wished ? "fill-current text-sage" : ""}`} />
                </Button>
              </div>
              <Link
                to="/product/$slug"
                params={{ slug: product.slug }}
                onClick={onClose}
                className="block text-center text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground underline underline-offset-4 hover:text-foreground"
              >
                View Full Product Details →
              </Link>
            </div>
          </div>
        </div>
      </div>

      {sizeGuideOpen ? (
        <InteractiveSizeGuideModal
          audience={product.audience}
          category={product.category}
          availableSizes={product.sizes}
          selectedSize={selectedSize}
          onSelectSize={(s) => setSelectedSize(s)}
          onClose={() => setSizeGuideOpen(false)}
        />
      ) : null}
    </>
  );
}

// ── 8. Global Product Comparison System (up to 3 items) ──────────────────────
const COMPARE_KEY = "veloura-compare-ids";

export function useCompareList() {
  const [ids, setIds] = useState<string[]>([]);

  useEffect(() => {
    const sync = () => {
      try {
        const stored = JSON.parse(localStorage.getItem(COMPARE_KEY) || "[]");
        if (Array.isArray(stored)) setIds(stored.slice(0, 3));
      } catch {
        setIds([]);
      }
    };
    sync();
    window.addEventListener("veloura-compare-change", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("veloura-compare-change", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const toggle = (productId: string, name?: string) => {
    let next: string[];
    if (ids.includes(productId)) {
      next = ids.filter((id) => id !== productId);
    } else if (ids.length >= 3) {
      toast.info("You can compare up to 3 items at a time.");
      return;
    } else {
      next = [...ids, productId];
      if (name) toast.success(`Added ${name} to compare.`);
    }
    try {
      localStorage.setItem(COMPARE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
    setIds(next);
    window.dispatchEvent(new Event("veloura-compare-change"));
  };

  const clear = () => {
    try {
      localStorage.removeItem(COMPARE_KEY);
    } catch {
      // ignore
    }
    setIds([]);
    window.dispatchEvent(new Event("veloura-compare-change"));
  };

  return { ids, toggle, clear };
}

export function CompareBar({ allProducts }: { allProducts: Product[] }) {
  const { ids, toggle, clear } = useCompareList();
  const { addToCart } = useVelouraStore();
  const [open, setOpen] = useState(false);

  const items = useMemo(
    () => ids.map((id) => allProducts.find((p) => p.id === id)).filter(Boolean) as Product[],
    [ids, allProducts]
  );

  if (!items.length) return null;

  return (
    <>
      <div className="fixed bottom-[72px] left-1/2 z-30 -translate-x-1/2 md:bottom-5">
        <div className="flex items-center gap-3 rounded-md border border-border bg-primary px-4 py-2.5 text-primary-foreground shadow-xl">
          <Scale className="size-4 shrink-0 text-sage" />
          <span className="whitespace-nowrap text-xs font-medium tabular-nums">
            {items.length} / 3 selected
          </span>
          <div className="hidden items-center gap-1.5 sm:flex">
            {items.map((p) => (
              <img
                key={p.id}
                src={p.images[0]}
                alt={p.name}
                className="h-7 w-6 rounded-sm object-cover ring-1 ring-white/25"
              />
            ))}
          </div>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => setOpen(true)}
            className="h-7 px-3 text-[11px]"
          >
            Compare
          </Button>
          <button
            type="button"
            aria-label="Clear compare list"
            onClick={clear}
            className="text-primary-foreground/70 hover:text-primary-foreground"
          >
            <X className="size-3.5" />
          </button>
        </div>
      </div>

      {open ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="compare-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          <div className="max-h-[90svh] w-full max-w-4xl overflow-auto rounded-md border border-border bg-background p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-border pb-4">
              <div>
                <p className="editorial-label">Side-by-Side</p>
                <h2 id="compare-modal-title" className="mt-1 font-display text-3xl">
                  Compare Pieces
                </h2>
              </div>
              <Button variant="ghost" size="icon" onClick={() => setOpen(false)} aria-label="Close comparison">
                <X className="size-5" />
              </Button>
            </div>

            <div className="mt-5 overflow-x-auto">
              <table className="w-full min-w-[560px] border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-border">
                    <th className="w-32 py-3 pr-4 font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                      Attribute
                    </th>
                    {items.map((p) => (
                      <th key={p.id} className="min-w-[180px] p-3 align-top">
                        <div className="relative">
                          <img src={p.images[0]} alt={p.name} className="aspect-[4/5] w-28 rounded-md object-cover" />
                          <button
                            type="button"
                            onClick={() => toggle(p.id)}
                            aria-label={`Remove ${p.name}`}
                            className="absolute right-1 top-1 rounded-full bg-background/90 p-1 text-foreground shadow"
                          >
                            <X className="size-3" />
                          </button>
                        </div>
                        <p className="mt-2 text-sm font-semibold text-foreground">{p.name}</p>
                        <div className="mt-2">
                          <Button
                            size="sm"
                            variant="editorial"
                            onClick={() => addToCart(p, p.sizes[0] ?? "One Size", p.colors[0] ?? "Black", 1)}
                          >
                            Add to Bag
                          </Button>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {(
                    [
                      ["Price", (p: Product) => <span className="tabular-nums font-semibold text-foreground"><Price product={p} /></span>],
                      ["Department", (p: Product) => p.audience],
                      ["Category", (p: Product) => p.category],
                      ["Rating", (p: Product) => <span className="tabular-nums">{p.rating} ★ ({p.reviewCount})</span>],
                      ["Fit", (p: Product) => p.fit],
                      ["Material", (p: Product) => p.material],
                      ["Care", (p: Product) => p.care],
                      ["Colors", (p: Product) => p.colors.join(", ")],
                      ["Sizes", (p: Product) => p.sizes.join(", ")],
                      ["Stock", (p: Product) => (p.stock > 0 ? `${p.stock} available` : "Sold out")],
                    ] as const
                  ).map(([label, getter]) => (
                    <tr key={label}>
                      <td className="py-3 pr-4 font-semibold uppercase tracking-[0.1em] text-muted-foreground">
                        {label}
                      </td>
                      {items.map((p) => (
                        <td key={p.id} className="p-3 text-muted-foreground leading-5">
                          {getter(p)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
