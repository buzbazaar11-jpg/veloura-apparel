import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowRight, Check, Copy, MessageCircle, Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { useVelouraStore } from "@/lib/veloura-store";
import { defaultFaqs, formatPrice } from "@/lib/veloura-data";
import { useSettings, usePopups, useFaqs, useCoupons } from "@/lib/api";
import { Logo } from "./logo";

export function ShoppingConfidence() {
  const { applyCoupon } = useVelouraStore();
  const [selected, setSelected] = useState("");
  const { data: faqsData, isLoading: faqsLoading } = useFaqs();
  const { data: couponsData, isLoading: couponsLoading } = useCoupons();

  const liveFaqs = faqsData?.faqs ?? [];
  const faqs = liveFaqs.length > 0 ? liveFaqs : defaultFaqs;
  const liveCoupons = couponsData?.coupons ?? [];

  return (
    <section id="shopping-help" className="w-full bg-background scroll-mt-24">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
          <div>
            <p className="text-xs font-medium tracking-[0.16em] text-muted-foreground uppercase">
              Questions & Care
            </p>
            <h2 className="mt-3 font-display text-4xl leading-tight sm:text-5xl text-balance">
              Everything to know before you order.
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-6 text-muted-foreground">
              Clear nationwide shipping, Cash on Delivery, and straightforward 7-day size exchanges on every piece.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Button asChild variant="outline">
                <Link to="/track">
                  Track your order <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Link
                to="/contact"
                className="text-xs font-semibold uppercase tracking-[0.14em] text-foreground underline underline-offset-4 hover:text-sage transition-colors"
              >
                Contact Support
              </Link>
            </div>
          </div>

          <div className="divide-y divide-border border-y border-border">
            {faqsLoading ? (
              <div className="space-y-4 py-4">
                {[0, 1, 2, 3].map((i) => (
                  <div key={i} className="animate-pulse py-3">
                    <div className="h-4 w-2/3 rounded bg-muted" />
                  </div>
                ))}
              </div>
            ) : (
              faqs.map((faq) => (
                <details key={faq.id} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-foreground">
                    <span>{faq.question}</span>
                    <Plus className="size-4 shrink-0 text-muted-foreground group-open:hidden" />
                    <Minus className="hidden size-4 shrink-0 text-muted-foreground group-open:block" />
                  </summary>
                  <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground">{faq.answer}</p>
                </details>
              ))
            )}
          </div>
        </div>

        {!couponsLoading && liveCoupons.length > 0 && (
          <div className="mt-12 border-t border-border pt-10">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
              Available Offers
            </p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {liveCoupons.map((coupon) => {
                const amount =
                  coupon.discount_type === "percent"
                    ? `${coupon.discount_value}%`
                    : formatPrice(coupon.discount_value);
                return (
                  <div
                    key={coupon.id}
                    className="flex items-center justify-between gap-4 rounded-md border border-border bg-card px-5 py-4"
                  >
                    <div>
                      <p className="text-sm font-semibold tabular-nums">
                        {amount} off · {coupon.code}
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {coupon.description ?? "One code per order"}
                      </p>
                    </div>
                    <Button
                      size="icon"
                      variant="ghost"
                      title={`Apply ${coupon.code}`}
                      aria-label={`Apply ${coupon.code}`}
                      onClick={() => {
                        void applyCoupon(coupon.code).then((ok) => {
                          if (ok) setSelected(coupon.code);
                        });
                      }}
                    >
                      {selected === coupon.code ? <Check className="size-4 text-sage" /> : <Copy className="size-4" />}
                    </Button>
                  </div>
                );
              })}
            </div>
            <p role="status" className="mt-3 min-h-5 text-xs text-sage">
              {selected ? `${selected} applied. Your discount will appear in the bag.` : ""}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

export function CustomerExtras() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const { applyCoupon, isCartOpen, isSearchOpen } = useVelouraStore();
  const [open, setOpen] = useState(false);
  const [applied, setApplied] = useState(false);
  const { data: popupData } = usePopups();
  const { data: settingsData } = useSettings();
  const { data: couponsData } = useCoupons();

  const activePopup = popupData?.popups?.find((p) => p.active !== false) ?? null;
  const waNumber = settingsData?.settings?.whatsapp_number ?? "";
  // Never fire on arrival; minimum 20s dwell before promotional modal can appear.
  const delayMs = Math.max(20, activePopup?.delay_seconds ?? 20) * 1000;

  const liveCoupons = couponsData?.coupons ?? [];
  const popupCouponCode = activePopup?.coupon_code ?? liveCoupons[0]?.code ?? null;

  useEffect(() => {
    if (pathname !== "/") {
      setOpen(false);
      return;
    }
    if (!activePopup && liveCoupons.length === 0) return;
    let dismissed = false;
    try {
      dismissed = Date.now() - Number(localStorage.getItem("veloura-offer-dismissed") ?? 0) < 7 * 86400000;
    } catch {
      /* Storage may be unavailable. */
    }
    if (dismissed) return;
    const timer = window.setTimeout(() => setOpen(true), delayMs);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, delayMs, activePopup, liveCoupons.length]);

  const close = () => {
    setOpen(false);
    try {
      localStorage.setItem("veloura-offer-dismissed", String(Date.now()));
    } catch {
      /* Still dismiss in memory. */
    }
  };

  return (
    <>
      {waNumber && (
        <Button asChild size="icon" className="whatsapp-float" title="Chat on WhatsApp">
          <a
            href={`https://wa.me/${waNumber}?text=Hello%20VELOURA%20APPAREL%2C%20I%20have%20a%20question%20about%20a%20product.`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with Veloura Apparel on WhatsApp"
          >
            <MessageCircle className="size-6" />
          </a>
        </Button>
      )}

      {popupCouponCode && (
        <Dialog
          open={open && !isCartOpen && !isSearchOpen}
          onOpenChange={(value) => {
            if (!value) close();
          }}
        >
          <DialogContent className="offer-popup max-w-md rounded-md text-center">
            <Logo className="mx-auto" />
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
              Welcome Offer
            </p>
            <DialogTitle className="font-display text-4xl">
              {activePopup?.title ?? "10% off your first order."}
            </DialogTitle>
            <DialogDescription>
              {activePopup?.message ??
                `Use code ${popupCouponCode} at checkout on all Veloura Apparel essentials.`}
            </DialogDescription>
            <div className="border-y border-dashed border-border py-4 font-sans text-lg font-semibold tracking-widest">
              {popupCouponCode}
            </div>
            <Button
              onClick={() => {
                void applyCoupon(popupCouponCode).then((ok) => {
                  if (ok) setApplied(true);
                });
              }}
            >
              {applied ? (
                <>
                  <Check className="size-4" /> Offer applied
                </>
              ) : (
                <>
                  Apply offer <ArrowRight className="size-4" />
                </>
              )}
            </Button>
            <Button asChild variant="outline" onClick={close}>
              <Link to="/new-arrivals">Explore new arrivals</Link>
            </Button>
          </DialogContent>
        </Dialog>
      )}
    </>
  );
}