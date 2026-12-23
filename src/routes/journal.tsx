import { createFileRoute } from "@tanstack/react-router";

import { JournalPage } from "@/components/veloura/commerce";

export const Route = createFileRoute("/journal")({
  head: () => ({
    meta: [
      { title: "The VELOURA APPAREL Journal" },
      { name: "description", content: "Styling guides, wardrobe thinking and stories from inside VELOURA APPAREL." },
      { property: "og:title", content: "The VELOURA APPAREL Journal" },
      { property: "og:description", content: "Notes on modern dressing from VELOURA APPAREL." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: JournalPage,
});
