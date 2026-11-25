import { createFileRoute } from "@tanstack/react-router";

import { HomePage } from "@/components/veloura/commerce";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Scent Obsession — Luxury Fragrances & Perfumes" },
      { name: "description", content: "A fragrance is invisible, but the impression is unforgettable. Explore Arabic, Ladies, Mens & Gift perfume collections at The Scent Obsession." },
      { property: "og:title", content: "The Scent Obsession — Luxury Fragrances" },
      { property: "og:description", content: "Discover your next obsession. Luxury perfumes, Arabic oud, floral, woody & signature scents." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});
