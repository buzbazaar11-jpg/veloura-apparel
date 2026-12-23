import { Logo } from "./logo";
import { MobileShoppingNav } from "./mobile-shopping-nav";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { CustomerExtras, ShoppingConfidence } from "./customer-confidence";
import { CouponInput, Price, Rating, QuickAdd, LiveReviews, ReviewForm } from "./shopping-ui";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import {
  Eye,
  Home,
  PackageCheck,
  Ruler,
  Scale,
  UserRound,
  Truck,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Pause,
  Play,
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  Heart,
  MapPin,
  Menu,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  SlidersHorizontal,
  Trash2,
  X,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import {
  articles,
  campaignImages,
  categories,
  categoryShowcase,
  colors,
  curatedCollections,
  defaultCustomerReviews,
  defaultHeroSlides,
  departmentCategories,
  departmentShowcase,
  formatPrice,
  kidsShoeSizes,
  kidsSizes,
  lookBundles,
  productPrice,
  shoeSizes,
  storeConfig,
  sizes,
  type Product,
} from "@/lib/veloura-data";
import { useVelouraStore, type CartItem, type Order } from "@/lib/veloura-store";
import { useSettings, useHeroSlides, useBlogPosts, useProducts, useCollections, useDeals, useCoupons, useReviews, apiEnabled, useCategories, usePopups } from "@/lib/api";
import { assetUrl, fromBackend } from "@/lib/live-catalog";
import { SHOP_DEPARTMENTS, normalizeAudience, matchesDepartment } from "@/lib/product-audience";
import { api, authStorage } from "@/lib/api";
import { useCurrency, CURRENCIES, getActiveCurrency, type CurrencyCode } from "@/lib/currency";
import { InteractiveSizeGuideModal } from "./size-guide-modal";
import {
  CartOrderNote,
  CartSmartUpsell,
  CompareBar,
  DeliveryEstimator,
  FreeShippingProgressBar,
  QuickViewModal,
  ShareProductButton,
  StickyAddToCartBar,
  useCompareList,
} from "./advanced-features";
import {
  BestsellersPowerGrid,
  CompactJournalStrip,
  DarkHotspotLookbook,
  DepartmentSwipeRail,
  FloatingBillboardFeature,
  HorizontalReviewsStrip,
  LuxuryBundleStrip,
  LuxuryMarqueeBar,
  LuxuryStoryHero,
  SplitPostersSection,
  StoryCirclesStrip,
} from "./luxury-home";

const bannerDrop = campaignImages.two;
const bannerAccessories = campaignImages.four;

export function SiteChrome() {
  const { data: productsData } = useProducts();
  const liveProducts = productsData?.products?.map(fromBackend) ?? [];
  return (
    <>
      <Navbar />
      <SearchOverlay />
      <CartDrawer />
      <MiniCart />
      <CompareBar allProducts={liveProducts} />
      <CustomerExtras />
      <MobileShoppingNav />
    </>
  );
}

export function Footer() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const { data } = useSettings();

  const shopLinks: Array<{ label: string; to: "/new-arrivals" | "/best-sellers" | "/sale" | "/shop"; search?: { department?: string; category?: string } }> = [
    { label: "Men", to: "/shop", search: { department: "Mens" } },
    { label: "Women", to: "/shop", search: { department: "Womens" } },
    { label: "Kids", to: "/shop", search: { department: "Kids" } },
    { label: "New Arrivals", to: "/new-arrivals" },
    { label: "Best Sellers", to: "/best-sellers" },
    { label: "Dresses", to: "/shop", search: { department: "Womens", category: "Dresses" } },
    { label: "Footwear", to: "/shop", search: { category: "Footwear" } },
    { label: "Handbags", to: "/shop", search: { department: "Womens", category: "Handbags" } },
    { label: "Kids Sets", to: "/shop", search: { department: "Kids", category: "Kids Sets" } },
    { label: "Sale", to: "/sale" },
  ];

  const exploreLinks: Array<{ label: string; to: "/collections" | "/journal" | "/about" | "/contact" }> = [
    { label: "Collections", to: "/collections" },
    { label: "Journal", to: "/journal" },
    { label: "Our Story", to: "/about" },
    { label: "Contact", to: "/contact" },
  ];

  const supportLinks: Array<{ label: string; to: "/track" | "/wishlist" | "/account" | "/contact" }> = [
    { label: "Track Order", to: "/track" },
    { label: "Wishlist", to: "/wishlist" },
    { label: "Account", to: "/account" },
    { label: "Sizing & Exchanges", to: "/contact" },
  ];

  const paymentMethods = ["Cash on Delivery", "JazzCash", "EasyPaisa", "Bank Transfer", "PKR"];

  return (
    <footer className="footer-obsidian relative w-full overflow-hidden bg-[#0F172A] text-white">
      {/* Top Private List Membership Strip (Cool Mist Light Band) */}
      <div className="border-t border-border bg-muted text-foreground">
        <div className="mx-auto grid max-w-[1440px] gap-8 px-5 py-14 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:px-12 lg:py-16">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-sage">
              The Private List
            </p>
            <h2 className="mt-2 font-display text-4xl leading-[1.02] text-foreground sm:text-5xl">
              First access to drops &amp; private edits.
            </h2>
            <p className="mt-3 max-w-md text-sm leading-6 text-muted-foreground">
              Join our quiet dispatch for seasonal releases, restocked sizes, and early member offers — no clutter, ever.
            </p>
          </div>

          <form
            className="w-full"
            onSubmit={(event) => {
              event.preventDefault();
              if (email.trim()) {
                setDone(true);
                setEmail("");
              }
            }}
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <label className="sr-only" htmlFor="footer-email">
                Email address
              </label>
              <input
                id="footer-email"
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Enter your email address"
                className="h-12 min-w-0 flex-1 rounded-full border border-input bg-white px-5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary"
              />
              <Button
                type="submit"
                size="lg"
                className="h-12 shrink-0 rounded-full bg-primary px-7 text-xs font-semibold uppercase tracking-[0.14em] text-primary-foreground hover:bg-sage"
              >
                Join List <ArrowRight className="size-3.5" />
              </Button>
            </div>
            {done ? (
              <p role="status" className="mt-3 flex items-center gap-1.5 text-xs font-medium text-sage">
                <Check className="size-3.5" /> Welcome — you are on the Veloura Apparel Private List.
              </p>
            ) : (
              <p className="mt-3 text-[11px] text-muted-foreground">
                Unsubscribe anytime. Zero spam, sent only when new collections drop.
              </p>
            )}
          </form>
        </div>
      </div>

      {/* Main Architectural Navigation Grid */}
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.15fr_1.85fr] lg:px-12">
        {/* Brand Identity & Socials */}
        <div>
          <Link to="/" aria-label="Veloura Apparel home" className="inline-block">
            <Logo className="justify-start text-left" />
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-6 text-slate-300">
            Modern wardrobe essentials for men, women, and kids — crafted around clean silhouettes, substantial fabrics, and effortless daily pairing.
          </p>
          <div className="mt-6 space-y-1.5 text-xs text-slate-400">
            <p>
              <a
                href={`mailto:${data?.settings?.contact_email || "support@velouraapparel.store"}`}
                className="hover:text-white transition-colors"
              >
                {data?.settings?.contact_email || "support@velouraapparel.store"}
              </a>
            </p>
            <p>{data?.settings?.address || "Lahore · Karachi · Islamabad — Nationwide Dispatch"}</p>
          </div>
          <div className="mt-6 flex flex-wrap gap-2.5 text-[11px] font-medium uppercase tracking-[0.14em]">
            <a
              className="rounded-full border border-white/15 px-3.5 py-1.5 text-slate-200 transition-colors hover:border-white hover:text-white"
              href={data?.settings?.instagram_url || "https://instagram.com"}
              target="_blank"
              rel="noreferrer"
            >
              Instagram
            </a>
            <a
              className="rounded-full border border-white/15 px-3.5 py-1.5 text-slate-200 transition-colors hover:border-white hover:text-white"
              href={data?.settings?.tiktok_url || "https://tiktok.com"}
              target="_blank"
              rel="noreferrer"
            >
              TikTok
            </a>
            {data?.settings?.facebook_url ? (
              <a
                className="rounded-full border border-white/15 px-3.5 py-1.5 text-slate-200 transition-colors hover:border-white hover:text-white"
                href={data.settings.facebook_url}
                target="_blank"
                rel="noreferrer"
              >
                Facebook
              </a>
            ) : null}
          </div>
        </div>

        {/* Navigation Columns */}
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#94B8B0]">Shop</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              {shopLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    className="hover:text-white transition-colors"
                    to={item.to}
                    {...(item.search ? { search: item.search as never } : {})}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#94B8B0]">Brand</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              {exploreLinks.map((item) => (
                <li key={item.label}>
                  <Link className="hover:text-white transition-colors" to={item.to}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#94B8B0]">Client Care</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              {supportLinks.map((item) => (
                <li key={item.label}>
                  <Link className="hover:text-white transition-colors" to={item.to}>
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => setSizeGuideOpen(true)}
                  className="hover:text-white transition-colors"
                >
                  Size Guide
                </button>
              </li>
              <li>
                <a className="hover:text-white transition-colors" href="/#shopping-help">
                  FAQs
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Legal, Payments & AM Enterprise Bar */}
      <div className="border-t border-white/10 px-5 py-6 sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-4 text-xs text-slate-400 lg:flex-row">
          <p>© {new Date().getFullYear()} Veloura Apparel. All rights reserved.</p>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {paymentMethods.map((method) => (
              <span
                key={method}
                className="rounded-sm border border-white/15 bg-white/[0.05] px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-slate-200"
              >
                {method}
              </span>
            ))}
          </div>

          <p>
            Built by{" "}
            <a
              href="https://amenterprise.tech"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-white underline underline-offset-4 transition-colors hover:text-[#94B8B0]"
            >
              AM Enterprise
            </a>
          </p>
        </div>
      </div>
      {sizeGuideOpen ? <InteractiveSizeGuideModal onClose={() => setSizeGuideOpen(false)} /> : null}
    </footer>
  );
}

export function CurrencySelector({ className = "" }: { className?: string }) {
  const [currency, setCurrency] = useCurrency();
  return (
    <div className={`relative inline-flex items-center ${className}`}>
      <select
        value={currency}
        onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
        aria-label="Select currency"
        className="appearance-none rounded-full border border-border/80 bg-secondary/80 py-1.5 pl-2.5 pr-6 text-[11px] font-bold uppercase tracking-wider text-foreground hover:bg-secondary focus-veloura cursor-pointer"
      >
        {Object.values(CURRENCIES).map((c) => (
          <option key={c.code} value={c.code} className="bg-background text-foreground text-xs py-1">
            {c.flag} {c.code} ({c.symbol})
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-2 top-1/2 size-3 -translate-y-1/2 text-muted-foreground" />
    </div>
  );
}

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const currentSearch = useRouterState({ select: (state) => (state.location.search || {}) as Record<string, string | undefined> });
  const activeDept = normalizeAudience(currentSearch["department"]);
  const home = pathname === "/";

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 40);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => setMobileOpen(false), [pathname, activeDept]);

  const { openSearch, openCart, cartCount, wishlist } = useVelouraStore();
  const { data: settingsData } = useSettings();
  const waNumber = settingsData?.settings?.whatsapp_number ?? "";

  const navLinks: Array<{ label: string; to: "/shop" | "/collections" | "/sale" | "/journal"; department?: "Mens" | "Womens" | "Kids" }> = [
    { label: "Men", to: "/shop", department: "Mens" },
    { label: "Women", to: "/shop", department: "Womens" },
    { label: "Kids", to: "/shop", department: "Kids" },
    { label: "Collections", to: "/collections" },
    { label: "Sale", to: "/sale" },
    { label: "Journal", to: "/journal" },
  ];

  const drawerLinks: Array<{ label: string; to: "/shop" | "/new-arrivals" | "/best-sellers" | "/collections" | "/sale" | "/journal" | "/track" | "/wishlist" | "/account" | "/about" | "/contact"; department?: "Mens" | "Womens" | "Kids" }> = [
    { label: "All Shop", to: "/shop" },
    { label: "New Arrivals", to: "/new-arrivals" },
    { label: "Best Sellers", to: "/best-sellers" },
    { label: "Collections", to: "/collections" },
    { label: "Sale", to: "/sale" },
    { label: "Journal", to: "/journal" },
    { label: "Track Order", to: "/track" },
    { label: "Wishlist", to: "/wishlist" },
    { label: "Account", to: "/account" },
    { label: "Our Story", to: "/about" },
    { label: "Contact", to: "/contact" },
  ];

  return (
    <header className={`store-header relative z-40 ${home ? "header-home" : "header-page"} ${scrolled ? "is-scrolled" : ""}`}>
      <div className="announcement bg-primary px-4 py-2 text-center text-[11px] font-medium tracking-[0.06em] text-primary-foreground whitespace-nowrap overflow-hidden text-ellipsis">
        {storeConfig.announcement}
      </div>
      <nav aria-label="Main navigation" className="nav-shell">
        {/* Desktop: 3-zone top bar */}
        <div className="hidden xl:flex w-full items-center justify-between gap-8">
          <Link to="/" aria-label="Veloura Apparel home" className="nav-logo focus-veloura shrink-0 flex items-center whitespace-nowrap">
            <Logo />
          </Link>

          <div className="flex items-center justify-center gap-7">
            {navLinks.map((item) => {
              const isActive = item.department
                ? pathname === "/shop" && activeDept === item.department
                : pathname === item.to;
              return (
                <Link
                  key={item.label}
                  to={item.to}
                  {...(item.department ? { search: { department: item.department } as never } : {})}
                  aria-current={isActive ? "page" : undefined}
                  className={`whitespace-nowrap shrink-0 text-[13px] font-medium tracking-[0.06em] transition-colors border-b pb-0.5 ${
                    isActive
                      ? "border-current opacity-100"
                      : "border-transparent opacity-85 hover:opacity-100 hover:border-current"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="nav-actions flex shrink-0 items-center justify-end gap-2">
            <CurrencySelector />
            <Button variant="ghost" size="icon" onClick={openSearch} aria-label="Search Veloura" className="nav-icon-btn">
              <Search className="size-4" />
            </Button>
            <Button asChild variant="ghost" size="icon" aria-label="Account" className="nav-icon-btn">
              <Link to="/account">
                <UserRound className="size-4" />
              </Link>
            </Button>
            <Button variant="ghost" size="icon" onClick={openCart} aria-label={`Open bag, ${cartCount} items`} className="relative nav-icon-btn">
              <ShoppingBag className="size-4" />
              {cartCount ? (
                <span className="absolute right-0 top-0 grid size-4 place-items-center rounded-full bg-primary text-[9px] font-bold text-primary-foreground tabular-nums">
                  {cartCount}
                </span>
              ) : null}
            </Button>
          </div>
        </div>

        {/* Mobile */}
        <div className="flex xl:hidden h-full w-full items-center justify-between gap-2">
          <div className="flex shrink-0 items-center gap-0.5">
            <Button
              variant="ghost"
              size="icon"
              className="menu-toggle nav-icon-btn size-10 shrink-0"
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
            >
              <Menu className="size-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={openSearch}
              aria-label="Search Veloura"
              className="nav-icon-btn size-10 shrink-0"
            >
              <Search className="size-5" />
            </Button>
          </div>

          <Link to="/" aria-label="Veloura Apparel home" className="nav-logo focus-veloura flex flex-1 max-w-[160px] min-w-0 items-center justify-center py-1 text-center">
            <Logo />
          </Link>

          <div className="flex shrink-0 items-center justify-end gap-0.5">
            <Button asChild variant="ghost" size="icon" className="nav-icon-btn size-10 shrink-0" aria-label="Track order">
              <Link to="/track">
                <PackageCheck className="size-5" />
              </Link>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={openCart}
              aria-label={`Open bag, ${cartCount} items`}
              className="relative nav-icon-btn size-10 shrink-0"
            >
              <ShoppingBag className="size-5" />
              {cartCount ? (
                <span className="absolute right-0.5 top-0.5 grid size-4 place-items-center rounded-full bg-primary text-[9px] font-bold text-primary-foreground tabular-nums">
                  {cartCount}
                </span>
              ) : null}
            </Button>
          </div>
        </div>
      </nav>

      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="right" className="z-50 flex w-[85vw] max-w-[340px] flex-col justify-between border-l border-border bg-background p-0">
          <SheetTitle className="sr-only">Veloura Apparel menu</SheetTitle>
          <div className="flex h-full flex-col overflow-y-auto p-6">
            <div className="flex items-center justify-center border-b border-border pb-4">
              <Logo />
            </div>

            <div className="mt-4">
              <p className="mb-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">Currency</p>
              <CurrencySelector className="w-full" />
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2">
              <Button variant="outline" size="sm" onClick={() => { setMobileOpen(false); openSearch(); }} className="gap-2">
                <Search className="size-4" /> Search
              </Button>
              <Button variant="outline" size="sm" onClick={() => { setMobileOpen(false); openCart(); }} className="gap-2">
                <ShoppingBag className="size-4" /> Bag ({cartCount})
              </Button>
            </div>

            <div className="mt-5">
              <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">Departments</p>
              <div className="grid grid-cols-3 gap-2">
                {departmentShowcase.map((dept) => (
                  <Link
                    key={dept.id}
                    to="/shop"
                    search={{ department: dept.department } as never}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-md border px-2 py-2.5 text-center text-xs font-semibold transition-colors ${
                      activeDept === dept.department
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-secondary text-foreground hover:border-primary/40"
                    }`}
                  >
                    {dept.name}
                  </Link>
                ))}
              </div>
            </div>

            <div className="mt-4 flex flex-col divide-y divide-border/60">
              {drawerLinks.map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between py-3 text-sm font-medium text-foreground hover:text-sage transition-colors"
                >
                  <span>{item.label}</span>
                  {item.label === "Wishlist" && wishlist.length > 0 ? (
                    <span className="text-xs font-semibold tabular-nums text-muted-foreground">
                      {wishlist.length}
                    </span>
                  ) : null}
                </Link>
              ))}
            </div>

            <div className="mt-auto border-t border-border/60 pt-5 text-xs text-muted-foreground">
              <p className="font-semibold text-foreground">Veloura Apparel</p>
              <p className="mt-1">Men · Women · Kids Essentials</p>
              {waNumber ? (
                <a
                  href={`https://wa.me/${waNumber}?text=Hello%20VELOURA%20APPAREL`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-block font-semibold text-sage underline underline-offset-4"
                >
                  WhatsApp Concierge
                </a>
              ) : null}
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </header>
  );
}

export function HomePage() {
  const { data: productsData } = useProducts();
  const liveProducts = productsData?.products?.map(fromBackend) ?? [];

  return (
    <main className="w-full overflow-x-clip">
      <LuxuryStoryHero />
      <StoryCirclesStrip />
      <LuxuryMarqueeBar />
      <FloatingBillboardFeature products={liveProducts} />
      <DepartmentSwipeRail products={liveProducts} />
      <DarkHotspotLookbook products={liveProducts} />
      <SplitPostersSection />
      <BestsellersPowerGrid products={liveProducts} />
      <LuxuryBundleStrip products={liveProducts} />
      <HorizontalReviewsStrip />
      <CompactJournalStrip />
      <ShoppingConfidence />
    </main>
  );
}

function DepartmentSection() {
  return (
    <section className="w-full bg-background border-b border-border">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <SectionHeader
          label="Shop by Department"
          title="Men, Women & Kids."
          action={<LinkText to="/shop">View all pieces →</LinkText>}
        />
        <div className="grid gap-5 md:grid-cols-3">
          {departmentShowcase.map((dept) => (
            <Link
              key={dept.id}
              to="/shop"
              search={{ department: dept.department } as never}
              className="group relative aspect-[4/5] overflow-hidden rounded-md bg-muted focus-veloura"
            >
              <img
                src={dept.image}
                alt={`${dept.name} collection`}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-white/80 tabular-nums">
                  {dept.countLabel}
                </p>
                <h3 className="mt-1 font-display text-4xl leading-none">{dept.name}</h3>
                <p className="mt-2 text-xs text-white/85">{dept.subtitle}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-white underline underline-offset-4">
                  Explore {dept.name} <ArrowRight className="size-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
function TrustStrip() {
  const { data } = useSettings();
  const freeAbove = data?.payment?.free_delivery_above ?? storeConfig.freeShippingThreshold;
  const items: [React.ElementType, string, string][] = [
    [Truck,       "Free delivery",     `From ${formatPrice(freeAbove)} on all orders`],
    [RotateCcw,   "Size guides",       "Measurements on every product"],
    [ShieldCheck, "Cash on Delivery",  "Available nationwide"],
    [Sparkles,    "Exclusive offers",  "Members get first access"],
  ];
  return (
    <section aria-label="Shopping benefits" className="border-y border-border bg-secondary overflow-hidden">
      {/* Desktop Divided Bar */}
      <div className="hidden md:flex mx-auto max-w-[1400px] divide-x divide-border">
        {items.map(([Icon, label, sub]) => (
          <div key={label} className="flex flex-1 items-center gap-3 px-6 py-4">
            <Icon className="size-5 shrink-0 text-sage" />
            <div>
              <p className="text-xs font-semibold text-foreground">{label}</p>
              <p className="text-[11px] text-muted-foreground">{sub}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Mobile Continuous Marquee */}
      <div className="flex md:hidden marquee-container py-3 bg-secondary">
        <div className="marquee-track flex items-center">
          {[...items, ...items, ...items].map(([Icon, label, sub], idx) => (
            <div key={`${label}-${idx}`} className="flex shrink-0 items-center gap-2.5 px-5">
              <Icon className="size-4 shrink-0 text-sage" />
              <div className="flex items-center gap-1.5 whitespace-nowrap">
                <span className="text-xs font-bold text-foreground">{label}:</span>
                <span className="text-[11px] text-muted-foreground">{sub}</span>
              </div>
              <span className="ml-4 text-border font-light select-none">|</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function StorefrontPopup() {
  const { data } = usePopups();
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const popup = data?.popups?.find((p) => p.active !== false);

  useEffect(() => {
    if (!popup) return;
    const key = `va_popup_dismissed_${popup.id}`;
    if (sessionStorage.getItem(key)) return;

    const delay = (popup.delay_seconds ?? 3) * 1000;
    const timer = setTimeout(() => {
      setOpen(true);
    }, delay);

    return () => clearTimeout(timer);
  }, [popup]);

  if (!popup || !open) return null;

  const handleDismiss = () => {
    if (popup) sessionStorage.setItem(`va_popup_dismissed_${popup.id}`, "1");
    setOpen(false);
  };

  const copyCoupon = () => {
    if (popup.coupon_code) {
      navigator.clipboard.writeText(popup.coupon_code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <Dialog open={open} onOpenChange={(val) => { if (!val) handleDismiss(); }}>
      <DialogContent className="max-w-[460px] p-0 overflow-hidden border border-border shadow-2xl rounded-2xl bg-card">
        <DialogTitle className="sr-only">{popup.title || "Special Offer"}</DialogTitle>
        <div className="relative p-6 sm:p-8 text-center flex flex-col items-center">
          <button
            onClick={handleDismiss}
            aria-label="Close offer"
            className="absolute right-4 top-4 rounded-full p-1.5 text-muted-foreground hover:bg-secondary hover:text-foreground transition"
          >
            <X className="size-4" />
          </button>

          {popup.badge && (
            <span className="inline-block px-3 py-1 mb-3 text-[10px] font-bold tracking-widest uppercase rounded-full bg-primary/10 text-primary">
              {popup.badge}
            </span>
          )}

          <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            {popup.title || "Enjoy 10% Off Your First Order"}
          </h3>

          <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
            {popup.message || "Use code WELCOME10 at checkout to save on all premium apparel."}
          </p>

          {popup.coupon_code && (
            <div className="mt-5 w-full bg-secondary/80 border border-dashed border-border rounded-xl p-3.5 flex items-center justify-between gap-3">
              <div className="text-left">
                <span className="block text-[10px] uppercase font-bold tracking-wider text-muted-foreground">PROMO CODE</span>
                <span className="text-base font-extrabold tracking-widest font-mono text-foreground">{popup.coupon_code}</span>
              </div>
              <Button size="sm" variant="outline" onClick={copyCoupon} className="font-semibold text-xs h-8">
                {copied ? <><Check className="size-3.5 mr-1 text-emerald-600" /> Copied!</> : "Copy Code"}
              </Button>
            </div>
          )}

          <div className="mt-6 w-full flex flex-col gap-2">
            <Button
              asChild
              className="w-full h-11 font-bold text-sm tracking-wide"
              onClick={handleDismiss}
            >
              <Link to={popup.cta_href || "/collections"}>
                {popup.cta_label || "Explore Collection"}
              </Link>
            </Button>
            <button
              onClick={handleDismiss}
              className="mt-1 text-xs text-muted-foreground hover:text-foreground transition underline-offset-4 hover:underline"
            >
              No thanks, continue browsing
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
const SkeletonCard = () => (
  <div className="animate-pulse">
    <div className="aspect-[4/5] rounded bg-secondary" />
    <div className="mt-3 h-4 w-3/4 rounded bg-secondary" />
    <div className="mt-2 h-3 w-1/2 rounded bg-secondary" />
  </div>
);

function SignatureEditShelf({ products: allProducts }: { products: Product[] }) {
  const [tab, setTab] = useState<"featured" | "Mens" | "Womens" | "Kids" | "under5k">("featured");

  const tabs: Array<{ id: typeof tab; label: string; href: "/shop"; department?: "Mens" | "Womens" | "Kids" }> = [
    { id: "featured", label: "Featured", href: "/shop" },
    { id: "Mens", label: "Men", href: "/shop", department: "Mens" },
    { id: "Womens", label: "Women", href: "/shop", department: "Womens" },
    { id: "Kids", label: "Kids", href: "/shop", department: "Kids" },
    { id: "under5k", label: "Under Rs. 5,000", href: "/shop" },
  ];

  const displayed = useMemo(() => {
    if (tab === "Mens") return allProducts.filter((p) => matchesDepartment(p.audience, "Mens")).slice(0, 8);
    if (tab === "Womens") return allProducts.filter((p) => matchesDepartment(p.audience, "Womens")).slice(0, 8);
    if (tab === "Kids") return allProducts.filter((p) => matchesDepartment(p.audience, "Kids")).slice(0, 8);
    if (tab === "under5k") return allProducts.filter((p) => productPrice(p) < 5000).slice(0, 8);
    return allProducts.filter((p) => p.featured).slice(0, 8);
  }, [allProducts, tab]);

  const activeTabMeta = tabs.find((t) => t.id === tab) ?? tabs[0]!;

  return (
    <section className="w-full border-t border-border bg-secondary">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
              The Signature Edit
            </p>
            <h2 className="mt-2 font-display text-4xl leading-tight sm:text-5xl text-balance">
              Core Pieces for Every Rotation.
            </h2>
          </div>

          <div role="tablist" aria-label="Filter signature edit" className="flex flex-wrap gap-1 rounded-md border border-border bg-background p-1">
            {tabs.map((item) => (
              <button
                key={item.id}
                role="tab"
                type="button"
                aria-selected={tab === item.id}
                onClick={() => setTab(item.id)}
                className={`whitespace-nowrap rounded-sm px-3.5 py-2 text-xs font-medium transition-colors focus-veloura ${
                  tab === item.id
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10">
          {displayed.length === 0 ? (
            <div className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
              {[0, 1, 2, 3].map((i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          ) : (
            <ProductGrid products={displayed} />
          )}
        </div>

        <div className="mt-12 flex justify-center">
          <Button asChild variant="outline" size="lg">
            <Link
              to={activeTabMeta.href}
              {...(activeTabMeta.department ? { search: { department: activeTabMeta.department } as never } : {})}
            >
              View all {activeTabMeta.label.toLowerCase()} <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

function FeaturedCampaignJackets() {
  return (
    <section className="w-full bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-[1440px] items-stretch lg:grid-cols-2">
        <div className="relative min-h-[380px] overflow-hidden bg-zinc-900 lg:min-h-[600px]">
          <img
            src={campaignImages.one}
            alt="Veloura Apparel charcoal wool jacket paired with tailored black trousers"
            width={1200}
            height={900}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-top"
          />
        </div>
        <div className="flex flex-col justify-center px-6 py-16 sm:px-10 lg:px-16 lg:py-24">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-primary-foreground/65">
            Outerwear Capsule
          </p>
          <h2 className="mt-4 font-display text-5xl leading-[1.05] text-primary-foreground sm:text-6xl text-balance">
            Built for the Layering Season.
          </h2>
          <p className="mt-6 max-w-md text-sm leading-7 text-primary-foreground/80">
            Full-grain matte black leather and compact wool zip silhouettes tailored with structured shoulders and tonal hardware — engineered to anchor the rest of your wardrobe.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <Button asChild variant="secondary" size="lg">
              <Link to="/shop" search={{ category: "Jackets" } as never}>
                Shop Jackets <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Link
              to="/collections"
              search={{ collection: "outerwear" } as never}
              className="text-xs font-semibold uppercase tracking-[0.14em] text-primary-foreground underline underline-offset-4 hover:text-primary-foreground/80 transition-colors"
            >
              Explore Capsule
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}


function SaleBanner(){
  const { data: dealsData } = useDeals();
  const deal = dealsData?.deals?.[0];
  if (apiEnabled && !deal) return null;
  const title = deal?.title ?? "Great fits.";
  const subtitle = deal?.subtitle ?? "Up to 30% less.";
  const desc = deal?.description ?? "Jackets, tees and trousers. Selected styles, with every saving shown.";
  const ctaLabel = deal?.cta_label ?? "Shop the deals";
  const ctaHref = (deal?.cta_href ?? "/sale") as "/sale";
  const img = deal?.image_url ? assetUrl(deal.image_url) : bannerDrop;
  return <section className="sale-banner relative overflow-hidden bg-primary"><img src={img} alt="Men wearing relaxed shirts and everyday trousers" width={1536} height={1024} loading="lazy" className="absolute inset-0 h-full w-full object-cover" /><div className="hero-shade absolute inset-0" /><div className="relative mx-auto max-w-[1500px] px-6 py-20 text-primary-foreground sm:px-12"><p className="text-xs uppercase">THE MEN'S SALE EDIT</p><h2 className="mt-4 max-w-lg font-display text-5xl sm:text-7xl">{title}<br />{subtitle}</h2><p className="mt-5 max-w-sm text-sm leading-6">{desc}</p><Button asChild variant="secondary" className="mt-7"><Link to={ctaHref}>{ctaLabel} <ArrowRight /></Link></Button></div></section>;
}
function HomeDeals(){
  const { applyCoupon } = useVelouraStore();
  const { data: couponsData } = useCoupons();
  const liveCoupons = couponsData?.coupons ?? [];
  const firstCoupon = liveCoupons[0] ?? null;
  const [selected, setSelected] = useState(false);
  // Only render when there is a real coupon from the database
  if (!firstCoupon) return null;
  const code = firstCoupon.code;
  const desc = firstCoupon.description ?? `Use ${code} on your next bag. One code per order.`;
  const discVal = firstCoupon.discount_value;
  const headline = firstCoupon.discount_type === 'percent' ? `Make it yours. Save ${discVal}%.` : `Make it yours. Save ${formatPrice(discVal)} off.`;
  return <section className="home-deals border-b border-border bg-secondary"><div className="store-section grid gap-8 md:grid-cols-[1fr_1fr]"><div><p className="editorial-label">YOUR FIRST LOOK</p><h2 className="mt-3 font-display text-4xl">{headline}</h2><p className="mt-3 text-sm leading-6 text-muted-foreground">{desc}</p><Button variant="outline" className="mt-5" onClick={()=>{ void applyCoupon(code).then(ok=>{ if(ok) setSelected(true); }); }}>{selected ? <Check /> : <Plus />}{selected ? `${code} applied` : `Apply ${code}`}</Button><p className="sr-only" role="status">{selected ? `${discVal}${firstCoupon.discount_type === 'percent' ? '%' : ''} discount applied to your bag.` : ''}</p></div><div className="border-t border-border pt-7 md:border-l md:border-t-0 md:pl-9 md:pt-0"><p className="editorial-label">EASY ON THE BUDGET</p><h2 className="mt-3 font-display text-4xl">Essentials under Rs. 5,000.</h2><p className="mt-3 text-sm leading-6 text-muted-foreground">Everyday tees and finishing touches, without the extra spend.</p><Button asChild className="mt-5"><Link to="/shop" search={{category:'T-Shirts'}}>Shop everyday tees <ArrowRight /></Link></Button></div></div></section>;
}
export function Reveal({ children, className = "", as = "div" }: { children: React.ReactNode; className?: string; as?: "div" | "section" }) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) { setVisible(true); io.disconnect(); }
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const Tag = as;
  return (
    <Tag ref={ref as React.Ref<HTMLDivElement>} className={`reveal ${visible ? "is-visible" : ""} ${className}`}>
      {children}
    </Tag>
  );
}

const prefersReducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function Tilt({ children, className = "", max = 6 }: { children: React.ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const onMove = (event: React.MouseEvent) => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(900px) rotateX(${(-py * max).toFixed(2)}deg) rotateY(${(px * max).toFixed(2)}deg)`;
  };
  const onLeave = () => { if (ref.current) ref.current.style.transform = ""; };
  return (
    <div ref={ref} className={`tilt ${className}`} onMouseMove={onMove} onMouseLeave={onLeave}>
      {children}
    </div>
  );
}

export function Parallax({ children, className = "", speed = 0.12 }: { children: React.ReactNode; className?: string; speed?: number }) {
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let raf = 0;
    const update = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const progress = (rect.top + rect.height / 2 - window.innerHeight / 2) / window.innerHeight;
      el.style.transform = `translateY(${(-progress * speed * 100).toFixed(2)}%)`;
    };
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, [speed]);
  return (
    <div ref={ref} className={`parallax-img ${className}`}>
      {children}
    </div>
  );
}

export function Magnetic({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const onMove = (event: React.MouseEvent) => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const rect = el.getBoundingClientRect();
    const dx = (event.clientX - rect.left - rect.width / 2) * 0.18;
    const dy = (event.clientY - rect.top - rect.height / 2) * 0.28;
    el.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
  };
  const onLeave = () => { if (ref.current) ref.current.style.transform = ""; };
  return (
    <div ref={ref} className={`magnetic inline-block ${className}`} onMouseMove={onMove} onMouseLeave={onLeave}>
      {children}
    </div>
  );
}

function MarqueeStrip() {
  const { data } = useSettings();
  const items = data?.settings?.marquee_items ?? [];
  if (!items.length) return null;
  const row = [...items, ...items];
  return (
    <div className="overflow-hidden border-y border-border bg-primary py-4 text-primary-foreground" aria-label="VELOURA APPAREL announcements">
      <div className="marquee-track flex w-max gap-12 whitespace-nowrap">
        {row.map((item, i) => (
          <span key={i} aria-hidden={i >= items.length} className="flex items-center gap-12 text-xs font-semibold uppercase tracking-[0.28em]">
            {item}
            <span className="h-1 w-1 rounded-full bg-sage" />
          </span>
        ))}
      </div>
    </div>
  );
}

// ── REBUILT: Deals Showcase — spec-compliant visual deal cards grid ──────────
function DealsShowcase() {
  const { data: dealsData } = useDeals();
  const deals = (dealsData?.deals ?? []).filter(d => d.title);
  if (!deals.length) return null;

  return (
    <section className="store-section">
      <SectionHeader
        label="SELECTED STYLES"
        title="Great Fits. Better Prices."
        action={<LinkText to="/sale">All deals</LinkText>}
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {deals.slice(0, 3).map(deal => (
          <Link
            key={deal.id}
            to={(deal.cta_href ?? "/sale") as "/sale"}
            className="group relative overflow-hidden rounded-[18px] bg-primary focus-veloura"
            style={{ minHeight: 280 }}
          >
            {deal.image_url && (
              <img
                src={assetUrl(deal.image_url)}
                alt={deal.title}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            )}
            <div className="hero-shade absolute inset-0" />
            <div className="relative flex h-full flex-col justify-end p-6 text-primary-foreground">
              {deal.badge && (
                <span className="mb-2 inline-flex w-fit items-center rounded-full bg-amber-400 px-2.5 py-0.5 text-xs font-bold text-amber-900">
                  {deal.badge}
                </span>
              )}
              <h3 className="font-display text-2xl leading-tight">{deal.title}</h3>
              {deal.subtitle && (
                <p className="mt-1 text-sm text-primary-foreground/80">{deal.subtitle}</p>
              )}
              <Button
                variant="secondary"
                size="sm"
                className="mt-4 w-fit"
                asChild
              >
                <span className="inline-flex items-center gap-1">
                  {deal.cta_label ?? "Shop now"} <ArrowRight className="size-4" />
                </span>
              </Button>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

// ── REBUILT: Collections Strip — spec-compliant horizontal scroll ────────────
function CollectionsStrip() {
  const { data: collectionsData } = useCollections();
  const dbCollections = (collectionsData?.collections ?? []).filter((c) => c.active !== false);
  const items = dbCollections.length
    ? dbCollections.map((c) => ({
        id: c.id,
        slug: c.slug,
        name: c.name,
        tagline: c.tagline ?? "",
        image: c.image_url ? assetUrl(c.image_url) : "",
      }))
    : curatedCollections;

  return (
    <section className="w-full border-t border-border bg-background">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <SectionHeader
          label="Curated Edits"
          title="Explore the Collections."
          action={<LinkText to="/collections">All collections →</LinkText>}
        />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {items.slice(0, 5).map((col) => (
            <Link
              key={col.id}
              to="/collections"
              search={{ collection: col.slug } as never}
              className="group relative aspect-[3/4] overflow-hidden rounded-md bg-muted focus-veloura"
            >
              {col.image ? (
                <img
                  src={col.image}
                  alt={col.name}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              ) : null}
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                <p className="font-display text-2xl leading-tight">{col.name}</p>
                {col.tagline ? (
                  <p className="mt-1 text-xs text-white/80 line-clamp-1">{col.tagline}</p>
                ) : null}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function CustomerReviewsSection() {
  const { data } = useReviews();
  const liveReviews = data?.reviews ?? [];
  const shown = liveReviews.length >= 3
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
    <section className="w-full border-t border-border bg-secondary">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
              Customer Feedback
            </p>
            <h2 className="mt-2 font-display text-4xl leading-tight sm:text-5xl text-balance">
              Worn & Reviewed Across Pakistan.
            </h2>
          </div>
          <p className="text-xs text-muted-foreground tabular-nums">
            4.8 / 5 average fit & fabric rating
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {shown.map((review) => (
            <blockquote
              key={review.id}
              className="flex flex-col justify-between rounded-md border border-border bg-card p-6"
            >
              <div>
                <p className="text-xs tracking-[0.16em] text-sage" aria-label={`${review.rating} out of 5 stars`}>
                  {"★".repeat(Math.min(5, Math.max(1, Math.round(review.rating))))}
                </p>
                <p className="mt-4 font-display text-2xl leading-snug text-foreground">
                  {review.title}
                </p>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  {review.body}
                </p>
              </div>
              <footer className="mt-6 border-t border-border/70 pt-4 text-xs text-muted-foreground">
                <span className="font-semibold text-foreground">{review.customer_name}</span>
                {" · "}
                <span>{review.city}</span>
                {review.item ? (
                  <>
                    {" · "}
                    <span>{review.item}</span>
                  </>
                ) : null}
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

function BrandStorySection() {
  return (
    <section className="w-full bg-background">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid overflow-hidden rounded-md border border-border lg:grid-cols-2 lg:items-stretch">
          <div className="relative min-h-[360px] overflow-hidden bg-muted lg:min-h-[500px]">
            <img
              src={campaignImages.two}
              alt="Veloura Apparel ivory shirt and sage overshirt styled with tailored trousers"
              width={1200}
              height={900}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-top"
            />
          </div>
          <div className="flex flex-col justify-center bg-card px-8 py-12 sm:px-12 lg:px-14">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
              Our Approach
            </p>
            <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl text-balance">
              Less Noise. More Character.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-7 text-muted-foreground">
              Veloura Apparel focuses on quiet proportions, dense natural cottons, and supple full-grain leather — pieces designed to sit cleanly in your daily rotation without loud branding or passing trends.
            </p>
            <div className="mt-8">
              <Button asChild variant="outline">
                <Link to="/about">
                  Discover Our Story <ArrowRight className="size-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}



function DropBanner() {
  const { data: dealsData } = useDeals();
  const deal = dealsData?.deals?.[1];
  if (apiEnabled && !deal) return null;
  const img = deal?.image_url ? assetUrl(deal.image_url) : bannerDrop;
  const ctaHref = (deal?.cta_href ?? "/collections") as "/collections";
  return (
    <Reveal as="section" className="px-5 sm:px-8 lg:px-12">
      <Link to={ctaHref} className="group relative mx-auto block h-[78vh] min-h-[520px] max-w-[1500px] overflow-hidden rounded-sm focus-veloura">
        <Parallax className="absolute inset-0" speed={0.1}>
          <img src={img} alt={deal?.title ?? "VELOURA APPAREL Drop"} width={1600} height={912} loading="lazy" className="h-full w-full scale-110 object-cover transition-transform duration-[1500ms] ease-out group-hover:scale-[1.16]" />
        </Parallax>
        <div className="absolute inset-0 bg-gradient-to-r from-primary/60 via-primary/15 to-transparent" />
        <div className="relative flex h-full flex-col justify-between p-8 text-primary-foreground sm:p-12 lg:p-16">
          {deal?.badge && <span className="glass-panel inline-flex w-fit items-center gap-2 rounded-full px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-foreground">
            <span className="pulse-dot h-2 w-2 rounded-full bg-sage" /> {deal.badge}
          </span>}
          <div className="max-w-xl">
            {deal?.subtitle && <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary-foreground/80">{deal.subtitle}</p>}
            <h2 className="mt-4 font-display text-6xl leading-[0.9] sm:text-8xl">{deal?.title ?? ''}</h2>
            {deal?.description && <p className="mt-5 max-w-sm text-base leading-7 text-primary-foreground/85">{deal.description}</p>}
            <span className="mt-8 inline-flex items-center gap-3 border-b border-primary-foreground pb-1 text-xs font-semibold uppercase tracking-[0.24em]">
              {deal?.cta_label ?? 'Shop the drop'} <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
            </span>
          </div>
        </div>
      </Link>
    </Reveal>
  );
}
function SplitBanners() {
  return (
    <section className="mx-auto grid max-w-[1500px] gap-5 px-5 py-20 sm:px-8 md:grid-cols-[1.1fr_0.9fr] lg:px-12">
      <Reveal>
        <Link to="/shop" className="lift group relative block h-[560px] overflow-hidden rounded-sm focus-veloura">
          <img src={bannerAccessories} alt="VELOURA APPAREL accessories: tote, sneakers and jewelry" width={1200} height={1408} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105" />
          <div className="absolute inset-x-5 bottom-5 glass-panel-strong rounded-sm p-6">
            <p className="editorial-label">The Finishing Edit</p>
            <h3 className="mt-2 font-display text-4xl leading-none">Accessories, considered.</h3>
            <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em]">Discover <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
          </div>
        </Link>
      </Reveal>
      <Reveal>
        <div className="flex h-[560px] flex-col gap-5">
          <Link to="/shop" className="lift group relative flex flex-1 flex-col justify-between overflow-hidden rounded-sm bg-sage p-8 text-primary-foreground focus-veloura">
            <p className="text-xs font-semibold uppercase tracking-[0.28em]">Members preview</p>
            <div>
              <p className="font-display text-7xl leading-none sm:text-8xl">15% <span className="text-4xl">off</span></p>
              <p className="mt-3 max-w-xs text-sm leading-6 text-primary-foreground/85">Your first VELOURA APPAREL order when you join the VELOURA APPAREL World.</p>
              <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em]">Shop now <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
            </div>
          </Link>
          <Link to="/journal" className="lift group relative flex-1 overflow-hidden rounded-sm focus-veloura">
            <img src={campaignImages.three} alt="VELOURA APPAREL Journal story" width={1600} height={1200} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105" />
            <div className="absolute inset-0 bg-primary/35" />
            <div className="relative flex h-full flex-col justify-end p-8 text-primary-foreground">
              <p className="text-xs font-semibold uppercase tracking-[0.28em]">VELOURA APPAREL Journal</p>
              <h3 className="mt-2 font-display text-4xl leading-none">Inside AW26</h3>
            </div>
          </Link>
        </div>
      </Reveal>
    </section>
  );
}

function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStart = useRef<number | null>(null);
  const { data: heroData } = useHeroSlides();

  const sourceSlides = heroData?.slides?.length ? heroData.slides : defaultHeroSlides;
  const slides = sourceSlides.map((s) => ({
    label: s.eyebrow ?? "",
    headline: s.title ?? "Refined Layers for Every Day.",
    text: s.description ?? "",
    cta: s.cta_label ?? "Shop the Collection",
    ctaHref: s.cta_href ?? "/shop",
    image: s.image_url ? assetUrl(s.image_url) : campaignImages.one,
  }));

  const slide = slides[index] ?? slides[0];

  useEffect(() => {
    if (paused || prefersReducedMotion() || slides.length <= 1) return;
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % slides.length), 6500);
    return () => window.clearInterval(timer);
  }, [paused, slides.length]);

  const go = (direction: number) => setIndex((i) => (i + direction + slides.length) % slides.length);
  if (!slide) return null;

  const isAccessoriesCta = slide.ctaHref.includes("category=Accessories");

  return (
    <section
      id="hero"
      aria-roledescription="carousel"
      aria-label="Veloura Apparel campaign"
      className="veloura-hero relative overflow-hidden bg-primary"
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
      {slides.map((hero, i) => (
        <img
          key={hero.headline || i}
          src={hero.image}
          alt={i === index ? hero.headline : ""}
          aria-hidden={i !== index}
          width={1600}
          height={1067}
          loading={i === 0 ? "eager" : "lazy"}
          fetchPriority={i === 0 ? "high" : "auto"}
          referrerPolicy="no-referrer"
          className={`hero-image absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
      <div className="hero-shade absolute inset-0" />
      <div className="hero-inner relative z-10 mx-auto flex h-full max-w-[1440px] flex-col justify-end text-primary-foreground">
        <div key={index} className="hero-stagger hero-copy max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/85">
            {slide.label}
          </p>
          <h1 className="hero-title mt-4 font-display font-normal text-white text-balance">
            {slide.headline}
          </h1>
          <p className="mt-5 max-w-lg text-sm leading-7 text-white/85 sm:text-base">
            {slide.text}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <Button
              asChild
              size="lg"
              className="bg-white text-black font-semibold px-7 hover:bg-neutral-200 transition-colors"
            >
              {isAccessoriesCta ? (
                <Link to="/shop" search={{ category: "Accessories" } as never}>
                  {slide.cta} <ArrowRight className="size-4" />
                </Link>
              ) : (
                <Link to={(slide.ctaHref.startsWith("/") ? slide.ctaHref : "/shop") as "/shop" | "/new-arrivals" | "/collections" | "/sale"}>
                  {slide.cta} <ArrowRight className="size-4" />
                </Link>
              )}
            </Button>
            <Link
              to="/new-arrivals"
              className="text-xs font-semibold uppercase tracking-[0.16em] text-white underline underline-offset-4 hover:text-white/80 transition-colors"
            >
              Explore New Arrivals
            </Link>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-t border-white/25 pt-4">
          <div className="flex items-center gap-3">
            <span className="text-xs tabular-nums text-white/90">
              {String(index + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
            </span>
            {slides.map((h, i) => (
              <button
                key={h.headline || i}
                type="button"
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === index}
                onClick={() => setIndex(i)}
                className="flex h-6 items-center px-1 focus-veloura"
              >
                <span className={`block h-0.5 w-6 transition-colors ${i === index ? "bg-white" : "bg-white/35"}`} />
              </button>
            ))}
          </div>
          <div className="flex items-center">
            <Button
              variant="ghost"
              size="icon"
              className="text-white hover:bg-white/15 hover:text-white"
              aria-label={paused ? "Play hero slides" : "Pause hero slides"}
              onClick={() => setPaused((v) => !v)}
            >
              {paused ? <Play className="size-4" /> : <Pause className="size-4" />}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="text-white hover:bg-white/15 hover:text-white"
              onClick={() => go(-1)}
              aria-label="Previous hero slide"
            >
              <ArrowLeft className="size-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="text-white hover:bg-white/15 hover:text-white"
              onClick={() => go(1)}
              aria-label="Next hero slide"
            >
              <ArrowRight className="size-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
export function SectionHeader({ label, title, action }: { label: string; title: string; action?: React.ReactNode }) {
  return (
    <div className="mb-8 grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4">
      <div>
        <p className="editorial-label">{label}</p>
        <h2 className="mt-2 font-display text-4xl leading-tight sm:text-6xl">{title}</h2>
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

function LinkText({ to, children }: { to: "/shop" | "/journal" | "/about" | "/collections" | "/new-arrivals" | "/best-sellers" | "/sale"; children: React.ReactNode }) {
  return (
    <Link to={to} className="focus-veloura text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground hover:text-foreground">
      {children}
    </Link>
  );
}

export function ProductGrid({ products: shownProducts }: { products: Product[] }) {
  return <div className="grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-3 lg:grid-cols-4">{shownProducts.map((product) => <ProductCard key={product.id} product={product} />)}</div>;
}

export function ProductCard({ product }: { product: Product }) {
  const { toggleWishlist, isWishlisted } = useVelouraStore();
  const { ids: compareIds, toggle: toggleCompare } = useCompareList();
  const wished = isWishlisted(product.id);
  const compared = compareIds.includes(product.id);
  const [quickOpen, setQuickOpen] = useState(false);
  const [quickViewOpen, setQuickViewOpen] = useState(false);

  // Single quiet label max per card (no stacked badge sandwich)
  const tagLabel =
    product.salePrice && product.price > product.salePrice
      ? `−${Math.round((1 - product.salePrice / product.price) * 100)}%`
      : product.newArrival
        ? "New"
        : product.bestSeller
          ? "Bestseller"
          : null;

  return (
    <article className="group relative flex flex-col">
      <Link to="/product/$slug" params={{ slug: product.slug }} className="focus-veloura block">
        <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-muted">
          <img
            src={product.images[0] ?? ""}
            alt={product.name}
            width={900}
            height={1125}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          {product.images[1] ? (
            <img
              src={product.images[1]}
              alt={`${product.name} alternate view`}
              width={900}
              height={1125}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />
          ) : null}
          {tagLabel ? (
            <span className="absolute left-3 top-3 rounded-sm bg-background/90 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-foreground backdrop-blur-sm tabular-nums">
              {tagLabel}
            </span>
          ) : null}
        </div>
      </Link>

      {/* Stacked clean action icons */}
      <div className="absolute right-3 top-3 flex flex-col gap-1.5">
        <Button
          variant="glass"
          size="icon"
          className="h-8 w-8 rounded-full"
          onClick={() => toggleWishlist(product.id)}
          aria-label={wished ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
        >
          <Heart className={`size-4 ${wished ? "fill-current text-sage" : ""}`} />
        </Button>
        <Button
          variant="glass"
          size="icon"
          className="h-8 w-8 rounded-full opacity-0 transition-opacity duration-200 group-hover:opacity-100 focus-visible:opacity-100"
          onClick={() => setQuickViewOpen(true)}
          aria-label={`Quick view ${product.name}`}
          title="Quick View"
        >
          <Eye className="size-3.5" />
        </Button>
        <Button
          variant="glass"
          size="icon"
          className={`h-8 w-8 rounded-full transition-opacity duration-200 ${
            compared
              ? "opacity-100 ring-1 ring-sage text-sage"
              : "opacity-0 group-hover:opacity-100 focus-visible:opacity-100"
          }`}
          onClick={() => toggleCompare(product.id, product.name)}
          aria-label={compared ? `Remove ${product.name} from compare` : `Compare ${product.name}`}
          title={compared ? "Remove from compare" : "Compare"}
        >
          <Scale className="size-3.5" />
        </Button>
      </div>

      <div className="mt-3.5 flex flex-1 flex-col">
        <p className="text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
          {product.category}
        </p>
        <Link
          to="/product/$slug"
          params={{ slug: product.slug }}
          className="mt-1 block text-sm font-semibold leading-snug text-foreground hover:text-sage transition-colors"
        >
          {product.name.replace(/^VEL[0O]URA APPAREL\s+/i, "")}
        </Link>
        <div className="mt-1.5 tabular-nums">
          <Price product={product} />
        </div>
        <div className="mt-2.5 flex items-center gap-1.5">
          {product.colors.map((color) => (
            <span title={color} key={color} className={`swatch swatch-${color.toLowerCase()}`} />
          ))}
        </div>
        <div className="mt-auto pt-4">
          <Button
            variant="outline"
            size="sm"
            className="w-full"
            onClick={() => setQuickOpen(true)}
          >
            Quick Add <Plus className="size-3.5" />
          </Button>
        </div>
      </div>
      {quickOpen ? <QuickAdd product={product} onClose={() => setQuickOpen(false)} /> : null}
      {quickViewOpen ? <QuickViewModal product={product} onClose={() => setQuickViewOpen(false)} /> : null}
    </article>
  );
}

function CompactProduct({ product }: { product: Product }) {
  return (
    <Link to="/product/$slug" params={{ slug: product.slug }} className="group focus-veloura block">
      <div className="aspect-[4/5] overflow-hidden rounded-sm bg-muted">
        <img src={product.images[0]} alt={product.name} width={600} height={750} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
      </div>
      <p className="mt-3 text-sm font-semibold">{product.name}</p>
      <p className="text-sm text-muted-foreground">{formatPrice(product.price)}</p>
    </Link>
  );
}

function Badge({ children }: { children: React.ReactNode }) {
  return <span className="rounded-full glass-panel px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.14em]">{children}</span>;
}

function BentoTile({ to, search, img, alt, tag, title, note, className = "" }: { to: string; search?: Record<string, string>; img?: string | undefined; alt: string; tag: string; title: string; note?: string; className?: string }) {
  return <Link to={to} search={search as never} className={`bento-tile group focus-veloura ${className}`}>
    {img ? <img src={img} alt={alt} width={900} height={1100} loading="lazy" className="bento-img" /> : null}
    <div className="bento-shade" />
    <span className="bento-tag">{tag}</span>
    <div className="bento-copy"><h3>{title}</h3>{note ? <p>{note}</p> : null}</div>
    <span className="bento-arrow" aria-hidden="true"><ArrowRight className="size-4" /></span>
  </Link>;
}

function CategorySection({ liveProducts: _liveProducts }: { liveProducts: Product[] }) {
  const [activeDept, setActiveDept] = useState<(typeof SHOP_DEPARTMENTS)[number]>("Mens");
  const items = departmentCategories[activeDept];
  const deptLabel = activeDept === "Mens" ? "Men" : activeDept === "Womens" ? "Women" : "Kids";

  return (
    <section className="w-full bg-background">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="editorial-label">Shop by Category</p>
            <h2 className="mt-2 font-display text-4xl leading-tight sm:text-5xl">
              {deptLabel}&rsquo;s Essentials, by Piece.
            </h2>
          </div>

          <div role="tablist" aria-label="Choose department categories" className="flex w-fit gap-1 rounded-md border border-border bg-secondary p-1">
            {SHOP_DEPARTMENTS.map((dept) => {
              const label = dept === "Mens" ? "Men" : dept === "Womens" ? "Women" : "Kids";
              return (
                <button
                  key={dept}
                  role="tab"
                  type="button"
                  aria-selected={activeDept === dept}
                  onClick={() => setActiveDept(dept)}
                  className={`whitespace-nowrap rounded-sm px-4 py-2 text-xs font-medium transition-colors focus-veloura ${
                    activeDept === dept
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

        <div className={`grid grid-cols-2 gap-4 sm:grid-cols-3 ${items.length >= 6 ? "lg:grid-cols-6" : "lg:grid-cols-5"}`}>
          {items.map((cat) => (
            <Link
              key={`${activeDept}-${cat.name}`}
              to="/shop"
              search={{ department: activeDept, category: cat.slug } as never}
              className="group flex flex-col focus-veloura"
            >
              <div className="relative aspect-[3/4] overflow-hidden rounded-md bg-muted">
                <img
                  src={cat.image}
                  alt={`${deptLabel} ${cat.name}`}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <p className="mt-3 font-display text-xl leading-tight text-foreground group-hover:text-sage transition-colors">
                {cat.name}
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground">{cat.subtitle}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function EditorialBanner() {
  const { data: dealsData } = useDeals();
  const deal = dealsData?.deals?.[2];
  if (apiEnabled && !deal) return null;
  const img = deal?.image_url ? assetUrl(deal.image_url) : campaignImages.one;
  const ctaHref = (deal?.cta_href ?? "/collections") as "/collections";
  return <section className="mens-editorial relative overflow-hidden bg-primary"><img src={img} alt={deal?.title ?? "Men's signature jacket with everyday trousers"} width={1536} height={1024} loading="lazy" className="absolute inset-0 h-full w-full object-cover" /><div className="hero-shade absolute inset-0" /><div className="relative mx-auto max-w-[1500px] px-6 py-20 text-primary-foreground sm:px-12"><p className="text-xs uppercase">{deal?.subtitle ?? "ONE WARDROBE. MORE POSSIBILITIES."}</p><h2 className="mt-4 max-w-lg font-display text-5xl sm:text-7xl">{deal?.title ?? "From workday to weekend."}</h2><p className="mt-5 max-w-sm text-sm leading-6">{deal?.description ?? "Start with the essentials. Build a look that feels like you."}</p><Button asChild variant="secondary" className="mt-7"><Link to={ctaHref}>{deal?.cta_label ?? "Find your look"} <ArrowRight /></Link></Button></div></section>;
}
function FeaturedProducts() {
  const { data: productsData } = useProducts();
  const liveProducts = productsData?.products?.map(fromBackend) ?? [];
  const featured = liveProducts.filter((product) => product.featured).slice(0, 4);
  const large = featured[0];
  const rest = featured.slice(1);
  if (!large) return null;
  return (
    <section className="bg-secondary py-20">
      <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12">
        <SectionHeader label="Featured Products" title="An editorial edit" />
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <Link to="/product/$slug" params={{ slug: large.slug }} className="group focus-veloura relative min-h-[640px] overflow-hidden rounded-sm">
            <img src={large.images[0]} alt={large.name} width={1200} height={1400} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.025]" />
            <div className="absolute bottom-6 left-6 rounded-sm glass-panel p-5">
              <p className="editorial-label">Signature piece</p>
              <h3 className="mt-2 font-display text-4xl">{large.name}</h3>
              <p className="mt-2 text-sm">{formatPrice(large.price)}</p>
            </div>
          </Link>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
            <img src={campaignImages.four} alt="VELOURA APPAREL accessories edit" width={1600} height={1200} loading="lazy" className="hidden min-h-[300px] rounded-sm object-cover lg:block" />
            <div className="grid gap-6 sm:grid-cols-3 lg:grid-cols-3">
              {rest.map((product) => (
                <CompactProduct key={product.id} product={product} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function BuildYourLook({ liveProducts: propProducts }: { liveProducts?: Product[] } = {}) {
  const { data: productsData } = useProducts();
  const liveProducts = propProducts ?? (productsData?.products?.map(fromBackend) ?? []);
  const [bundleId, setBundleId] = useState(lookBundles[0]!.id);
  const { addManyToCart } = useVelouraStore();

  const activeBundle = lookBundles.find((b) => b.id === bundleId) ?? lookBundles[0]!;
  const items = activeBundle.slugs
    .map((slug) => liveProducts.find((p) => p.slug === slug))
    .filter((p): p is Product => Boolean(p));

  if (items.length === 0) return null;

  const bundleTotal = items.reduce((sum, item) => sum + productPrice(item), 0);

  return (
    <section className="w-full bg-background">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
              Complete the Outfit
            </p>
            <h2 className="mt-2 font-display text-4xl leading-tight sm:text-5xl text-balance">
              Build a Balanced 3-Piece Look.
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-6 text-muted-foreground">
              {activeBundle.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap gap-1 rounded-md border border-border bg-secondary p-1">
            {lookBundles.map((bundle) => (
              <button
                key={bundle.id}
                type="button"
                aria-pressed={bundleId === bundle.id}
                onClick={() => setBundleId(bundle.id)}
                className={`whitespace-nowrap rounded-sm px-3.5 py-2 text-xs font-medium transition-colors focus-veloura ${
                  bundleId === bundle.id
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {bundle.name}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {items.map((product) => (
            <Link
              key={product.id}
              to="/product/$slug"
              params={{ slug: product.slug }}
              className="group flex flex-col focus-veloura"
            >
              <div className="aspect-[4/5] overflow-hidden rounded-md bg-muted">
                <img
                  src={product.images[0] ?? ""}
                  alt={product.name}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="mt-3 flex items-baseline justify-between gap-3">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
                    {product.category}
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-foreground group-hover:text-sage transition-colors">
                    {product.name}
                  </p>
                </div>
                <p className="shrink-0 text-sm font-semibold tabular-nums text-foreground">
                  {formatPrice(productPrice(product))}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.14em] text-muted-foreground">
              3-Piece Look Total
            </p>
            <p className="mt-1 font-display text-3xl tabular-nums text-foreground">
              {formatPrice(bundleTotal)}
            </p>
          </div>
          <Button
            variant="editorial"
            size="lg"
            onClick={() => addManyToCart(items.map((product) => ({ product })))}
          >
            Add Complete Look to Bag <ArrowRight className="size-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}

function JournalPreview() {
  const { data } = useBlogPosts();
  const liveArticles = data?.posts?.length
    ? data.posts.map((p) => ({
        slug: p.slug,
        title: p.title,
        description: p.excerpt ?? "",
        image: p.image_url ? assetUrl(p.image_url) : campaignImages.one,
        category: p.category ?? "Journal",
      }))
    : articles.slice(0, 3);

  if (!liveArticles.length) return null;

  return (
    <section className="w-full border-t border-border bg-background">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <SectionHeader
          label="The Veloura Journal"
          title="Notes on Modern Dressing."
          action={<LinkText to="/journal">Read journal →</LinkText>}
        />
        <div className="grid gap-8 md:grid-cols-3">
          {liveArticles.slice(0, 3).map((article) => (
            <article key={article.slug} className="group flex flex-col">
              <Link to="/journal/$slug" params={{ slug: article.slug }} className="focus-veloura block">
                <div className="aspect-[16/10] overflow-hidden rounded-md bg-muted">
                  <img
                    src={article.image}
                    alt={article.title}
                    width={900}
                    height={560}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <p className="mt-4 text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
                  {article.category}
                </p>
                <h3 className="mt-2 font-display text-2xl leading-snug text-foreground group-hover:text-sage transition-colors">
                  {article.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted-foreground">
                  {article.description}
                </p>
                <span className="mt-4 inline-block text-xs font-semibold uppercase tracking-[0.14em] underline underline-offset-4">
                  Read article
                </span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutPreview() {
  return (
    <section className="bg-secondary py-20">
      <div className="mx-auto grid max-w-[1500px] gap-8 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:px-12">
        <img src={campaignImages.two} alt="VELOURA APPAREL everyday design story" width={1600} height={1200} loading="lazy" className="min-h-[520px] w-full rounded-sm object-cover" />
        <div className="flex flex-col justify-center">
          <p className="editorial-label">About VELOURA APPAREL</p>
          <h2 className="mt-4 font-display text-5xl leading-none sm:text-7xl">DESIGNED FOR EVERYDAY.</h2>
          <p className="mt-6 max-w-md leading-7 text-muted-foreground">VELOURA APPAREL creates modern essentials focused on clean silhouettes, thoughtful details and effortless style.</p>
          <Button asChild variant="outline" className="mt-8 w-fit">
            <Link to="/about">Our Story</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

export function NewsletterBand() {
  const [email, setEmail] = useState("");
  const [success, setSuccess] = useState(false);
  return (
    <section className="bg-primary text-primary-foreground px-5 py-20 sm:px-8 lg:px-12">
      <form
        className="mx-auto max-w-4xl text-center"
        onSubmit={(event) => {
          event.preventDefault();
          if (email.trim()) setSuccess(true);
        }}
      >
        <p className="editorial-label text-primary-foreground/70">Newsletter</p>
        <h2 className="mt-4 font-display text-5xl leading-none text-primary-foreground sm:text-7xl">JOIN THE VELOURA LIST</h2>
        <p className="mx-auto mt-5 max-w-xl leading-7 text-primary-foreground/70">Get first access to new collections, exclusive drops and stories from VELOURA APPAREL.</p>
        <div className="mx-auto mt-8 flex max-w-xl gap-2 border-b border-primary-foreground/30 pb-2">
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <input id="newsletter-email" type="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Email address" className="min-w-0 flex-1 bg-transparent text-center outline-hidden placeholder:text-muted-foreground focus-veloura sm:text-left" />
          <Button type="submit" variant="secondary" size="sm">
            Subscribe
          </Button>
        </div>
        {success ? <p className="mt-4 text-sm text-sage">You are subscribed to VELOURA APPAREL.</p> : null}
      </form>
    </section>
  );
}

export function ArticleCard({ article }: { article: (typeof articles)[number] }) {
  return (
    <article className="group">
      <div className="aspect-[4/5] overflow-hidden rounded-sm bg-muted">
        <img src={article.image} alt={article.title} width={900} height={1125} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.035]" />
      </div>
      <p className="mt-4 editorial-label">{article.category}</p>
      <h3 className="mt-2 font-display text-3xl leading-tight">{article.title}</h3>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">{article.description}</p>
      <Link to="/journal/$slug" params={{ slug: article.slug }} className="focus-veloura mt-3 inline-block text-xs font-semibold uppercase tracking-[0.18em] underline underline-offset-4">
        Read
      </Link>
    </article>
  );
}

export function ShopPage({ mode = "all", initialCategory = "All" }: { mode?: "all" | "new" | "best" | "sale"; initialCategory?: string }) {
  const { data: productsData } = useProducts();
  const liveProducts = productsData?.products?.map(fromBackend) ?? [];
  const routerState = useRouterState();
  const searchParams = (routerState.location.search || {}) as Record<string, string | undefined>;
  const department = normalizeAudience(searchParams['department']);
  const activeUrlCat = searchParams['category'] || initialCategory;
  const [query, setQuery] = useState(searchParams['q'] || "");
  const [category, setCategory] = useState(activeUrlCat);
  useEffect(() => {
    if (searchParams['category']) setCategory(searchParams['category']);
    else setCategory(initialCategory);
    setQuery(searchParams['q'] || "");
    setLimit(12);
    setSize("All");
    setColor("All");
    setPrice("All");
    setAvailability("All");
  }, [searchParams['category'], searchParams['department'], searchParams['q'], initialCategory]);
  const [limit,setLimit]=useState(12);
  const [size, setSize] = useState("All");
  const [color, setColor] = useState("All");
  const [price, setPrice] = useState("All");
  const [availability, setAvailability] = useState("All");
  const [sort, setSort] = useState("Featured");
  const [mobileFilters, setMobileFilters] = useState(false);

  const filtered = useMemo(() => {
    let list = liveProducts.filter((product) => {
      const matchesQuery = [product.name, product.category, product.description, product.tags.join(" ")].join(" ").toLowerCase().includes(query.toLowerCase());
      const normCat = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
      const matchesCategory =
        category === "All" ||
        product.category === category ||
        (normalizeAudience(category) != null && normalizeAudience(product.audience) === normalizeAudience(category)) ||
        normCat(product.category) === normCat(category) ||
        (normCat(category).includes("leather") && normCat(product.category).includes("leather")) ||
        (category === "New Arrivals" && product.newArrival) ||
        (category === "Sale" && Boolean(product.salePrice));
      const matchesMode = mode === "all" || mode === "new" && product.newArrival || mode === "best" && product.bestSeller || mode === "sale" && Boolean(product.salePrice);
      const matchesSize = size === "All" || product.sizes.includes(size);
      const matchesColor = color === "All" || product.colors.includes(color);
      const matchesPrice = price === "All" || (price === "Under Rs. 4,000" ? productPrice(product) < 4000 : price === "Rs. 4,000–8,000" ? productPrice(product) >= 4000 && productPrice(product) <= 8000 : productPrice(product) > 8000);
      const matchesAvailability = availability === "All" || (availability === "In Stock" ? product.stock > 0 : product.stock > 0 && product.stock < 8);
      const matchesAudience = !department || matchesDepartment(product.audience, department);
      return matchesAudience && matchesMode && matchesQuery && matchesCategory && matchesSize && matchesColor && matchesPrice && matchesAvailability;
    });
    if (sort === "Newest") list = [...list].sort((a, b) => Number(b.newArrival) - Number(a.newArrival));
    if (sort === "Price: Low to High") list = [...list].sort((a, b) => productPrice(a) - productPrice(b));
    if (sort === "Price: High to Low") list = [...list].sort((a, b) => productPrice(b) - productPrice(a));
    if (sort === "Featured") list = [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
    if (sort === "Best Rated") list = [...list].sort((a,b)=>b.rating-a.rating);
    if (sort === "Best Selling") list = [...list].sort((a,b)=>b.reviewCount-a.reviewCount);
    return list;
  }, [liveProducts, department, query, category, size, color, price, availability, sort, mode]);

  const filters = (
    <FilterPanel
      query={query}
      setQuery={setQuery}
      category={category}
      setCategory={setCategory}
      size={size}
      setSize={setSize}
      color={color}
      setColor={setColor}
      price={price}
      setPrice={setPrice}
      availability={availability}
      setAvailability={setAvailability}
      sort={sort}
      setSort={setSort}
      department={department}
    />
  );

  const departmentLabel = department === "Mens" ? "MEN" : department === "Womens" ? "WOMEN" : department === "Kids" ? "KIDS" : null;

  return (
    <main className="mx-auto max-w-[1500px] px-5 pb-20 pt-32 sm:px-8 lg:px-12">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="editorial-label">Shop</p>
          <h1 className="mt-3 font-display text-6xl leading-none sm:text-8xl">
            {departmentLabel ?? (mode === "new" ? "NEW ARRIVALS" : mode === "best" ? "BEST SELLERS" : mode === "sale" ? "THE SALE EDIT" : "SHOP VELOURA APPAREL")}
          </h1>
        </div>
        <p className="text-sm text-muted-foreground tabular-nums">{filtered.length} pieces</p>
      </div>

      {/* Department switcher */}
      {mode === "all" ? (
        <div role="tablist" aria-label="Filter by department" className="mb-8 flex flex-wrap gap-2">
          <Link
            to="/shop"
            search={{} as never}
            className={`rounded-md border px-4 py-2 text-xs font-medium transition-colors ${
              !department
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-secondary text-foreground hover:border-primary/40"
            }`}
          >
            All Departments
          </Link>
          {SHOP_DEPARTMENTS.map((dept) => {
            const label = dept === "Mens" ? "Men" : dept === "Womens" ? "Women" : "Kids";
            const active = department === dept;
            return (
              <Link
                key={dept}
                to="/shop"
                search={{ department: dept } as never}
                className={`rounded-md border px-4 py-2 text-xs font-medium transition-colors ${
                  active
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-secondary text-foreground hover:border-primary/40"
                }`}
              >
                {label}
              </Link>
            );
          })}
        </div>
      ) : null}

      <div className="lg:hidden">
        <Button variant="glass" onClick={() => setMobileFilters(true)}>
          <SlidersHorizontal /> Filters
        </Button>
      </div>
      <div className="mt-6 grid gap-8 lg:grid-cols-[280px_1fr]">
        <aside className="hidden lg:block">{filters}</aside>
        <section>
          {filtered.length ? <><ProductGrid products={filtered.slice(0,limit)} />{filtered.length>limit?<Button variant="outline" className="mx-auto mt-10 flex" onClick={()=>setLimit(v=>v+12)}>Load More</Button>:null}</> : <p className="py-20 text-center text-muted-foreground">No VELOURA APPAREL products match these filters.</p>}
        </section>
      </div>
      {mobileFilters ? (
        <div className="fixed inset-0 z-50 bg-background/70 backdrop-blur-sm lg:hidden" role="dialog" aria-modal="true">
          <div className="ml-auto h-full w-[90%] max-w-sm overflow-y-auto glass-panel-strong p-5">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="font-display text-3xl">Filters</h2>
              <Button variant="ghost" size="icon" onClick={() => setMobileFilters(false)} aria-label="Close filters">
                <X />
              </Button>
            </div>
            {filters}
          </div>
        </div>
      ) : null}
    </main>
  );
}

function FilterPanel(props: {
  query: string;
  setQuery: (value: string) => void;
  category: string;
  setCategory: (value: string) => void;
  size: string;
  setSize: (value: string) => void;
  color: string;
  setColor: (value: string) => void;
  price: string;
  setPrice: (value: string) => void;
  availability: string;
  setAvailability: (value: string) => void;
  sort: string;
  setSort: (value: string) => void;
  department?: "Mens" | "Womens" | "Kids" | undefined;
}) {
  const deptCategories = props.department
    ? departmentCategories[props.department].map((c) => c.slug)
    : categories;
  const deptSizes = props.department === "Kids"
    ? [...kidsSizes, ...kidsShoeSizes]
    : props.department === "Womens"
      ? [...sizes, ...shoeSizes.slice(0, 6), "One Size"]
      : [...sizes, ...kidsSizes, ...shoeSizes, ...kidsShoeSizes, "One Size"];

  return (
    <div className="sticky top-28 rounded-md glass-panel p-4">
      <FilterInput label="Search" value={props.query} onChange={props.setQuery} />
      <FilterSelect label="Category" value={props.category} onChange={props.setCategory} options={["All", "Sale", "New Arrivals", ...deptCategories]} />
      <FilterSelect label="Size" value={props.size} onChange={props.setSize} options={["All", ...deptSizes]} />
      <FilterSelect label="Color" value={props.color} onChange={props.setColor} options={["All", ...colors]} />
      <FilterSelect label="Price" value={props.price} onChange={props.setPrice} options={["All", "Under Rs. 4,000", "Rs. 4,000–8,000", "Over Rs. 8,000"]} />
      <FilterSelect label="Availability" value={props.availability} onChange={props.setAvailability} options={["All", "In Stock", "Low Stock"]} />
      <FilterSelect label="Sort" value={props.sort} onChange={props.setSort} options={["Featured", "Newest", "Price: Low to High", "Price: High to Low", "Best Rated", "Best Selling"]} />
    </div>
  );
}

function FilterInput({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="mb-4 block">
      <span className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">{label}</span>
      <input value={value} onChange={(event) => onChange(event.target.value)} className="mt-2 w-full rounded-md border border-border bg-secondary px-4 py-2.5 text-sm focus-veloura" placeholder="Search VELOURA APPAREL" />
    </label>
  );
}

function FilterSelect({ label, value, onChange, options }: { label: string; value: string; onChange: (value: string) => void; options: string[] }) {
  return (
    <label className="mb-4 block">
      <span className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">{label}</span>
      <span className="relative mt-2 block">
        <select value={value} onChange={(event) => onChange(event.target.value)} className="w-full appearance-none rounded-md border border-border bg-secondary px-4 py-2.5 pr-10 text-sm focus-veloura">
          {Array.from(new Set(options)).map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
      </span>
    </label>
  );
}

function StylistConcierge({ product, selectedSize, selectedColor }: { product: Product; selectedSize: string; selectedColor: string }) {
  const { data: settingsData } = useSettings();
  const phone = settingsData?.settings?.whatsapp_number || "923000000000";
  const cleanPhone = phone.replace(/[^0-9]/g, "");

  const msg = encodeURIComponent(
    `Hello Veloura Styling Concierge, I am viewing the ${product.name} (${formatPrice(productPrice(product))}) in Color: ${selectedColor}, Size: ${selectedSize}. Could you advise on tailoring fit, outfit pairing, and delivery?`
  );
  const waUrl = `https://wa.me/${cleanPhone}?text=${msg}`;

  return (
    <div className="mt-4 rounded-xl border border-border/80 bg-secondary/40 p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-sage">
            <span className="size-1.5 rounded-full bg-sage animate-pulse" />
            VIP Styling Concierge
          </span>
          <p className="mt-1 font-display text-base font-semibold">Need Personalized Styling or Fit Advice?</p>
          <p className="mt-1 text-xs text-muted-foreground">
            Our menswear stylists are available on WhatsApp for direct bespoke sizing, leather jacket care, and complete outfit coordination.
          </p>
        </div>
      </div>
      <a
        href={waUrl}
        target="_blank"
        rel="noreferrer"
        className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-emerald-700 transition"
      >
        💬 Chat with Stylist on WhatsApp
      </a>
    </div>
  );
}

function RestockAlertModal({ product, selectedSize }: { product: Product; selectedSize: string }) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [chosenSize, setChosenSize] = useState(selectedSize);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setChosenSize(selectedSize);
  }, [selectedSize]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!phone.trim()) return;
    setLoading(true);
    await api.trackLead({
      ...(name.trim() ? { name: name.trim() } : {}),
      phone: phone.trim(),
      stage: "waitlist",
      notes: `Restock alert requested for ${product.name} (Size: ${chosenSize})`,
    });
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="mt-2.5 text-xs text-muted-foreground underline underline-offset-4 hover:text-foreground transition flex items-center gap-1.5"
      >
        🔔 Don't see your size? Get VIP Restock Alert
      </button>

      {open && (
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent className="sm:max-w-md p-6">
            <DialogTitle className="font-display text-2xl font-bold">
              VIP Restock & Size Notification
            </DialogTitle>
            <p className="mt-1 text-xs text-muted-foreground">
              We produce in limited handcrafted batches. Enter your details to get first priority alert on WhatsApp when this size returns.
            </p>

            {submitted ? (
              <div className="mt-6 rounded-xl bg-secondary p-5 text-center">
                <Check className="size-8 text-sage mx-auto mb-2" />
                <p className="font-display text-lg font-bold">You're on the Priority List</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  We'll message you at <strong>{phone}</strong> the moment {product.name} (Size {chosenSize}) is restocked.
                </p>
                <Button variant="outline" size="sm" onClick={() => setOpen(false)} className="mt-4">
                  Close
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div>
                  <label className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground block mb-1">
                    Select Desired Size
                  </label>
                  <select
                    value={chosenSize}
                    onChange={(e) => setChosenSize(e.target.value)}
                    className="w-full rounded-lg border border-border bg-secondary px-3 py-2 text-xs font-semibold focus-veloura"
                  >
                    {product.sizes.map((s) => (
                      <option key={s} value={s}>
                        Size {s}
                      </option>
                    ))}
                    <option value="Custom Bespoke Measurement">Custom Bespoke Measurement</option>
                  </select>
                </div>

                <div>
                  <label className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground block mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Ali Khan"
                    className="w-full rounded-lg border border-border bg-secondary px-3 py-2 text-xs focus-veloura"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground block mb-1">
                    WhatsApp / Mobile Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0300 1234567"
                    className="w-full rounded-lg border border-border bg-secondary px-3 py-2 text-xs focus-veloura"
                  />
                </div>

                <Button type="submit" variant="editorial" disabled={loading} className="w-full mt-2">
                  {loading ? "Joining Waitlist..." : "Notify Me on WhatsApp"}
                </Button>
              </form>
            )}
          </DialogContent>
        </Dialog>
      )}
    </>
  );
}

function SaveBagToWhatsApp({ cart, liveProducts, cartTotal }: { cart: CartItem[]; liveProducts: Product[]; cartTotal: number }) {
  const [open, setOpen] = useState(false);
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [saving, setSaving] = useState(false);
  const { data: settingsData } = useSettings();
  const supportPhone = settingsData?.settings?.whatsapp_number || "923000000000";
  const cleanSupport = supportPhone.replace(/[^0-9]/g, "");

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    if (!phone.trim()) return;
    setSaving(true);

    // Save lead into database!
    await api.trackLead({
      ...(name.trim() ? { name: name.trim() } : {}),
      phone: phone.trim(),
      stage: "cart",
      items: cart,
      item_count: cart.length,
      cart_value: cartTotal,
      currency: getActiveCurrency(),
      notes: "Customer used Save Bag to WhatsApp",
    });

    setSaving(false);
    setOpen(false);

    // Generate WhatsApp text
    const lines = cart.map((it) => {
      const p = liveProducts.find((x) => x.id === it.productId);
      return `• ${p?.name || "Item"} (Size: ${it.size}, Color: ${it.color}) x ${it.quantity}`;
    });

    const text = encodeURIComponent(
      `Hello Veloura, I am saving my bag:\n\n${lines.join("\n")}\n\nTotal: ${formatPrice(cartTotal)}\nName: ${name || "Guest"}\nWhatsApp: ${phone}\n\nPlease reserve these items for me.`
    );
    window.open(`https://wa.me/${cleanSupport}?text=${text}`, "_blank");
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="mt-2.5 flex w-full items-center justify-center gap-2 rounded-lg border border-emerald-600/40 bg-emerald-500/10 py-2.5 text-xs font-bold text-emerald-700 hover:bg-emerald-500/20 transition cursor-pointer"
      >
        💬 Save Bag to WhatsApp & Reserve Look
      </button>

      {open && (
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent className="sm:max-w-md p-6">
            <DialogTitle className="font-display text-2xl font-bold">
              Save Bag & Send to WhatsApp
            </DialogTitle>
            <p className="mt-1 text-xs text-muted-foreground">
              Enter your mobile number. We will save your bag, reserve your sizes in our system, and text your look directly to your WhatsApp.
            </p>

            <form onSubmit={handleSave} className="mt-5 space-y-4">
              <div>
                <label className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground block mb-1">
                  Your Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Usman Malik"
                  className="w-full rounded-lg border border-border bg-secondary px-3 py-2 text-xs focus-veloura"
                />
              </div>

              <div>
                <label className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground block mb-1">
                  WhatsApp Number *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="0300 1234567"
                  className="w-full rounded-lg border border-border bg-secondary px-3 py-2 text-xs focus-veloura"
                />
              </div>

              <div className="rounded-lg bg-secondary/70 p-3 text-xs text-muted-foreground">
                📦 {cart.length} items reserved in your bag ({formatPrice(cartTotal)})
              </div>

              <Button type="submit" variant="editorial" disabled={saving} className="w-full mt-2">
                {saving ? "Saving Bag..." : "Save & Open WhatsApp"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      )}
    </>
  );
}

export function ProductDetailPage({ product }: { product: Product }) {
  const { data: productsData } = useProducts();
  const liveProducts = productsData?.products?.map(fromBackend) ?? [];
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] ?? "ONE SIZE");
  const [selectedColor, setSelectedColor] = useState(product.colors[0] ?? "Ivory");
  const [quantity, setQuantity] = useState(1);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const { recentlyViewed, viewProduct, addToCart, addManyToCart, toggleWishlist, isWishlisted } = useVelouraStore();
  useEffect(()=>viewProduct(product.id),[product.id,viewProduct]);
  const navigate = useNavigate();
  // Recommend from live products — same-category or same-mood, exclude current
  const recommendations = liveProducts
    .filter(p => p.id !== product.id && (p.category === product.category || p.mood === product.mood))
    .slice(0, 3);
  const wished = isWishlisted(product.id);

  return (
    <main className="mx-auto max-w-[1500px] px-5 pb-20 pt-32 sm:px-8 lg:px-12">
      <div className="grid gap-10 lg:grid-cols-[1.12fr_0.88fr]">
        <ProductGallery product={product} />
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="flex items-center justify-between gap-2">
            <p className="editorial-label">{product.audience} · {product.category}</p>
            <ShareProductButton product={product} />
          </div>
          <h1 className="mt-2 font-display text-5xl leading-none sm:text-7xl">{product.name}</h1>
          <div className="mt-5 tabular-nums"><Price product={product} /><div className="mt-3"><Rating product={product} /></div></div>
          <p className="mt-6 max-w-lg leading-7 text-muted-foreground">{product.description}</p>
          <div className="mt-8">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">Color: {selectedColor}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.colors.map((color) => (
                <Button key={color} variant={selectedColor === color ? "editorial" : "outline"} size="chip" onClick={() => setSelectedColor(color)}>
                  {color}
                </Button>
              ))}
            </div>
          </div>
          <div className="mt-8">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">Size</p>
              <button
                type="button"
                onClick={() => setSizeGuideOpen(true)}
                className="inline-flex items-center gap-1.5 focus-veloura text-xs font-medium uppercase tracking-[0.14em] text-foreground underline underline-offset-4 hover:text-sage transition-colors"
              >
                <Ruler className="size-3.5 text-sage" /> Size guide (in / cm)
              </button>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <Button key={size} variant={selectedSize === size ? "editorial" : "outline"} size="chip" onClick={() => setSelectedSize(size)}>
                  {size}
                </Button>
              ))}
            </div>
            <RestockAlertModal product={product} selectedSize={selectedSize} />
          </div>
          <p className="mt-6 text-sm text-muted-foreground">{product.stock < 8 ? `LOW STOCK — ${product.stock} LEFT` : "IN STOCK"}</p>
          <div className="mt-6 flex items-center gap-3">
            <Quantity value={quantity} onChange={setQuantity} />
            <Magnetic className="flex-1">
              <Button variant="editorial" className="w-full" onClick={() => addToCart(product, selectedSize, selectedColor, quantity)}>
                Add to Cart
              </Button>
            </Magnetic>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <Magnetic>
              <Button
                variant="sage"
                className="w-full"
                onClick={() => {
                  addToCart(product, selectedSize, selectedColor, quantity);
                  navigate({ to: "/checkout" });
                }}
              >
                Buy Now
              </Button>
            </Magnetic>
            <Magnetic>
              <Button variant="outline" className="w-full" onClick={() => toggleWishlist(product.id)}>
                <Heart className={wished ? "fill-current text-sage" : ""} /> Wishlist
              </Button>
            </Magnetic>
          </div>
          <DeliveryEstimator />
          <StylistConcierge product={product} selectedSize={selectedSize} selectedColor={selectedColor} />
          <ProductAccordions product={product} />
        </aside>
      </div>
      <section className="mt-20">
        <SectionHeader label="Complete the Look" title="Wear it with" />
        <div className="grid gap-6 md:grid-cols-[1fr_3fr]">
          <div className="rounded-sm glass-panel p-5">
            <p className="text-sm font-semibold">{product.name}</p>
            <p className="mt-2 text-sm text-muted-foreground">Recommended with pieces that share tone, silhouette and VELOURA APPAREL styling tags.</p>
            <Button className="mt-6" variant="editorial" onClick={() => addManyToCart([product, ...recommendations].map((item) => ({ product: item })))}>
              Add Complete Look
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-5 lg:grid-cols-3">
            {recommendations.map((item) => (
              <LookProduct key={item.id} product={item} />
            ))}
          </div>
        </div>
      </section>
      <section className="mt-16"><SectionHeader label="Reviews" title="Worn. Loved. Repeated." /><Rating product={product} /><LiveReviews productId={product.id} fallbackCount={product.reviewCount} /><div className="mt-10 border-t border-border pt-8"><h3 className="font-display text-3xl">Leave a Review</h3><ReviewForm productId={product.id} /></div></section>
      {recentlyViewed.filter(id=>id!==product.id).length ? <section className="mt-16"><SectionHeader label="Recently viewed" title="Another look." /><ProductGrid products={liveProducts.filter(p=>recentlyViewed.includes(p.id)&&p.id!==product.id).slice(0,4)} /></section>:null}
      <StickyAddToCartBar
        product={product}
        selectedSize={selectedSize}
        selectedColor={selectedColor}
        onAdd={() => addToCart(product, selectedSize, selectedColor, quantity)}
      />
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
    </main>
  );
}

function ProductGallery({ product }: { product: Product }) {
  const [image, setImage] = useState(0);
  const [zoom, setZoom] = useState(false);
  const [lens, setLens] = useState(false);
  const touchStart = useRef<number | null>(null);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || !window.matchMedia("(hover: hover)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
    const y = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
    event.currentTarget.style.setProperty("--lens-x", `${x * 100}%`);
    event.currentTarget.style.setProperty("--lens-y", `${y * 100}%`);
    event.currentTarget.style.setProperty("--lens-bg-x", `${70 - x * rect.width * 2.4}px`);
    event.currentTarget.style.setProperty("--lens-bg-y", `${70 - y * rect.height * 2.4}px`);
    event.currentTarget.style.setProperty("--lens-bg-width", `${rect.width * 2.4}px`);
    event.currentTarget.style.setProperty("--lens-bg-height", `${rect.height * 2.4}px`);
    setLens(true);
  };

  const currentSrc = product.images[image] || product.images[0];

  return (
    <div
      onTouchStart={(event) => (touchStart.current = event.touches[0]?.clientX ?? null)}
      onTouchEnd={(event) => {
        if (touchStart.current === null) return;
        const end = event.changedTouches[0]?.clientX ?? touchStart.current;
        if (touchStart.current - end > 40) setImage((current) => (current + 1) % product.images.length);
        if (end - touchStart.current > 40) setImage((current) => (current - 1 + product.images.length) % product.images.length);
        touchStart.current = null;
      }}
    >
      <div
        className="editorial-image group relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-muted focus-veloura cursor-crosshair select-none"
        onPointerMove={handlePointerMove}
        onPointerLeave={() => setLens(false)}
        onClick={() => setZoom((value) => !value)}
        role="button"
        tabIndex={0}
        aria-label="Inspect fabric weave or zoom product image"
      >
        <img
          src={currentSrc}
          alt={product.name}
          width={1200}
          height={1500}
          className={`h-full w-full object-cover transition-transform duration-500 ${zoom ? "scale-125" : "group-hover:scale-[1.02]"}`}
        />
        <span className={`fabric-lens ${lens ? "is-active" : ""}`} aria-hidden="true">
          <img src={currentSrc} alt="" />
        </span>
        <div className="absolute bottom-3 left-3 pointer-events-none rounded-full bg-background/85 px-3 py-1 text-[10px] font-bold uppercase tracking-wider backdrop-blur-md opacity-80 group-hover:opacity-100 transition-opacity border border-border shadow-xs">
          🔍 Hover to inspect fabric & weave
        </div>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-3">
        {product.images.map((src, index) => (
          <button
            key={src}
            onClick={() => setImage(index)}
            className={`aspect-[4/5] overflow-hidden rounded-sm focus-veloura transition-all ${index === image ? "ring-2 ring-sage scale-102" : "opacity-80 hover:opacity-100"}`}
            aria-label={`Show image ${index + 1}`}
          >
            <img src={src} alt={`${product.name} thumbnail ${index + 1}`} width={320} height={400} loading="lazy" className="h-full w-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}

function ProductAccordions({ product }: { product: Product }) {
  const rows = [
    ["Description", product.description],
    ["The Fit", product.fit],
    ["Material", product.material],
    ["Care", product.care],
    ["Delivery", "Complimentary standard delivery on orders over Rs. 15,000. Standard delivery arrives in 3–5 business days."],
    ["Returns", "Returns are accepted within 14 days on unworn VELOURA APPAREL pieces with original tags attached."],
  ];
  return (
    <div className="mt-8 border-t border-border">
      {rows.map(([title, body]) => (
        <details key={title} className="group border-b border-border py-4">
          <summary className="flex cursor-pointer list-none items-center justify-between text-xs font-semibold uppercase tracking-[0.18em]">
            {title}
            <Plus className="size-4 transition-transform group-open:rotate-45" />
          </summary>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">{body}</p>
        </details>
      ))}
    </div>
  );
}

function Quantity({ value, onChange }: { value: number; onChange: (value: number) => void }) {
  return (
    <div className="flex h-11 items-center rounded-full border border-border bg-secondary">
      <Button variant="ghost" size="icon" onClick={() => onChange(Math.max(1, value - 1))} aria-label="Decrease quantity">
        <Minus />
      </Button>
      <span className="w-8 text-center text-sm">{value}</span>
      <Button variant="ghost" size="icon" onClick={() => onChange(value + 1)} aria-label="Increase quantity">
        <Plus />
      </Button>
    </div>
  );
}

function LookProduct({ product }: { product: Product }) {
  const { addToCart } = useVelouraStore();
  return (
    <div className="grid grid-cols-[100px_1fr] gap-4 rounded-sm bg-secondary p-3 sm:grid-cols-1">
      <img src={product.images[0]} alt={product.name} width={400} height={500} loading="lazy" className="aspect-[4/5] w-full rounded-sm object-cover" />
      <div>
        <Link to="/product/$slug" params={{ slug: product.slug }} className="focus-veloura text-sm font-semibold hover:text-sage">
          {product.name}
        </Link>
        <p className="mt-1 text-sm text-muted-foreground">{formatPrice(product.price)}</p>
        <Button variant="outline" size="sm" className="mt-3" onClick={() => addToCart(product)}>
          Add
        </Button>
      </div>
    </div>
  );
}

export function SizeGuide({
  onClose,
  audience,
  category,
  availableSizes,
  selectedSize,
  onSelectSize,
}: {
  onClose: () => void;
  audience?: string;
  category?: string;
  availableSizes?: string[];
  selectedSize?: string;
  onSelectSize?: (size: string) => void;
}) {
  return (
    <InteractiveSizeGuideModal
      onClose={onClose}
      audience={audience}
      category={category}
      availableSizes={availableSizes}
      selectedSize={selectedSize}
      onSelectSize={onSelectSize}
    />
  );
}

function SearchOverlay() {
  const { data: productsData } = useProducts();
  const liveProducts = productsData?.products?.map(fromBackend) ?? [];
  const { isSearchOpen, closeSearch } = useVelouraStore();
  const [query, setQuery] = useState("");
  const results = useMemo(() => {
    if (!query.trim()) return liveProducts.slice(0, 6);
    return liveProducts.filter((product) => [product.name, product.category, product.tags.join(" ")].join(" ").toLowerCase().includes(query.toLowerCase()))
      .slice(0, 8);
  }, [query]);
  useEffect(() => {
    if (isSearchOpen) setQuery("");
  }, [isSearchOpen]);
  const [recent,setRecent]=useState<string[]>([]);
  useEffect(()=>{try{setRecent(JSON.parse(localStorage.getItem("veloura-searches")??"[]"));}catch{}},[]);
  if (!isSearchOpen) return null;
  return (
    <div className="fixed inset-0 z-50 bg-background/75 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="search-title">
      <div className="mx-auto mt-6 max-w-4xl rounded-sm glass-panel-strong p-5 sm:p-8">
        <div className="flex items-start justify-between">
          <div>
            <p className="editorial-label">Search</p>
            <h2 id="search-title" className="mt-2 font-display text-5xl">SEARCH VELOURA APPAREL</h2>
          </div>
          <Button variant="ghost" size="icon" onClick={closeSearch} aria-label="Close search">
            <X />
          </Button>
        </div>
        <label className="mt-8 block">
          <span className="sr-only">Search products</span>
          <input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Try jacket, trouser or sage" className="w-full border-b border-border bg-transparent py-4 text-2xl outline-hidden placeholder:text-muted-foreground focus-veloura" />
        </label>
        <div className="mt-4 flex flex-wrap gap-2"><Button size="sm" variant="ghost" onClick={()=>setQuery("")}>Clear search</Button>{recent.map(term=><Button key={term} size="sm" variant="outline" onClick={()=>setQuery(term)}>{term}</Button>)}</div>
        <div className="mt-8 grid gap-3">{!results.length?<p>No pieces found. Try another style or color.</p>:null}
          {results.map((product) => (
            <Link key={product.id} to="/product/$slug" params={{ slug: product.slug }} onClick={()=>{if(query.trim()){const next=[query.trim(),...recent.filter(t=>t!==query.trim())].slice(0,5);setRecent(next);localStorage.setItem("veloura-searches",JSON.stringify(next));}closeSearch();}} className="search-result grid grid-cols-[56px_minmax(0,1fr)] sm:grid-cols-[72px_minmax(0,1fr)_auto] items-center gap-4 rounded-sm p-2 transition-colors hover:bg-secondary focus-veloura">
              <img src={product.images[0]} alt={product.name} width={144} height={180} loading="lazy" className="aspect-[4/5] rounded-sm object-cover" />
              <span>
                <span className="block text-sm font-semibold">{product.name}</span>
                <span className="mt-1 block text-xs uppercase tracking-[0.14em] text-muted-foreground">{product.category}</span>
              </span>
              <span className="text-sm font-semibold">{formatPrice(product.price)}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

function CartDrawer() {
  const { data: productsData } = useProducts();
  const liveProducts = productsData?.products?.map(fromBackend) ?? [];
  const { isCartOpen, closeCart, cart, updateQuantity, removeFromCart, cartSubtotal, shipping, cartTotal, discount } = useVelouraStore();
  if (!isCartOpen) return null;
  return (
    <div className="fixed inset-0 z-50 bg-background/60 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="cart-title">
      <div className="ml-auto flex h-full w-full max-w-md flex-col glass-panel-strong">
        <div className="flex items-start justify-between border-b border-border p-5">
          <div>
            <p className="editorial-label">VELOURA APPAREL</p>
            <h2 id="cart-title" className="mt-2 font-display text-4xl">Your Bag</h2>
          </div>
          <Button variant="ghost" size="icon" onClick={closeCart} aria-label="Close cart">
            <X />
          </Button>
        </div>
        <FreeShippingProgressBar subtotal={cartSubtotal} />
        <div className="flex-1 overflow-y-auto p-5">
          {cart.length ? (
            <>
              <div className="space-y-5">
                {cart.map((item) => {
                  const product = liveProducts.find((candidate: Product) => candidate.id === item.productId);
                  if (!product) return null;
                  return <CartLine key={`${item.productId}-${item.size}-${item.color}`} item={item} product={product} updateQuantity={updateQuantity} removeFromCart={removeFromCart} />;
                })}
              </div>
              <CartSmartUpsell
                allProducts={liveProducts}
                cartProductIds={cart.map((c) => c.productId)}
              />
            </>
          ) : (
            <div className="grid h-full place-items-center text-center">
              <div>
                <p className="font-display text-4xl">Your bag is empty</p>
                <Button asChild variant="editorial" className="mt-6" onClick={closeCart}>
                  <Link to="/shop">Explore VELOURA APPAREL</Link>
                </Button>
              </div>
            </div>
          )}
        </div>
        <div className="border-t border-border p-5">
          <CartOrderNote />
          <CouponInput />
          <SummaryRow label="Subtotal" value={formatPrice(cartSubtotal)} />
          {discount ? <SummaryRow label="Discount" value={`−${formatPrice(discount)}`} /> : null}
          <SummaryRow label="Shipping" value={shipping ? formatPrice(shipping) : "Complimentary"} />
          <SummaryRow label="Total" value={formatPrice(cartTotal)} strong />
          <Button asChild variant="editorial" className="mt-5 w-full" disabled={!cart.length} onClick={closeCart}>
            <Link to="/checkout">Checkout</Link>
          </Button>
          {cart.length > 0 && (
            <SaveBagToWhatsApp cart={cart} liveProducts={liveProducts} cartTotal={cartTotal} />
          )}
        </div>
      </div>
    </div>
  );
}

export function CartLine({ item, product, updateQuantity, removeFromCart }: { item: CartItem; product: Product; updateQuantity: (productId: string, size: string, color: string, quantity: number) => void; removeFromCart: (productId: string, size: string, color: string) => void }) {
  return (
    <div className="grid grid-cols-[96px_1fr] gap-4">
      <img src={product.images[0]} alt={product.name} width={192} height={240} loading="lazy" className="aspect-[4/5] rounded-sm object-cover" />
      <div>
        <div className="flex justify-between gap-3">
          <div>
            <p className="text-sm font-semibold">{product.name}</p>
            <p className="mt-1 text-xs uppercase tracking-[0.14em] text-muted-foreground">{item.size} / {item.color}</p>
          </div>
          <Button variant="ghost" size="icon" onClick={() => removeFromCart(item.productId, item.size, item.color)} aria-label={`Remove ${product.name}`}>
            <Trash2 />
          </Button>
        </div>
        <div className="mt-4 flex items-center justify-between">
          <Quantity value={item.quantity} onChange={(quantity) => updateQuantity(item.productId, item.size, item.color, quantity)} />
          <p className="text-sm font-semibold">{formatPrice(productPrice(product) * item.quantity)}</p>
        </div>
      </div>
    </div>
  );
}

function MiniCart() {
  const { miniCart, openCart, dismissMiniCart } = useVelouraStore();
  if (!miniCart) return null;
  return (
    <div className="fixed bottom-5 right-5 z-50 w-[calc(100%-2.5rem)] max-w-sm rounded-sm glass-panel-strong p-4 shadow-sm">
      <p className="editorial-label text-foreground">Added to your bag</p>
      <div className="mt-3 grid grid-cols-[72px_1fr] gap-3">
        <img src={miniCart.images[0]} alt={miniCart.name} width={144} height={180} loading="lazy" className="aspect-[4/5] rounded-sm object-cover" />
        <div>
          <p className="text-sm font-semibold">{miniCart.name}</p><p className="mt-1 text-xs text-muted-foreground">Size: {miniCart.size} · Color: {miniCart.color}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Button variant="editorial" size="sm" onClick={openCart}>View Bag</Button>
            <Button asChild variant="outline" size="sm" onClick={dismissMiniCart}><Link to="/checkout">Checkout</Link></Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function SummaryRow({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return <div className={`flex justify-between py-2 text-sm ${strong ? "text-base font-semibold" : "text-muted-foreground"}`}><span>{label}</span><span>{value}</span></div>;
}

export function WishlistPage() {
  const { data: productsData } = useProducts();
  const liveProducts = productsData?.products?.map(fromBackend) ?? [];
  const { wishlist, moveWishlistToCart, removeWishlist } = useVelouraStore();
  const wished = liveProducts.filter((product: Product) => wishlist.includes(product.id));
  return (
    <main className="mx-auto max-w-[1500px] px-5 pb-20 pt-32 sm:px-8 lg:px-12">
      <p className="editorial-label">Wishlist</p>
      <h1 className="mt-3 font-display text-6xl leading-none sm:text-8xl">YOUR WISHLIST</h1>
      {wished.length ? (
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {wished.map((product) => (
            <div key={product.id}>
              <ProductCard product={product} />
              <div className="mt-3 grid grid-cols-2 gap-2">
                <Button variant="editorial" size="sm" onClick={() => moveWishlistToCart(product)}>Move to cart</Button>
                <Button variant="outline" size="sm" onClick={() => removeWishlist(product.id)}>Remove</Button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid min-h-[45vh] place-items-center text-center">
          <div>
            <h2 className="font-display text-4xl">YOUR WISHLIST IS WAITING</h2>
            <Button asChild variant="editorial" className="mt-6">
              <Link to="/shop">Explore VELOURA APPAREL</Link>
            </Button>
          </div>
        </div>
      )}
    </main>
  );
}

export function CheckoutPage() {
  const navigate = useNavigate();
  const { cart, cartSubtotal, shipping, cartTotal, discount, coupon, deliveryMethod, setDeliveryMethod, createOrder } = useVelouraStore();
  const { data: settingsData } = useSettings();

  const user = authStorage.getUser();
  const [formData, setFormData] = useState(() => {
    let saved = null;
    if (typeof window !== "undefined") {
      try {
        saved = JSON.parse(localStorage.getItem("va_checkout_draft") || "null");
      } catch {
        saved = null;
      }
    }
    return {
      name: saved?.name || user?.full_name || "",
      email: saved?.email || user?.email || "",
      phone: saved?.phone || user?.phone || "",
      address: saved?.address || user?.address || "",
      city: saved?.city || user?.city || "",
      state: saved?.state || "Punjab",
      postalCode: saved?.postalCode || user?.postal_code || "",
      country: saved?.country || "Pakistan",
    };
  });

  const leadTimeoutRef = useRef<number | null>(null);

  const captureLead = (data: typeof formData, immediate = false) => {
    if (!data.phone && !data.email && !data.name) return;
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem("va_checkout_draft", JSON.stringify(data));
      } catch {}
    }
    const send = () => {
      void api.trackLead({
        name: data.name.trim() || undefined,
        phone: data.phone.trim() || undefined,
        email: data.email.trim() || undefined,
        address: data.address.trim() || undefined,
        city: data.city.trim() || undefined,
        stage: "checkout",
        items: cart,
        item_count: cart.length,
        cart_value: cartTotal,
        currency: getActiveCurrency(),
        notes: "Checkout in progress — details auto-saved",
      });
    };

    if (immediate) {
      if (leadTimeoutRef.current) window.clearTimeout(leadTimeoutRef.current);
      send();
      return;
    }

    if (leadTimeoutRef.current) window.clearTimeout(leadTimeoutRef.current);
    leadTimeoutRef.current = window.setTimeout(send, 750);
  };

  const handleFieldChange = (field: keyof typeof formData, value: string) => {
    const updated = { ...formData, [field]: value };
    setFormData(updated);
    captureLead(updated, false);
  };

  const handleFieldBlur = () => {
    captureLead(formData, true);
  };

  const paymentMethods: string[] = [];
  if (settingsData?.payment?.cod_enabled !== false) paymentMethods.push('Cash on Delivery');
  if (settingsData?.payment?.easypaisa_enabled) paymentMethods.push(`EasyPaisa · ${settingsData.payment.easypaisa_number ?? ''}`);
  if (settingsData?.payment?.jazzcash_enabled) paymentMethods.push(`JazzCash · ${settingsData.payment.jazzcash_number ?? ''}`);
  if (settingsData?.payment?.bank_enabled) paymentMethods.push(`Bank Transfer · ${settingsData.payment.bank_name ?? ''}`);
  if (!paymentMethods.length) paymentMethods.push('Cash on Delivery');

  const [paymentMethod, setPaymentMethod] = useState(paymentMethods[0] ?? "Cash on Delivery");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    captureLead(formData, true);
    const order = createOrder({
      customer: {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
      },
      address: {
        address: formData.address,
        city: formData.city,
        postalCode: formData.postalCode,
        country: formData.country,
        state: formData.state,
      },
      paymentMethod,
      discount,
      coupon,
      items: cart,
      subtotal: cartSubtotal,
      shipping,
      total: cartTotal,
    });
    navigate({ to: "/order/$id", params: { id: order.id } });
  }

  if (!cart.length) {
    return (
      <main className="grid min-h-screen place-items-center px-5 text-center">
        <div>
          <h1 className="font-display text-5xl">Your VELOURA APPAREL bag is empty</h1>
          <Button asChild variant="editorial" className="mt-6">
            <Link to="/shop">Continue shopping</Link>
          </Button>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-[1300px] px-5 pb-20 pt-32 sm:px-8 lg:px-12">
      <p className="editorial-label">Checkout</p>
      <Logo className="mt-5 size-24" />
      <h1 className="mt-3 font-display text-5xl leading-none sm:text-7xl">CHECKOUT</h1>
      <p className="mt-4 text-sm text-muted-foreground">
        Secure checkout. 100% Cash on Delivery available nationwide with verified SMS & WhatsApp tracking.
      </p>
      <form onSubmit={submit} className="mt-12 grid gap-8 lg:grid-cols-[1fr_420px]">
        <div className="space-y-8">
          <CheckoutGroup title="Contact Details">
            <CheckoutInput
              name="name"
              label="Full Name"
              required
              value={formData.name}
              onChange={(v) => handleFieldChange("name", v)}
              onBlur={handleFieldBlur}
            />
            <CheckoutInput
              name="email"
              label="Email Address"
              type="email"
              required
              value={formData.email}
              onChange={(v) => handleFieldChange("email", v)}
              onBlur={handleFieldBlur}
            />
            <CheckoutInput
              name="phone"
              label="WhatsApp / Mobile Number"
              type="tel"
              required
              value={formData.phone}
              onChange={(v) => handleFieldChange("phone", v)}
              onBlur={handleFieldBlur}
            />
          </CheckoutGroup>
          <CheckoutGroup title="Delivery Address">
            <CheckoutInput
              name="address"
              label="Street Address / House No."
              required
              value={formData.address}
              onChange={(v) => handleFieldChange("address", v)}
              onBlur={handleFieldBlur}
            />
            <div className="grid gap-4 sm:grid-cols-3">
              <CheckoutInput
                name="city"
                label="City"
                required
                value={formData.city}
                onChange={(v) => handleFieldChange("city", v)}
                onBlur={handleFieldBlur}
              />
              <CheckoutInput
                name="state"
                label="Province / State"
                required
                value={formData.state}
                onChange={(v) => handleFieldChange("state", v)}
                onBlur={handleFieldBlur}
              />
              <CheckoutInput
                name="postalCode"
                label="Postal Code"
                value={formData.postalCode}
                onChange={(v) => handleFieldChange("postalCode", v)}
                onBlur={handleFieldBlur}
              />
            </div>
          </CheckoutGroup>
          <CheckoutGroup title="Delivery Method">
            <div className="flex flex-wrap gap-3">
              {["Standard", "Express"].map((method) => (
                <Button
                  type="button"
                  key={method}
                  variant={deliveryMethod === method ? "editorial" : "outline"}
                  onClick={() => setDeliveryMethod(method)}
                >
                  {method} · {method === "Express" ? "1–2 days priority" : "3–5 days standard"}
                </Button>
              ))}
            </div>
          </CheckoutGroup>
          <CheckoutGroup title="Payment Method">
            <div className="grid gap-3 sm:grid-cols-2">
              {paymentMethods.map((method) => (
                <button
                  key={method}
                  type="button"
                  onClick={() => setPaymentMethod(method)}
                  className={`rounded-sm border border-border p-4 text-left text-sm focus-veloura transition ${
                    paymentMethod === method ? "bg-secondary ring-2 ring-sage shadow-xs" : "bg-transparent"
                  }`}
                >
                  {method}
                </button>
              ))}
            </div>
            {settingsData?.payment?.payment_note ? (
              <p className="mt-3 text-sm text-muted-foreground">{settingsData.payment.payment_note}</p>
            ) : null}
          </CheckoutGroup>
        </div>
        <OrderSummary cart={cart} subtotal={cartSubtotal} shipping={shipping} total={cartTotal} actionLabel="Place Order" />
      </form>
    </main>
  );
}

function CheckoutGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return <section className="rounded-sm bg-secondary p-5"><h2 className="editorial-label text-foreground">{title}</h2><div className="mt-5 grid gap-4">{children}</div></section>;
}

function CheckoutInput({
  name,
  label,
  type = "text",
  required,
  value,
  onChange,
  onBlur,
}: {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
  value?: string;
  onChange?: (val: string) => void;
  onBlur?: () => void;
}) {
  return (
    <label className="block">
      <span className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">{label}</span>
      <input
        name={name}
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        onBlur={onBlur}
        minLength={name === "name" ? 2 : name === "address" ? 5 : undefined}
        pattern={name === "phone" ? "[+0-9() -]{7,20}" : name === "postalCode" ? "[A-Za-z0-9 -]{3,10}" : undefined}
        className="mt-2 w-full rounded-sm border border-border bg-background px-4 py-3 text-sm focus-veloura"
      />
    </label>
  );
}

export function OrderSummary({ cart, subtotal, shipping, total, actionLabel, orderDiscount }: { cart: CartItem[]; subtotal: number; shipping: number; total: number; actionLabel?: string; orderDiscount?: number }) {
  const { data: productsData } = useProducts();
  const liveProducts = productsData?.products?.map(fromBackend) ?? [];
  const {discount} = useVelouraStore();
  return (
    <aside className="h-fit rounded-sm glass-panel-strong p-5 lg:sticky lg:top-28">
      <h2 className="font-display text-3xl">Order Summary</h2>
      <div className="mt-5 space-y-4">
        {cart.map((item) => {
          const product = liveProducts.find((candidate: Product) => candidate.id === item.productId);
          if (!product) return null;
          return <div key={`${item.productId}-${item.size}-${item.color}`} className="grid grid-cols-[64px_1fr_auto] gap-3 text-sm"><img src={product.images[0]} alt={product.name} width={128} height={160} loading="lazy" className="aspect-[4/5] rounded-sm object-cover" /><span><span className="block font-semibold">{product.name}</span><span className="text-muted-foreground">Qty {item.quantity}</span></span><span>{formatPrice(productPrice(product) * item.quantity)}</span></div>;
        })}
      </div>
      <div className="mt-6 border-t border-border pt-4">
        {actionLabel ? <CouponInput /> : null}
        <SummaryRow label="Subtotal" value={formatPrice(subtotal)} />
        {(orderDiscount ?? (actionLabel ? discount : 0)) > 0 ? <SummaryRow label="Discount" value={`−${formatPrice(orderDiscount ?? discount)}`} /> : null}
        <SummaryRow label="Shipping" value={shipping ? formatPrice(shipping) : "Complimentary"} />
        <SummaryRow label="Total" value={formatPrice(total)} strong />
      </div>
      {actionLabel ? <Button type="submit" variant="editorial" className="mt-5 w-full">{actionLabel}</Button> : null}
    </aside>
  );
}

export function OrderConfirmationPage({ order }: { order: Order | undefined }) {
  if (!order) {
    return (
      <main className="grid min-h-screen place-items-center px-5 text-center">
        <div>
          <h1 className="font-display text-5xl">Order not found</h1>
          <Button asChild variant="editorial" className="mt-6"><Link to="/track">Track order</Link></Button>
        </div>
      </main>
    );
  }
  const estimated = new Date(Date.parse(order.date) + 5 * 24 * 60 * 60 * 1000).toLocaleDateString(undefined, { month: "long", day: "numeric", year: "numeric" });
  return (
    <main className="mx-auto max-w-[1100px] px-5 pb-20 pt-32 sm:px-8 lg:px-12">
      <div className="rounded-sm bg-secondary p-6 text-center sm:p-10">
        <p className="mx-auto grid size-12 place-items-center rounded-full bg-sage text-sage-foreground"><Check /></p>
        <p className="mt-6 editorial-label">{order.id}</p>
        <h1 className="mt-3 font-display text-6xl leading-none sm:text-8xl">ORDER CONFIRMED</h1>
        <p className="mt-5 text-muted-foreground">Thank you for choosing VELOURA APPAREL. This is a demo order; no real order was submitted.</p>
      </div>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px]">
        <OrderSummary cart={order.items} orderDiscount={order.discount} subtotal={order.subtotal} shipping={order.shipping} total={order.total} />
        <aside className="rounded-sm glass-panel p-5 text-sm leading-7 text-muted-foreground">
          <h2 className="font-display text-3xl text-foreground">Delivery</h2>
          <p className="mt-4">{order.address.address}</p>
          <p>{order.address.city}, {order.address.postalCode}</p>
          <p>{order.address.country}</p>
          <p className="mt-4">Payment: {order.paymentMethod}</p>
          <p>Estimated delivery: {estimated}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild variant="editorial"><Link to="/track">Track Order</Link></Button>
            <Button asChild variant="outline"><Link to="/shop">Continue Shopping</Link></Button>
          </div>
        </aside>
      </div>
    </main>
  );
}

export function TrackOrderPage() {
  const { findOrder, orders } = useVelouraStore();
  const [orderId, setOrderId] = useState("");
  const [email, setEmail] = useState("");
  const [searched, setSearched] = useState(false);
  const [remote, setRemote] = useState<{ order_number: string; status: string; status_history?: { status: string; at: string }[] } | null>(null);
  const [error, setError] = useState("");
  useEffect(() => { const o = orders[0]; if (o && !orderId) { setOrderId(o.backendOrderNumber ?? o.id); setEmail(o.customer.email); } }, [orders]); // eslint-disable-line react-hooks/exhaustive-deps
  const local = searched ? orders.find(o => o.id.toUpperCase() === orderId.trim().toUpperCase() || o.backendOrderNumber?.toUpperCase() === orderId.trim().toUpperCase()) ?? findOrder(orderId) : undefined;
  const lookup = async () => {
    setError(""); setRemote(null);
    if (apiEnabled) {
      const number = local?.backendOrderNumber ?? orders.find(o => o.id.toUpperCase() === orderId.trim().toUpperCase())?.backendOrderNumber ?? orderId.trim();
      try { const r = await api.trackOrder(number, email.trim()); setRemote(r.order); } catch (e) { setError((e as Error).message); }
    }
    setSearched(true);
  };
  // Refresh order status every 10 seconds while actively tracking
  useEffect(() => {
    if (!apiEnabled || !remote) return;
    const t = window.setInterval(() => {
      api.trackOrder(remote.order_number, email.trim())
        .then(r => setRemote(r.order))
        .catch(() => {});
    }, 10_000);
    return () => window.clearInterval(t);
  }, [remote?.order_number, email]); // eslint-disable-line react-hooks/exhaustive-deps
  const steps = ["CONFIRMED", "PROCESSING", "SHIPPED", "OUT FOR DELIVERY", "DELIVERED"];
  const map: Record<string, number> = { pending: 0, confirmed: 0, processing: 1, shipped: 2, out_for_delivery: 3, "out for delivery": 3, delivered: 4 };
  const status = remote?.status?.toLowerCase() ?? "";
  const cancelled = status === "cancelled" || status === "canceled";
  const current = remote ? (map[status] ?? 0) : 0;
  const found = remote || local;
  return (
    <main className="mx-auto max-w-4xl px-5 pb-20 pt-32 sm:px-8 lg:px-12">
      <p className="editorial-label">Order Tracking</p>
      <h1 className="mt-3 font-display text-6xl leading-none sm:text-8xl">TRACK YOUR VELOURA APPAREL ORDER</h1>
      <form className="mt-10 rounded-sm glass-panel p-5" onSubmit={(e) => { e.preventDefault(); void lookup(); }}>
        <label className="block">
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">Order Number</span>
          <input value={orderId} onChange={(event) => setOrderId(event.target.value)} placeholder="VA2610138F92" className="mt-2 w-full rounded-sm border border-border bg-secondary px-4 py-3 text-sm focus-veloura" />
        </label>
        {apiEnabled ? <label className="mt-4 block">
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">Email used at checkout</span>
          <input type="email" required value={email} onChange={(event) => setEmail(event.target.value)} className="mt-2 w-full rounded-sm border border-border bg-secondary px-4 py-3 text-sm focus-veloura" />
        </label> : null}
        <Button type="submit" className="mt-4" variant="editorial">Track Order</Button>
      </form>
      {searched ? (
        found && !(apiEnabled && error && !local) ? (
          <div className="mt-10 rounded-sm bg-secondary p-6">
            <p className="editorial-label">{remote?.order_number ?? local?.backendOrderNumber ?? local?.id}{cancelled ? " � CANCELLED" : ""}</p>
            <div className="mt-8 space-y-5">
              {steps.map((step, index) => {
                const done = !cancelled && index <= current;
                const at = remote?.status_history?.find(h => (map[h.status.toLowerCase()] ?? -1) === index)?.at;
                return (
                <div key={step} className="flex gap-4">
                  <span className={`grid size-8 shrink-0 place-items-center rounded-full ${done ? "bg-sage text-sage-foreground" : "bg-background text-muted-foreground"}`}>{done ? <Check className="size-4" /> : index + 1}</span>
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.16em]">{step}</p>
                    <p className="text-sm text-muted-foreground">{done ? (at ? new Date(at).toLocaleString() : "Completed") : "Pending"}</p>
                  </div>
                </div>);
              })}
            </div>
          </div>
        ) : (
          <p className="mt-8 text-muted-foreground">{error || "No VELOURA APPAREL order found with that number."}</p>
        )
      ) : null}
    </main>
  );
}

export function JournalPage() {
  const { data } = useBlogPosts();
  const liveArticles = data?.posts?.length
    ? data.posts.map(p => ({ slug: p.slug, title: p.title, description: p.excerpt ?? '', image: p.image_url ? assetUrl(p.image_url) : campaignImages.one, category: p.category ?? 'Journal' }))
    : articles;
  return (
    <main className="mx-auto max-w-[1500px] px-5 pb-20 pt-32 sm:px-8 lg:px-12">
      <p className="editorial-label">Journal</p>
      <h1 className="mt-3 font-display text-6xl leading-none sm:text-8xl">THE VELOURA APPAREL JOURNAL</h1>
      <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {liveArticles.map((article) => <ArticleCard key={article.slug} article={article} />)}
      </div>
    </main>
  );
}

export function AboutPage() {
  return (
    <main className="pb-20 pt-28">
      <section className="mx-auto grid max-w-[1500px] gap-8 px-5 sm:px-8 lg:grid-cols-[1fr_1fr] lg:px-12">
        <div className="flex flex-col justify-center py-12">
          <p className="editorial-label">About VELOURA APPAREL</p>
          <h1 className="mt-4 font-display text-6xl leading-none sm:text-8xl">DESIGNED FOR EVERYDAY.</h1>
          <p className="mt-6 max-w-lg text-lg leading-8 text-muted-foreground">VELOURA APPAREL creates modern essentials focused on clean silhouettes, thoughtful details and effortless style.</p>
          <p className="mt-5 max-w-lg leading-7 text-muted-foreground">Every piece is developed as part of a complete wardrobe: refined, versatile and calm enough to be worn repeatedly without losing impact.</p>
        </div>
        <img src={campaignImages.one} alt="VELOURA APPAREL brand story" width={1600} height={1200} loading="lazy" className="min-h-[620px] w-full rounded-sm object-cover" />
      </section>
      <NewsletterBand />
    </main>
  );
}

// ─── Curated Collections Page ────────────────────────────────────────────────
const FALLBACK_COLLECTIONS = curatedCollections.map((c) => ({
  id: c.id,
  name: c.name,
  slug: c.slug,
  tagline: c.tagline,
  image_url: c.image,
  description: c.tagline,
}));

const COLLECTION_CATEGORIES = [
  { label: "All Categories", slug: "all" },
  ...categories.map((cat) => ({ label: cat, slug: cat.toLowerCase().replace(/[^a-z0-9]+/g, "-") })),
];

export function CollectionsPage() {
  const { data: productsData } = useProducts();
  const liveProducts = productsData?.products?.map(fromBackend) ?? [];
  const { data: collectionsData } = useCollections();
  const dbCollections = (collectionsData?.collections ?? []).filter((c) => c.active !== false);

  const collectionsList = useMemo(() => {
    if (!dbCollections.length) return FALLBACK_COLLECTIONS;
    return dbCollections.map((dbCol) => {
      const fb = FALLBACK_COLLECTIONS.find(
        (f) => f.slug === dbCol.slug || f.name.toLowerCase() === dbCol.name.toLowerCase()
      );
      return {
        id: dbCol.id,
        name: dbCol.name,
        slug: dbCol.slug,
        tagline: dbCol.tagline || fb?.tagline || "Curated Menswear Edit",
        image_url: dbCol.image_url ? assetUrl(dbCol.image_url) : (fb?.image_url || campaignImages.one),
        description: fb?.description || "Modern menswear essentials designed around clean silhouettes and durable craftsmanship.",
      };
    });
  }, [dbCollections]);

  const routerState = useRouterState();
  const navigate = useNavigate();
  const searchParams = (routerState.location.search || {}) as {
    collection?: string;
    category?: string;
    sort?: string;
  };

  const [activeCollection, setActiveCollection] = useState<string>(searchParams.collection || "all");
  const [activeCategory, setActiveCategory] = useState<string>(searchParams.category || "all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<string>(searchParams.sort || "Featured");

  // Keep state synchronized with URL search params
  useEffect(() => {
    setActiveCollection(searchParams.collection || "all");
    setActiveCategory(searchParams.category || "all");
  }, [searchParams.collection, searchParams.category]);

  const norm = (s?: string | null) => (s ?? "").toLowerCase().replace(/[^a-z0-9]/g, "");

  const handleSelectCollection = (slug: string) => {
    const nextCol = activeCollection === slug ? "all" : slug;
    setActiveCollection(nextCol);
    navigate({
      to: "/collections",
      search: {
        collection: nextCol === "all" ? undefined : nextCol,
        category: activeCategory === "all" ? undefined : activeCategory,
        sort: sort !== "Featured" ? sort : undefined,
      } as never,
      replace: true,
    });
  };

  const handleSelectCategory = (catSlug: string) => {
    const nextCat = activeCategory === catSlug ? "all" : catSlug;
    setActiveCategory(nextCat);
    navigate({
      to: "/collections",
      search: {
        collection: activeCollection === "all" ? undefined : activeCollection,
        category: nextCat === "all" ? undefined : nextCat,
        sort: sort !== "Featured" ? sort : undefined,
      } as never,
      replace: true,
    });
  };

  const handleClearFilters = () => {
    setActiveCollection("all");
    setActiveCategory("all");
    setQuery("");
    navigate({
      to: "/collections",
      search: {} as never,
      replace: true,
    });
  };

  // Strict, mutually exclusive filtering
  const filteredProducts = useMemo(() => {
    let list = liveProducts.filter((product) => {
      // 1. Keyword search
      if (query.trim()) {
        const q = query.toLowerCase().trim();
        const hay = [
          product.name,
          product.description,
          product.category,
          product.collection,
          ...(product.tags || []),
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }

      // 2. Strict Collection Match
      if (activeCollection && activeCollection !== "all") {
        const targetCol = norm(activeCollection);
        const pCol = norm(product.collection);

        let colMatches = false;
        if (pCol && (pCol === targetCol || pCol.includes(targetCol) || targetCol.includes(pCol))) {
          colMatches = true;
        } else if (targetCol.includes("women") && matchesDepartment(product.audience, "Womens")) {
          colMatches = true;
        } else if (targetCol.includes("kid") && matchesDepartment(product.audience, "Kids")) {
          colMatches = true;
        } else if ((targetCol.includes("outerwear") || targetCol.includes("leather")) && (norm(product.category).includes("jacket") || norm(product.category).includes("outerwear"))) {
          colMatches = true;
        } else if (targetCol.includes("shirt") && norm(product.category).includes("shirt")) {
          colMatches = true;
        } else if ((targetCol.includes("pant") || targetCol.includes("trouser")) && (norm(product.category).includes("trouser") || norm(product.category).includes("pant") || norm(product.category).includes("denim"))) {
          colMatches = true;
        } else if (targetCol.includes("essential") && (norm(product.category).includes("tshirt") || norm(product.category).includes("hoodie") || norm(product.category).includes("knitwear"))) {
          colMatches = true;
        } else if (targetCol.includes("accessor") && (norm(product.category).includes("accessor") || norm(product.category).includes("sneaker") || norm(product.category).includes("footwear") || norm(product.category).includes("handbag"))) {
          colMatches = true;
        } else if (targetCol.includes("outfit") && (norm(product.category).includes("outfit") || norm(product.category).includes("hoodie") || norm(product.category).includes("jacket"))) {
          colMatches = true;
        }
        if (!colMatches) return false;
      }

      // 3. Category Match
      if (activeCategory && activeCategory !== "all") {
        const targetCat = norm(activeCategory);
        const pCat = norm(product.category);

        if (targetCat === pCat) {
          // Exact match
        } else if (targetCat.includes("leather")) {
          const isLeather = pCat.includes("leather") || product.tags?.some((t) => norm(t).includes("leather"));
          if (!isLeather) return false;
        } else if (targetCat.includes("trouser") || targetCat.includes("pant")) {
          if (!pCat.includes("trouser") && !pCat.includes("pant") && !pCat.includes("cargo") && !pCat.includes("denim")) return false;
        } else if (targetCat.includes("outerwear") || targetCat.includes("jacket")) {
          if (!pCat.includes("outerwear") && !pCat.includes("jacket")) return false;
        } else {
          if (pCat !== targetCat) return false;
        }
      }

      return true;
    });

    // Sorting
    if (sort === "Price: Low to High") list = [...list].sort((a, b) => productPrice(a) - productPrice(b));
    else if (sort === "Price: High to Low") list = [...list].sort((a, b) => productPrice(b) - productPrice(a));
    else if (sort === "Newest") list = [...list].sort((a, b) => Number(b.newArrival) - Number(a.newArrival));
    else if (sort === "Best Rated") list = [...list].sort((a, b) => b.rating - a.rating);
    else if (sort === "Best Selling") list = [...list].sort((a, b) => b.reviewCount - a.reviewCount);
    else if (sort === "Featured") list = [...list].sort((a, b) => Number(b.featured) - Number(a.featured));

    return list;
  }, [liveProducts, activeCollection, activeCategory, query, sort]);

  // Current collection object
  const currentCollectionMeta = collectionsList.find(
    (c) => c.slug === activeCollection || norm(c.name) === norm(activeCollection)
  );

  // Active Category label
  const currentCategoryMeta = COLLECTION_CATEGORIES.find((c) => c.slug === activeCategory);

  return (
    <main className="pb-24 pt-28">
      {/* ── Editorial Header ────────────────────────────── */}
      <section className="relative overflow-hidden bg-primary text-primary-foreground">
        <div className="absolute inset-0 opacity-20">
          <img
            src={currentCollectionMeta?.image_url || campaignImages.one}
            alt="Collection background"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="relative mx-auto max-w-[1500px] px-5 py-16 sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-center gap-3">
            <span className="editorial-label text-primary-foreground/75">
              VELOURA MENSWEAR / CURATED EDITS
            </span>
            <span className="h-1 w-1 rounded-full bg-sage" />
            <span className="text-xs font-semibold uppercase tracking-wider text-sage">
              100% Cash on Delivery Nationwide
            </span>
          </div>

          <h1 className="mt-4 font-display text-5xl leading-none tracking-tight sm:text-7xl lg:text-8xl">
            {currentCollectionMeta
              ? currentCollectionMeta.name.toUpperCase()
              : activeCategory !== "all"
              ? (currentCategoryMeta?.label || "CATEGORY").toUpperCase()
              : "THE CURATED COLLECTIONS"}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-primary-foreground/80 sm:text-lg">
            {currentCollectionMeta?.description ||
              (activeCategory !== "all"
                ? `Explore our dedicated ${currentCategoryMeta?.label} edit — exclusively tailored with refined silhouettes and premium textiles.`
                : "Explore our four dedicated menswear collections. Each piece is designed for quiet confidence, architectural tailoring, and effortless everyday rotation.")}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-6 text-xs text-primary-foreground/70">
            <span className="flex items-center gap-1.5">
              <Check className="size-4 text-sage" /> Free Delivery over Rs. 4,999
            </span>
            <span className="flex items-center gap-1.5">
              <Check className="size-4 text-sage" /> Genuine Leather & Tailored Textiles
            </span>
            <span className="flex items-center gap-1.5">
              <Check className="size-4 text-sage" /> Verified Order Tracking
            </span>
          </div>
        </div>
      </section>

      {/* ── Collection Selector Cards ───────────────────── */}
      <section className="border-b border-border bg-secondary/50 py-8">
        <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12">
          <div className="mb-4 flex items-center justify-between">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
              Select Collection
            </p>
            {activeCollection !== "all" && (
              <button
                onClick={() => handleSelectCollection("all")}
                className="text-xs font-semibold text-primary underline underline-offset-4 hover:opacity-80"
              >
                View All Collections
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {/* All Collections Tile */}
            <button
              onClick={() => handleSelectCollection("all")}
              className={`group flex flex-col justify-between rounded-xl border p-4 text-left transition-all ${
                activeCollection === "all"
                  ? "border-primary bg-primary text-primary-foreground shadow-md"
                  : "border-border bg-card text-foreground hover:border-primary/40"
              }`}
            >
              <div>
                <span className={`text-[10px] font-bold uppercase tracking-widest ${activeCollection === "all" ? "text-primary-foreground/75" : "text-muted-foreground"}`}>
                  Complete Catalog
                </span>
                <p className="mt-1 font-display text-lg font-semibold leading-snug">
                  All Collections
                </p>
              </div>
              <p className={`mt-4 text-xs ${activeCollection === "all" ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
                {liveProducts.length} Total Pieces
              </p>
            </button>

            {/* Collection Cards */}
            {collectionsList.map((col) => {
              const isSelected = activeCollection === col.slug;
              const colCount = liveProducts.filter((p) => {
                const targetCol = norm(col.slug);
                const pCol = norm(p.collection);
                if (pCol && (pCol === targetCol || pCol.includes(targetCol) || targetCol.includes(pCol))) return true;
                if (targetCol.includes("leather") && (norm(p.category).includes("leather") || p.tags?.some((t) => norm(t).includes("leather")))) return true;
                if (targetCol.includes("shirt") && (norm(p.category) === "shirts" || norm(p.category) === "shirt")) return true;
                if ((targetCol.includes("pant") || targetCol.includes("trouser")) && (norm(p.category).includes("trouser") || norm(p.category).includes("pant"))) return true;
                if (targetCol.includes("outfit") && (norm(p.category).includes("outfit") || norm(p.category).includes("hoodie") || norm(p.category).includes("knitwear") || pCol.includes("outfit"))) return true;
                return false;
              }).length;

              return (
                <button
                  key={col.id}
                  onClick={() => handleSelectCollection(col.slug)}
                  className={`group relative overflow-hidden rounded-xl border text-left transition-all ${
                    isSelected
                      ? "border-primary ring-2 ring-primary/40 shadow-lg"
                      : "border-border bg-card hover:border-primary/40"
                  }`}
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                    <img
                      src={col.image_url}
                      alt={col.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    {isSelected && (
                      <span className="absolute right-2 top-2 rounded-full bg-primary px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary-foreground shadow">
                        Active
                      </span>
                    )}
                    <span className="absolute bottom-2 left-2 rounded-sm bg-black/60 px-2 py-0.5 text-[10px] font-semibold text-white backdrop-blur-xs">
                      {colCount} Pieces
                    </span>
                  </div>
                  <div className="p-3">
                    <p className="font-display text-sm font-semibold leading-tight line-clamp-1">
                      {col.name}
                    </p>
                    <p className="mt-1 line-clamp-1 text-[11px] text-muted-foreground">
                      {col.tagline}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Main Catalog with Strict Category Filtering ── */}
      <section className="mx-auto max-w-[1500px] px-5 pt-10 sm:px-8 lg:px-12">
        {/* Category Pills Strip */}
        <div className="flex items-center justify-between gap-4 border-b border-border pb-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-2 text-xs font-bold uppercase tracking-widest text-muted-foreground hidden sm:inline-block">
              Filter By Category:
            </span>
            {COLLECTION_CATEGORIES.map((cat) => {
              const isCatActive = activeCategory === cat.slug;
              return (
                <button
                  key={cat.slug}
                  onClick={() => handleSelectCategory(cat.slug)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                    isCatActive
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "border border-border bg-secondary/80 text-foreground hover:bg-secondary hover:border-foreground/30"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <span className="text-xs font-semibold text-muted-foreground whitespace-nowrap">
              {filteredProducts.length} pieces found
            </span>
          </div>
        </div>

        {/* Filter Controls Bar (Search + Sort + Active Indicators) */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border bg-card p-4">
          {/* Search within collection */}
          <div className="relative min-w-[240px] flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter by title, material, color, tag..."
              className="w-full rounded-full border border-border bg-secondary/60 py-2.5 pl-10 pr-4 text-xs focus-veloura placeholder:text-muted-foreground"
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground hover:text-foreground"
              >
                <X className="size-3.5" />
              </button>
            )}
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-muted-foreground whitespace-nowrap">Sort:</span>
            <div className="relative">
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="appearance-none rounded-full border border-border bg-secondary/60 py-2 pl-3.5 pr-8 text-xs font-semibold focus-veloura"
              >
                <option value="Featured">Featured</option>
                <option value="Price: Low to High">Price: Low to High</option>
                <option value="Price: High to Low">Price: High to Low</option>
                <option value="Newest">Newest Arrivals</option>
                <option value="Best Rated">Customer Rating</option>
                <option value="Best Selling">Best Selling</option>
              </select>
              <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
            </div>
          </div>
        </div>

        {/* Active Filters Summary Chips */}
        {(activeCollection !== "all" || activeCategory !== "all" || query) && (
          <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
            <span className="text-muted-foreground font-medium">Active filters:</span>
            {activeCollection !== "all" && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 font-semibold text-foreground border border-border">
                Collection: {currentCollectionMeta?.name || activeCollection}
                <button
                  onClick={() => handleSelectCollection("all")}
                  className="hover:text-destructive"
                  aria-label="Remove collection filter"
                >
                  <X className="size-3" />
                </button>
              </span>
            )}
            {activeCategory !== "all" && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 font-semibold text-foreground border border-border">
                Category: {currentCategoryMeta?.label || activeCategory}
                <button
                  onClick={() => handleSelectCategory("all")}
                  className="hover:text-destructive"
                  aria-label="Remove category filter"
                >
                  <X className="size-3" />
                </button>
              </span>
            )}
            {query && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 font-semibold text-foreground border border-border">
                Search: "{query}"
                <button
                  onClick={() => setQuery("")}
                  className="hover:text-destructive"
                  aria-label="Clear search"
                >
                  <X className="size-3" />
                </button>
              </span>
            )}
            <button
              onClick={handleClearFilters}
              className="font-semibold text-primary underline underline-offset-4 hover:opacity-80 ml-2"
            >
              Reset All Filters
            </button>
          </div>
        )}

        {/* ── Products Grid or Empty State ───────────────── */}
        <div className="mt-8">
          {filteredProducts.length > 0 ? (
            <ProductGrid products={filteredProducts} />
          ) : (
            <div className="rounded-2xl border border-dashed border-border py-20 text-center">
              <p className="font-display text-2xl font-semibold">No products found</p>
              <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
                No items match your active filters ({activeCategory !== "all" ? currentCategoryMeta?.label : ""}
                {activeCollection !== "all" ? ` in ${currentCollectionMeta?.name}` : ""}).
              </p>
              <Button onClick={handleClearFilters} variant="editorial" className="mt-6">
                Clear Filters & Show All Products
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* ── Lookbook & Customer Confidence ──────────────── */}
      <section className="mt-20">
        <BuildYourLook liveProducts={liveProducts} />
      </section>
      <ShoppingConfidence />
      <NewsletterBand />
    </main>
  );
}
