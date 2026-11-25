// ── Scent Obsession — Perfume Store Data ──────────────────────────────────────
import { formatMoney } from "./currency";

// ── Perfume images (Local /images + Verified 200 OK CDN) ─────────────────────
const perfumeHero    = "/images/hero-perfume.jpg";
const perfumeHero2   = "https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=1200&q=80";
const perfumeHero3   = "https://images.unsplash.com/photo-1619994403073-2cec844b8e63?w=1200&q=80";
const perfumeGold    = "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=800&q=80";
const perfumeBlack   = "https://images.unsplash.com/photo-1619994403073-2cec844b8e63?w=800&q=80";
const perfumeRose    = "https://images.unsplash.com/photo-1563170351-be82bc888aa4?w=800&q=80";
const perfumeOud     = "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=800&q=80";
const perfumeWhite   = "https://images.unsplash.com/photo-1547887537-6158d64c35b3?w=800&q=80";
const perfumeArabic  = "https://images.unsplash.com/photo-1575425186775-b8de9a427e67?w=800&q=80";
const perfumeGift    = "/images/perfume-gift.jpg";
const perfumeLadies  = "https://images.unsplash.com/photo-1563170351-be82bc888aa4?w=800&q=80";
const perfumeMens    = "https://images.unsplash.com/photo-1486572788966-cfd3df1f5b42?w=800&q=80";
const scentFloral    = "/images/scent-floral.jpg";
const scentWoody     = "https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=600&q=80";
const scentCitrus    = "/images/scent-citrus.jpg";
const scentOriental  = "https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=600&q=80";
const scentFresh     = "/images/scent-fresh.jpg";
export const storyImage = "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=80";

export type Product = {
  id: string;
  name: string;
  slug: string;
  price: number;
  salePrice?: number | undefined;
  rating: number;
  reviewCount: number;
  audience: string;
  category: string;
  collection?: string | null;
  description: string;
  images: string[];
  colors: string[];
  sizes: string[];
  stock: number;
  tags: string[];
  featured: boolean;
  newArrival: boolean;
  bestSeller: boolean;
  mood: "Floral" | "Woody" | "Oriental" | "Fresh" | "Citrus";
  fit: string;
  material: string;
  care: string;
  scentNotes?: string;
};

export type Article = {
  slug: string;
  category: string;
  title: string;
  description: string;
  image: string;
};

export const campaignImages = {
  one:   perfumeHero,
  two:   perfumeHero2,
  three: perfumeHero3,
  four:  perfumeGold,
};

export const scentFamilies = [
  { name: "Floral",   image: scentFloral,   slug: "floral",   desc: "Blooming rose, jasmine & peony" },
  { name: "Woody",    image: scentWoody,    slug: "woody",    desc: "Cedar, oud & sandalwood" },
  { name: "Citrus",   image: scentCitrus,   slug: "citrus",   desc: "Lemon, bergamot & mandarin" },
  { name: "Oriental", image: scentOriental, slug: "oriental", desc: "Amber, musk & exotic spices" },
  { name: "Fresh",    image: scentFresh,    slug: "fresh",    desc: "Aquatic, green & clean notes" },
];

export const categories = ["Arabic Collection", "Gift Collection", "Ladies Collection", "Mens Collection"];
export const sizes  = ["30ml", "50ml", "75ml", "100ml"];
export const colors = ["Gold", "Black", "Rose", "Silver", "Green"];
export const moods  = ["Floral", "Woody", "Oriental", "Fresh", "Citrus"] as const;

export const collectionsData = [
  { name: "Arabic Collection",  slug: "arabic-collection",  image: perfumeArabic,  description: "Luxurious Middle Eastern inspired fragrances with rich oud and amber notes." },
  { name: "Gift Collection",    slug: "gift-collection",    image: perfumeGift,    description: "Beautifully curated gift sets for every occasion — perfect for someone special." },
  { name: "Ladies Collection",  slug: "ladies-collection",  image: perfumeLadies,  description: "Elegant feminine fragrances from delicate florals to sensual orientals." },
  { name: "Mens Collection",    slug: "mens-collection",    image: perfumeMens,    description: "Bold, sophisticated scents crafted for the modern man." },
];

export const testimonials = [
  { name: "Aina Rahman",      location: "Kuala Lumpur", text: "Ordered the gift box for my partner — she absolutely loved it. The packaging was stunning and the fragrance lasted all day!", rating: 5 },
  { name: "Ayesha Khan",      location: "Dubai",        text: "Absolutely divine! The fragrance lasts all day and feels so luxurious. 9 PM Night Out is now my signature scent.",         rating: 5 },
  { name: "Fatima Al-Hassan", location: "Riyadh",       text: "Al Wisam Hasaas is exactly what I was looking for — rich oud but not overpowering. Never disappoints!",                  rating: 5 },
  { name: "Sara Malik",       location: "London",       text: "Baccarat Rouge 540 is incredible at this price point. Fast delivery, beautiful packaging, compliments everywhere.",       rating: 5 },
];

const catalog = [
  {
    id: "so-001", name: "9 PM Night Out", slug: "9-pm-night-out",
    price: 150, salePrice: 120,
    category: "Arabic Collection", collection: "Arabic Collection",
    description: "An intoxicating evening fragrance that opens with fresh bergamot and cardamom, settling into warm amber, musk, and sandalwood.",
    images: [perfumeGold, perfumeBlack], colors: ["Gold"], sizes: ["30ml", "50ml", "100ml"], stock: 18,
    tags: ["arabic", "oud", "evening", "bestseller", "amber"],
    featured: true, newArrival: false, bestSeller: true, mood: "Oriental" as const,
    fit: "Eau de Parfum", material: "Bergamot · Cardamom · Amber · Musk · Sandalwood",
    care: "Store in a cool, dry place away from direct sunlight.",
    scentNotes: "Top: Bergamot, Cardamom | Heart: Jasmine, Rose | Base: Amber, Musk, Sandalwood",
  },
  {
    id: "so-002", name: "Al Wisam Hasaas", slug: "al-wisam-hasaas",
    price: 160, salePrice: 130,
    category: "Arabic Collection", collection: "Arabic Collection",
    description: "A warm, spicy oriental fragrance with deep oud and rose notes, inspired by timeless Arabic perfumery tradition.",
    images: [perfumeArabic, perfumeOud], colors: ["Gold", "Black"], sizes: ["50ml", "100ml"], stock: 12,
    tags: ["arabic", "oud", "rose", "bestseller", "spicy"],
    featured: true, newArrival: false, bestSeller: true, mood: "Oriental" as const,
    fit: "Eau de Parfum", material: "Oud · Rose · Saffron · Amber · Vanilla",
    care: "Store in a cool, dry place away from direct sunlight.",
    scentNotes: "Top: Saffron, Cardamom | Heart: Rose, Oud | Base: Amber, Vanilla, Musk",
  },
  {
    id: "so-003", name: "Asad Collection 4×25ml", slug: "asad-collection-4x25ml",
    price: 180,
    category: "Gift Collection", collection: "Gift Collection",
    description: "An exclusive gift set with four complementary 25ml fragrances, presented in a beautifully crafted luxury box.",
    images: [perfumeGift, perfumeGold], colors: ["Gold"], sizes: ["4×25ml"], stock: 20,
    tags: ["gift", "set", "arabic", "new"],
    featured: true, newArrival: true, bestSeller: false, mood: "Oriental" as const,
    fit: "Eau de Parfum Gift Set", material: "4 Exclusive Fragrances · Luxury Gift Box",
    care: "Store in a cool, dry place away from direct sunlight.",
    scentNotes: "Four unique scent profiles — from fresh to oriental",
  },
  {
    id: "so-004", name: "Baccarat Rouge 540", slug: "baccarat-rouge-540",
    price: 148, salePrice: 118,
    category: "Ladies Collection", collection: "Ladies Collection",
    description: "A luminous, addictive masterpiece. Sweet jasmine and saffron meld with woody cedar and ambergris for a truly unforgettable scent.",
    images: [perfumeRose, perfumeLadies], colors: ["Rose", "Gold"], sizes: ["30ml", "50ml", "100ml"], stock: 25,
    tags: ["ladies", "floral", "bestseller", "luxury", "jasmine"],
    featured: true, newArrival: false, bestSeller: true, mood: "Floral" as const,
    fit: "Eau de Parfum", material: "Jasmine · Saffron · Cedar · Ambergris · Fir Resin",
    care: "Store in a cool, dry place away from direct sunlight.",
    scentNotes: "Top: Saffron, Jasmine | Heart: Amberwood | Base: Fir Resin, Ambergris",
  },
  {
    id: "so-005", name: "Rose Velvet", slug: "rose-velvet",
    price: 135,
    category: "Ladies Collection", collection: "Ladies Collection",
    description: "A velvety feminine fragrance — fresh rose petals bloom over warm musk and sandalwood for a soft, romantic signature.",
    images: [perfumeRose, perfumeWhite], colors: ["Rose"], sizes: ["30ml", "50ml", "100ml"], stock: 22,
    tags: ["ladies", "rose", "floral", "feminine", "new"],
    featured: true, newArrival: true, bestSeller: false, mood: "Floral" as const,
    fit: "Eau de Parfum", material: "Rose · Peony · Musk · Sandalwood · Vanilla",
    care: "Store in a cool, dry place away from direct sunlight.",
    scentNotes: "Top: Rose, Peony | Heart: Lily, Iris | Base: Musk, Sandalwood, Vanilla",
  },
  {
    id: "so-006", name: "Noir Intense", slug: "noir-intense",
    price: 165, salePrice: 130,
    category: "Mens Collection", collection: "Mens Collection",
    description: "Bold and authoritative — rich vetiver and smoky leather softened by bergamot and black pepper, creating a confident, lasting presence.",
    images: [perfumeBlack, perfumeMens], colors: ["Black", "Silver"], sizes: ["50ml", "100ml"], stock: 15,
    tags: ["mens", "woody", "bestseller", "leather", "dark"],
    featured: true, newArrival: false, bestSeller: true, mood: "Woody" as const,
    fit: "Eau de Parfum", material: "Vetiver · Leather · Bergamot · Black Pepper · Cedar",
    care: "Store in a cool, dry place away from direct sunlight.",
    scentNotes: "Top: Bergamot, Black Pepper | Heart: Leather, Cardamom | Base: Vetiver, Cedar, Musk",
  },
  {
    id: "so-007", name: "Oud Royale", slug: "oud-royale",
    price: 220,
    category: "Arabic Collection", collection: "Arabic Collection",
    description: "A majestic composition fit for royalty. Premium oud blended with rose, amber, and precious resins for an intensely rich and enduring fragrance.",
    images: [perfumeOud, perfumeArabic], colors: ["Gold", "Black"], sizes: ["50ml", "100ml"], stock: 8,
    tags: ["arabic", "oud", "luxury", "new"],
    featured: true, newArrival: true, bestSeller: false, mood: "Oriental" as const,
    fit: "Extrait de Parfum", material: "Oud · Rose · Saffron · Amber · Resin · Musk",
    care: "Store in a cool, dry place away from direct sunlight.",
    scentNotes: "Top: Rose, Saffron | Heart: Oud, Amber | Base: Resin, Musk, Vanilla",
  },
  {
    id: "so-008", name: "Citrus Bloom", slug: "citrus-bloom",
    price: 110,
    category: "Ladies Collection", collection: "Ladies Collection",
    description: "A refreshing burst of citrus and florals for daytime wear. Zesty lemon and bergamot dance with white jasmine for an energising, uplifting scent.",
    images: [perfumeWhite, perfumeLadies], colors: ["White", "Silver"], sizes: ["30ml", "50ml", "100ml"], stock: 30,
    tags: ["ladies", "citrus", "fresh", "daytime", "new"],
    featured: false, newArrival: true, bestSeller: false, mood: "Citrus" as const,
    fit: "Eau de Toilette", material: "Lemon · Bergamot · Jasmine · White Tea · Musk",
    care: "Store in a cool, dry place away from direct sunlight.",
    scentNotes: "Top: Lemon, Bergamot | Heart: Jasmine, White Tea | Base: Musk, Cedarwood",
  },
  {
    id: "so-009", name: "Cedar & Sage", slug: "cedar-and-sage",
    price: 145,
    category: "Mens Collection", collection: "Mens Collection",
    description: "An earthy, grounding fragrance for the calm and confident man. Fresh sage and aromatic herbs blended with cedar and vetiver.",
    images: [perfumeMens, perfumeBlack], colors: ["Green", "Brown"], sizes: ["50ml", "100ml"], stock: 17,
    tags: ["mens", "woody", "fresh", "natural"],
    featured: false, newArrival: true, bestSeller: false, mood: "Fresh" as const,
    fit: "Eau de Parfum", material: "Sage · Cedar · Vetiver · Herbs · Musk",
    care: "Store in a cool, dry place away from direct sunlight.",
    scentNotes: "Top: Sage, Bergamot | Heart: Cedar, Lavender | Base: Vetiver, Musk",
  },
  {
    id: "so-010", name: "Luxury Gift Box", slug: "luxury-gift-box",
    price: 250,
    category: "Gift Collection", collection: "Gift Collection",
    description: "The ultimate fragrance gift — three most loved scents in a stunning presentation box, elegantly wrapped and ready to delight.",
    images: [perfumeGift, perfumeGold], colors: ["Gold"], sizes: ["3×50ml"], stock: 10,
    tags: ["gift", "luxury", "set", "bestseller"],
    featured: true, newArrival: false, bestSeller: true, mood: "Oriental" as const,
    fit: "Eau de Parfum Gift Set", material: "Three Luxury Fragrances · Premium Gift Box",
    care: "Store in a cool, dry place away from direct sunlight.",
    scentNotes: "Three signature fragrances curated for a perfect gifting experience",
  },
  {
    id: "so-011", name: "Amber Dusk", slug: "amber-dusk",
    price: 128, salePrice: 99,
    category: "Arabic Collection", collection: "Arabic Collection",
    description: "Rich amber and vanilla warmed with cinnamon and precious woods for a cosy, intimate aura that captures the golden hour of dusk.",
    images: [perfumeGold, perfumeOud], colors: ["Gold", "Amber"], sizes: ["30ml", "50ml", "100ml"], stock: 24,
    tags: ["arabic", "amber", "warm", "vanilla", "evening"],
    featured: false, newArrival: false, bestSeller: false, mood: "Oriental" as const,
    fit: "Eau de Parfum", material: "Amber · Vanilla · Cinnamon · Sandalwood · Benzoin",
    care: "Store in a cool, dry place away from direct sunlight.",
    scentNotes: "Top: Cinnamon, Cardamom | Heart: Amber, Rose | Base: Vanilla, Sandalwood, Benzoin",
  },
  {
    id: "so-012", name: "White Jasmine", slug: "white-jasmine",
    price: 120,
    category: "Ladies Collection", collection: "Ladies Collection",
    description: "Pure, radiant, and timeless. A single-note jasmine fragrance of exceptional quality — luminous petals captured at their peak bloom.",
    images: [perfumeWhite, perfumeRose], colors: ["White"], sizes: ["30ml", "50ml", "100ml"], stock: 20,
    tags: ["ladies", "jasmine", "floral", "white", "feminine"],
    featured: false, newArrival: false, bestSeller: false, mood: "Floral" as const,
    fit: "Eau de Parfum", material: "Jasmine · Gardenia · White Musk · Cedarwood",
    care: "Store in a cool, dry place away from direct sunlight.",
    scentNotes: "Top: Jasmine Petals | Heart: Gardenia, Tuberose | Base: White Musk, Cedarwood",
  },
];

export const articles: Article[] = [
  { slug: "find-your-signature-scent",   category: "Guide",      title: "How to Find Your Signature Scent",         description: "A simple guide to discovering the fragrance that tells your story — exploring scent families, testing tips, and trusting your senses.", image: perfumeHero },
  { slug: "art-of-layering-fragrances",  category: "Styling",    title: "The Art of Layering Fragrances",           description: "Combine scents like a perfumer — how to layer body mist, oil, and eau de parfum for a truly unique, long-lasting aura.",            image: perfumeGold },
  { slug: "arabic-perfumery-tradition",  category: "Editorial",  title: "The Rich Tradition of Arabic Perfumery",   description: "Journey into the world of oud, bakhoor, and attar — the ancient art of fragrance-making from the Arabian Peninsula.",                image: perfumeArabic },
  { slug: "perfect-fragrance-gift",      category: "Gift Guide", title: "The Perfect Fragrance Gift",               description: "How to choose a scent for someone special — occasions, personality, and presentation tips that make the gift unforgettable.",       image: perfumeGift },
  { slug: "how-to-make-perfume-last",    category: "Tips",       title: "How to Make Your Perfume Last All Day",    description: "Insider secrets on application technique, skin prep, and scent-layering to extend your fragrance from morning to midnight.",           image: perfumeWhite },
];

export const storeConfig = {
  currency: "USD",
  freeShippingThreshold: 100,
  standardShipping: 10,
  expressShipping: 20,
  announcement: "FREE SHIPPING ON ORDERS OVER $100 · DISCOVER YOUR NEXT OBSESSION",
};

export const coupons: Record<string, number> = {
  SCENT10:    10,
  OBSESSED20: 20,
  NEWSCENT15: 15,
};

export const products: Product[] = catalog.map((p, index) => ({
  ...p,
  mood: p.mood,
  price: Number(p.price),
  rating: [4.9, 4.8, 4.9, 4.7][index % 4] ?? 4.8,
  reviewCount: 42 + index * 11,
  audience: p.category.includes("Ladies") ? "Women" : p.category.includes("Mens") ? "Men" : "Unisex",
}));

export function productPrice(product: Product | null | undefined): number {
  if (!product) return 0;
  const sale = Number(product.salePrice);
  const reg  = Number(product.price);
  if (Number.isFinite(sale) && sale > 0) return sale;
  if (Number.isFinite(reg)  && reg  >= 0) return reg;
  return 0;
}

export function formatPrice(price: number): string {
  return formatMoney(price);
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
