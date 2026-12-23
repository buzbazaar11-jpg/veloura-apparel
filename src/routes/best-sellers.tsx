import { createFileRoute } from "@tanstack/react-router";

import { ShopPage } from "@/components/veloura/commerce";

export const Route = createFileRoute("/best-sellers")({
  head: () => ({
    meta: [
      { title: "Best Sellers — VELOURA APPAREL" },
      { name: "description", content: "The most-loved VELOURA APPAREL pieces, chosen by customers like you." },
      { property: "og:title", content: "Best Sellers — VELOURA APPAREL" },
      { property: "og:description", content: "The most-loved VELOURA APPAREL pieces." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <ShopPage mode="best" />,
});
