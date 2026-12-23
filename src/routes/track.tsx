import { createFileRoute } from "@tanstack/react-router";

import { TrackOrderPage } from "@/components/veloura/commerce";

export const Route = createFileRoute("/track")({
  head: () => ({
    meta: [
      { title: "Track Order — VELOURA APPAREL" },
      { name: "description", content: "Track your VELOURA APPAREL order from confirmation through delivery." },
      { property: "og:title", content: "Track Order — VELOURA APPAREL" },
      { property: "og:description", content: "Track your VELOURA APPAREL order." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TrackOrderPage,
});
