// ── Locally bundled studio & campaign imagery (zero broken external links) ──
import campaignStreet from "@/assets/mens-campaign-street.jpg";
import campaignEveryday from "@/assets/mens-campaign-everyday.jpg";
import overshirtImg from "@/assets/mens-overshirt.jpg";
import accessoriesFlatlayImg from "@/assets/mens-accessories.jpg";
import jacketImg from "@/assets/mens-jacket.jpg";
import teeImg from "@/assets/mens-tee.jpg";
import shirtImg from "@/assets/mens-shirt.jpg";
import cargoImg from "@/assets/mens-cargo.jpg";
import hoodieImg from "@/assets/mens-hoodie.jpg";
import sneakerImg from "@/assets/mens-sneakers.jpg";
import trouserImg from "@/assets/mens-trousers.jpg";
import catalogGridImg from "@/assets/mens-catalog-grid.jpg";

// Dedicated studio shots generated for individual products
import leatherBeltImg from "@/assets/images/product_leather_belt_1798014105615.jpg";
import utilityToteImg from "@/assets/images/product_utility_tote_1798014105471.jpg";
import cityCapImg from "@/assets/images/product_city_cap_1798014106217.jpg";
import knitPoloImg from "@/assets/images/product_knit_polo_1798014106764.jpg";
import wideDenimImg from "@/assets/images/product_wide_denim_1798014106774.jpg";
import leatherJacketImg from "@/assets/images/product_leather_jacket_1798014106977.jpg";

// Dedicated studio shots for Women's department
import womensTrenchImg from "@/assets/images/womens_trench_coat_1798014920543.jpg";
import womensDressImg from "@/assets/images/womens_midi_dress_1798014922026.jpg";
import womensKnitImg from "@/assets/images/womens_knit_sweater_1798014922963.jpg";
import womensLoafersImg from "@/assets/images/womens_leather_loafers_1798014921818.jpg";
import womensBagImg from "@/assets/images/womens_shoulder_bag_1798014923050.jpg";

// Dedicated studio shots for Kids' department
import kidsPufferImg from "@/assets/images/kids_puffer_jacket_1798014922878.jpg";
import kidsHoodieImg from "@/assets/images/kids_fleece_hoodie_1798014922570.jpg";
import kidsJoggerSetImg from "@/assets/images/kids_jogger_set_1798014925253.jpg";
import kidsStripedTeeImg from "@/assets/images/kids_striped_tee_1798014923688.jpg";
import kidsSneakersImg from "@/assets/images/kids_court_sneakers_1798014924193.jpg";

import { formatMoney } from "./currency";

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
  mood: "Minimal" | "Street" | "Everyday" | "Elevated";
  fit: string;
  material: string;
  care: string;
};

export type Article = {
  slug: string;
  category: string;
  title: string;
  description: string;
  image: string;
};

export type CuratedCollection = {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  category?: string;
  image: string;
};

export type LookBundle = {
  id: string;
  name: string;
  subtitle: string;
  slugs: [string, string, string];
};

export const campaignImages = {
  one: campaignStreet,
  two: campaignEveryday,
  three: overshirtImg,
  four: accessoriesFlatlayImg,
  grid: catalogGridImg,
};

export const categoryShowcase = [
  { name: "Jackets", slug: "Jackets", subtitle: "Leather & tailored layers", image: leatherJacketImg },
  { name: "Shirts", slug: "Shirts", subtitle: "Poplin, twill & knit polos", image: shirtImg },
  { name: "T-Shirts", slug: "T-Shirts", subtitle: "Heavyweight everyday cotton", image: teeImg },
  { name: "Trousers", slug: "Trousers", subtitle: "Pleated, cargo & raw denim", image: trouserImg },
  { name: "Sneakers", slug: "Sneakers", subtitle: "Minimal low-top leather", image: sneakerImg },
  { name: "Accessories", slug: "Accessories", subtitle: "Belts, totes & headwear", image: leatherBeltImg },
] as const;

export const departmentShowcase = [
  {
    id: "dept-mens",
    department: "Mens" as const,
    name: "Men",
    subtitle: "Leather layers, shirts, trousers & sneakers",
    countLabel: "15 pieces",
    image: leatherJacketImg,
  },
  {
    id: "dept-womens",
    department: "Womens" as const,
    name: "Women",
    subtitle: "Outerwear, dresses, knitwear, loafers & handbags",
    countLabel: "5 pieces",
    image: womensTrenchImg,
  },
  {
    id: "dept-kids",
    department: "Kids" as const,
    name: "Kids",
    subtitle: "Puffers, co-ord sets, fleece & court sneakers",
    countLabel: "5 pieces",
    image: kidsPufferImg,
  },
] as const;

export const departmentCategories = {
  Mens: categoryShowcase,
  Womens: [
    { name: "Outerwear", slug: "Jackets", subtitle: "Tailored coats & layers", image: womensTrenchImg },
    { name: "Dresses", slug: "Dresses", subtitle: "Pleated linen & midi cuts", image: womensDressImg },
    { name: "Knitwear", slug: "Knitwear", subtitle: "Fine ribbed merino knits", image: womensKnitImg },
    { name: "Footwear", slug: "Footwear", subtitle: "Full-grain leather loafers", image: womensLoafersImg },
    { name: "Handbags", slug: "Handbags", subtitle: "Structured shoulder bags", image: womensBagImg },
  ],
  Kids: [
    { name: "Jackets", slug: "Jackets", subtitle: "Lightweight padded puffers", image: kidsPufferImg },
    { name: "Hoodies", slug: "Hoodies", subtitle: "Cozy organic cotton fleece", image: kidsHoodieImg },
    { name: "Kids Sets", slug: "Kids Sets", subtitle: "Matched sweat & jogger sets", image: kidsJoggerSetImg },
    { name: "T-Shirts", slug: "T-Shirts", subtitle: "Soft everyday cotton tees", image: kidsStripedTeeImg },
    { name: "Footwear", slug: "Footwear", subtitle: "Easy-strap court sneakers", image: kidsSneakersImg },
  ],
} as const;

export const curatedCollections: CuratedCollection[] = [
  {
    id: "col-outerwear",
    slug: "outerwear",
    name: "Outerwear & Leather",
    tagline: "Structured layers built to last",
    category: "Jackets",
    image: leatherJacketImg,
  },
  {
    id: "col-womens",
    slug: "womens-edit",
    name: "Women's Edit",
    tagline: "Coats, dresses, loafers & bags",
    category: "Dresses",
    image: womensTrenchImg,
  },
  {
    id: "col-kids",
    slug: "kids-edit",
    name: "Kids' Edit",
    tagline: "Soft fleece, sets & sneakers",
    category: "Kids Sets",
    image: kidsJoggerSetImg,
  },
  {
    id: "col-shirts",
    slug: "shirts",
    name: "Shirts & Overshirts",
    tagline: "Breathable weaves, crisp drape",
    category: "Shirts",
    image: overshirtImg,
  },
  {
    id: "col-trousers",
    slug: "trousers",
    name: "Trousers & Denim",
    tagline: "Relaxed tailoring & cargo utility",
    category: "Trousers",
    image: wideDenimImg,
  },
  {
    id: "col-essentials",
    slug: "essentials",
    name: "Everyday Essentials",
    tagline: "Core tees, hoodies & knitwear",
    category: "T-Shirts",
    image: hoodieImg,
  },
  {
    id: "col-accessories",
    slug: "accessories",
    name: "Footwear & Carry",
    tagline: "Leather belts, bags & loafers",
    category: "Accessories",
    image: womensBagImg,
  },
];

export const lookBundles: LookBundle[] = [
  {
    id: "look-evening",
    name: "Evening Monochrome",
    subtitle: "Leather zip layer over crisp cotton and tailored wool.",
    slugs: ["veloura-signature-jacket", "veloura-essential-oversized-tee", "veloura-everyday-trouser"],
  },
  {
    id: "look-everyday",
    name: "Everyday Layering",
    subtitle: "Relaxed sage overshirt paired with cargo utility and white leather.",
    slugs: ["veloura-essential-overshirt", "veloura-relaxed-cargo", "veloura-minimal-runner"],
  },
  {
    id: "look-weekend",
    name: "Smart Weekend",
    subtitle: "Fine-knit polo, raw charcoal denim, and full-grain finishing.",
    slugs: ["veloura-fine-knit-polo", "veloura-wide-leg-denim", "veloura-leather-belt"],
  },
];

export const defaultHeroSlides = [
  {
    id: "slide-1",
    eyebrow: "Men · Women · Kids",
    title: "Refined Layers for Every Day.",
    description:
      "Tailored outerwear, organic cotton essentials, footwear, and leather goods designed for men, women, and kids around quiet proportions.",
    cta_label: "Shop the Collection",
    cta_href: "/shop",
    image_url: campaignStreet,
  },
  {
    id: "slide-2",
    eyebrow: "Modern Family Wardrobe",
    title: "Effortless From Workday to Evening.",
    description:
      "Breathable Oxford shirts, structured twill overshirts, and draped pleated trousers made to pair cleanly with everything you own.",
    cta_label: "Explore New Arrivals",
    cta_href: "/new-arrivals",
    image_url: campaignEveryday,
  },
  {
    id: "slide-3",
    eyebrow: "Finishing Touches",
    title: "Details That Hold the Look Together.",
    description:
      "Brushed-buckle leather belts, heavy canvas carry, and minimal low-top leather sneakers designed without loud logos.",
    cta_label: "Shop Accessories",
    cta_href: "/shop?category=Accessories",
    image_url: accessoriesFlatlayImg,
  },
];

export const defaultFaqs = [
  {
    id: "faq-delivery",
    question: "How long does delivery take across Pakistan?",
    answer:
      "Orders dispatch within 24 hours. Standard delivery takes 2–3 business days in major cities (Lahore, Karachi, Islamabad) and 3–5 business days nationwide. Free shipping applies on orders over Rs. 15,000.",
  },
  {
    id: "faq-cod",
    question: "Is Cash on Delivery (COD) available?",
    answer:
      "Yes, Cash on Delivery is available nationwide across Pakistan. You can inspect your order total, delivery fee, and any active coupon discount before placing your order.",
  },
  {
    id: "faq-exchange",
    question: "What if the size doesn't fit right?",
    answer:
      "We offer a straightforward 7-day size exchange on unworn items with original tags attached. Reach out via WhatsApp or email with your order number and preferred size.",
  },
  {
    id: "faq-care",
    question: "How should I care for leather jackets and heavyweight cotton?",
    answer:
      "Store leather pieces on wide padded hangers away from direct sunlight and condition occasionally. Heavyweight cotton tees and hoodies wash best cold, inside out, and air dried.",
  },
];

export const defaultCustomerReviews = [
  {
    id: "rev-1",
    customer_name: "Saad Ahmed",
    city: "Lahore",
    rating: 5,
    title: "Leather grain feels genuinely premium",
    body: "Ordered the Signature Leather Jacket in L. Shoulders sit sharp, lining feels clean, and it arrived in two days well packed.",
    item: "Signature Leather Jacket",
  },
  {
    id: "rev-2",
    customer_name: "Bilal Qureshi",
    city: "Karachi",
    rating: 5,
    title: "Finally a heavyweight tee that holds collar shape",
    body: "Already washed the Essential Oversized Tee four times and the ribbed neck hasn't stretched at all. True to the size chart.",
    item: "Essential Oversized Tee",
  },
  {
    id: "rev-3",
    customer_name: "Usman Tariq",
    city: "Islamabad",
    rating: 5,
    title: "Clean drape on the pleated trousers",
    body: "Paired the Everyday Trouser with the Sage Overshirt for a dinner event. Fabric breathes well and the buckle belt matches seamlessly.",
    item: "Everyday Pleated Trouser",
  },
];

export const categories = [
  "Jackets",
  "T-Shirts",
  "Shirts",
  "Trousers",
  "Hoodies",
  "Dresses",
  "Knitwear",
  "Kids Sets",
  "Sneakers",
  "Footwear",
  "Handbags",
  "Accessories",
];
export const sizes = ["XS", "S", "M", "L", "XL", "XXL"];
export const kidsSizes = ["2-3Y", "4-5Y", "6-7Y", "8-10Y", "11-12Y"];
export const shoeSizes = ["36", "37", "38", "39", "40", "41", "42", "43", "44"];
export const kidsShoeSizes = ["EU 26", "EU 28", "EU 30", "EU 32", "EU 34"];
export const colors = ["Ivory", "Black", "Sage", "Stone", "Charcoal", "Taupe"];
export const moods = ["Minimal", "Street", "Everyday", "Elevated"] as const;

export const products: Product[] = [
  {
    id: "vl-001",
    name: "Signature Leather Jacket",
    slug: "veloura-signature-jacket",
    price: 18900,
    salePrice: 15900,
    rating: 4.9,
    reviewCount: 64,
    audience: "Men",
    category: "Jackets",
    collection: "outerwear",
    description:
      "A clean matte black zip jacket cut from supple full-grain leather with tonal hardware, structured shoulders, and smooth viscose lining.",
    images: [leatherJacketImg, campaignStreet],
    colors: ["Black"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    stock: 12,
    tags: ["jacket", "leather", "signature", "outerwear", "elevated", "minimal"],
    featured: true,
    newArrival: true,
    bestSeller: true,
    mood: "Elevated",
    fit: "Structured shoulders with a clean hip-length silhouette.",
    material: "100% full-grain sheep leather with viscose lining.",
    care: "Specialist leather clean only. Store on a wide hanger.",
  },
  {
    id: "vl-002",
    name: "Essential Oversized Tee",
    slug: "veloura-essential-oversized-tee",
    price: 3450,
    rating: 4.8,
    reviewCount: 112,
    audience: "Men",
    category: "T-Shirts",
    collection: "essentials",
    description:
      "Heavyweight 260 GSM combed cotton jersey with a boxy dropped shoulder and thick double-ribbed crew neck built to keep its structure.",
    images: [teeImg],
    colors: ["Ivory", "Black", "Sage"],
    sizes,
    stock: 38,
    tags: ["tee", "t-shirt", "essential", "minimal", "everyday"],
    featured: true,
    newArrival: true,
    bestSeller: true,
    mood: "Everyday",
    fit: "Relaxed oversized body with dropped shoulder seam.",
    material: "260 GSM 100% combed organic cotton.",
    care: "Machine wash cold inside out. Dry flat.",
  },
  {
    id: "vl-003",
    name: "Studio Cotton Shirt",
    slug: "veloura-studio-shirt",
    price: 4950,
    rating: 4.8,
    reviewCount: 73,
    audience: "Men",
    category: "Shirts",
    collection: "shirts",
    description:
      "Crisp ivory washed cotton shirt tailored with a relaxed drape, single chest pocket, and matte tonal buttons for weekday-to-evening wear.",
    images: [shirtImg, campaignEveryday],
    colors: ["Ivory", "Stone", "Black"],
    sizes,
    stock: 22,
    tags: ["shirt", "studio", "work", "minimal"],
    featured: true,
    newArrival: true,
    bestSeller: true,
    mood: "Minimal",
    fit: "Relaxed tailored fit with soft spread collar.",
    material: "100% brushed cotton poplin.",
    care: "Machine wash cold with similar colors. Warm iron.",
  },
  {
    id: "vl-004",
    name: "Relaxed Cargo Trouser",
    slug: "veloura-relaxed-cargo",
    price: 5950,
    salePrice: 4950,
    rating: 4.7,
    reviewCount: 51,
    audience: "Men",
    category: "Trousers",
    collection: "trousers",
    description:
      "Olive cotton twill cargo cut with a clean straight leg and low-profile gusset pockets that carry daily essentials without bulk.",
    images: [cargoImg],
    colors: ["Sage", "Black", "Stone"],
    sizes,
    stock: 15,
    tags: ["cargo", "trouser", "street", "relaxed"],
    featured: true,
    newArrival: true,
    bestSeller: false,
    mood: "Street",
    fit: "Mid-rise with relaxed straight leg.",
    material: "Washed cotton-nylon utility twill.",
    care: "Machine wash cold. Hang dry.",
  },
  {
    id: "vl-005",
    name: "Core Heavyweight Hoodie",
    slug: "veloura-core-hoodie",
    price: 6250,
    rating: 4.9,
    reviewCount: 89,
    audience: "Men",
    category: "Hoodies",
    collection: "essentials",
    description:
      "Double-lined hood, clean kangaroo pocket, and 420 GSM brushed charcoal fleece with zero visible branding for refined off-duty comfort.",
    images: [hoodieImg],
    colors: ["Charcoal", "Black", "Sage"],
    sizes,
    stock: 21,
    tags: ["hoodie", "core", "street", "everyday"],
    featured: true,
    newArrival: false,
    bestSeller: true,
    mood: "Street",
    fit: "Relaxed boxy fit with ribbed cuffs and hem.",
    material: "420 GSM brushed cotton fleece.",
    care: "Machine wash cold inside out.",
  },
  {
    id: "vl-006",
    name: "Minimal Leather Sneaker",
    slug: "veloura-minimal-runner",
    price: 9850,
    salePrice: 8290,
    rating: 4.8,
    reviewCount: 68,
    audience: "Men",
    category: "Sneakers",
    collection: "accessories",
    description:
      "Low-profile court silhouette crafted in smooth ivory calfskin with tonal stitched cupsole and cushioned leather footbed.",
    images: [sneakerImg],
    colors: ["Ivory", "Black"],
    sizes: ["39", "40", "41", "42", "43", "44", "45"],
    stock: 14,
    tags: ["sneaker", "runner", "minimal", "shoe"],
    featured: true,
    newArrival: false,
    bestSeller: true,
    mood: "Minimal",
    fit: "True to size with cushioned low-profile sole.",
    material: "Full-grain leather upper, stitched rubber sole.",
    care: "Wipe with a soft damp cloth and store with shoe trees.",
  },
  {
    id: "vl-007",
    name: "Everyday Pleated Trouser",
    slug: "veloura-everyday-trouser",
    price: 6450,
    salePrice: 5190,
    rating: 4.9,
    reviewCount: 92,
    audience: "Men",
    category: "Trousers",
    collection: "trousers",
    description:
      "Crisp front pleats and a fluid straight drape in muted taupe tailoring cloth designed to anchor both tees and crisp button-downs.",
    images: [trouserImg],
    colors: ["Taupe", "Black", "Stone"],
    sizes,
    stock: 24,
    tags: ["trouser", "everyday", "tailored", "elevated"],
    featured: true,
    newArrival: true,
    bestSeller: true,
    mood: "Elevated",
    fit: "Relaxed straight leg with pressed front crease.",
    material: "Viscose-poly suiting twill with natural stretch.",
    care: "Dry clean or gentle cold wash.",
  },
  {
    id: "vl-008",
    name: "Essential Twill Overshirt",
    slug: "veloura-essential-overshirt",
    price: 6850,
    salePrice: 5490,
    rating: 4.8,
    reviewCount: 57,
    audience: "Men",
    category: "Shirts",
    collection: "shirts",
    description:
      "Mid-weight olive cotton twill overshirt designed to wear open over an ivory tee or buttoned cleanly as a transitional jacket.",
    images: [overshirtImg, campaignEveryday],
    colors: ["Sage", "Charcoal", "Stone"],
    sizes,
    stock: 16,
    tags: ["overshirt", "shirt", "layer", "minimal"],
    featured: true,
    newArrival: true,
    bestSeller: false,
    mood: "Minimal",
    fit: "Boxy layering cut with clean chest patch pocket.",
    material: "Garment-dyed heavy cotton canvas.",
    care: "Machine wash cold, reshape while damp.",
  },
  {
    id: "vl-009",
    name: "Studio Wool Zip Jacket",
    slug: "veloura-studio-jacket",
    price: 12400,
    rating: 4.8,
    reviewCount: 41,
    audience: "Men",
    category: "Jackets",
    collection: "outerwear",
    description:
      "Minimalist charcoal Harrington-inspired zip jacket with a sharp point collar, brushed silver zipper, and clean welt pockets.",
    images: [jacketImg, campaignStreet],
    colors: ["Charcoal", "Black"],
    sizes,
    stock: 9,
    tags: ["jacket", "studio", "outerwear", "signature"],
    featured: true,
    newArrival: false,
    bestSeller: true,
    mood: "Elevated",
    fit: "Clean cropped waist with relaxed sleeves.",
    material: "Compact wool-blend Melton with satin lining.",
    care: "Dry clean only.",
  },
  {
    id: "vl-010",
    name: "Core Cotton Crew Tee",
    slug: "veloura-core-tee",
    price: 2850,
    salePrice: 2290,
    rating: 4.7,
    reviewCount: 134,
    audience: "Men",
    category: "T-Shirts",
    collection: "essentials",
    description:
      "Everyday regular-fit crew tee spun from breathable long-staple cotton that softens cleanly with every wash.",
    images: [teeImg],
    colors: ["Ivory", "Black", "Taupe"],
    sizes,
    stock: 46,
    tags: ["tee", "core", "minimal", "basic", "budget"],
    featured: false,
    newArrival: false,
    bestSeller: true,
    mood: "Minimal",
    fit: "Classic regular fit with straight hem.",
    material: "100% long-staple organic cotton jersey.",
    care: "Machine wash cold.",
  },
  {
    id: "vl-011",
    name: "Wide-Leg Raw Denim",
    slug: "veloura-wide-leg-denim",
    price: 7250,
    rating: 4.8,
    reviewCount: 46,
    audience: "Men",
    category: "Trousers",
    collection: "trousers",
    description:
      "Washed charcoal-black selvedge-inspired denim cut in a relaxed straight wide leg with subtle natural fade and matte metal hardware.",
    images: [wideDenimImg],
    colors: ["Charcoal", "Black"],
    sizes: ["28", "30", "32", "34", "36"],
    stock: 13,
    tags: ["denim", "jeans", "trouser", "street", "everyday"],
    featured: true,
    newArrival: true,
    bestSeller: true,
    mood: "Street",
    fit: "Mid-rise relaxed wide leg.",
    material: "13.5 oz 100% organic cotton denim.",
    care: "Wash sparingly inside out in cold water.",
  },
  {
    id: "vl-012",
    name: "Fine Knit Open Polo",
    slug: "veloura-fine-knit-polo",
    price: 4650,
    rating: 4.8,
    reviewCount: 54,
    audience: "Men",
    category: "Shirts",
    collection: "shirts",
    description:
      "Breathable sage open-collar short-sleeve knit polo engineered for crisp drape under blazers or standalone warm-weather tailoring.",
    images: [knitPoloImg],
    colors: ["Sage", "Ivory", "Black"],
    sizes,
    stock: 19,
    tags: ["knit", "polo", "shirt", "everyday", "minimal"],
    featured: true,
    newArrival: true,
    bestSeller: false,
    mood: "Everyday",
    fit: "Tailored slim-relaxed silhouette with ribbed cuffs.",
    material: "Fine-gauge cotton viscose knit.",
    care: "Hand wash cold, dry flat.",
  },
  {
    id: "vl-013",
    name: "Full-Grain Leather Belt",
    slug: "veloura-leather-belt",
    price: 2950,
    rating: 4.9,
    reviewCount: 78,
    audience: "Men",
    category: "Accessories",
    collection: "accessories",
    description:
      "Classic 32mm black pebbled full-grain leather belt finished with a solid brushed stainless steel rectangular buckle.",
    images: [leatherBeltImg, accessoriesFlatlayImg],
    colors: ["Black", "Taupe"],
    sizes: ["S (30-32)", "M (32-34)", "L (34-36)", "XL (36-38)"],
    stock: 28,
    tags: ["belt", "leather", "accessory", "minimal", "elevated"],
    featured: true,
    newArrival: false,
    bestSeller: true,
    mood: "Minimal",
    fit: "32mm versatile dress-to-casual width.",
    material: "Full-grain cowhide leather, brushed steel buckle.",
    care: "Wipe clean and condition twice a year.",
  },
  {
    id: "vl-014",
    name: "Canvas Utility Tote",
    slug: "veloura-utility-tote",
    price: 4450,
    rating: 4.8,
    reviewCount: 43,
    audience: "Men",
    category: "Accessories",
    collection: "accessories",
    description:
      "Structured heavyweight black cotton canvas daily carry tote with reinforced webbing handles, riveted outer slip pocket, and laptop sleeve.",
    images: [utilityToteImg, accessoriesFlatlayImg],
    colors: ["Black", "Sage"],
    sizes: ["One Size"],
    stock: 20,
    tags: ["tote", "bag", "accessory", "everyday"],
    featured: true,
    newArrival: true,
    bestSeller: false,
    mood: "Everyday",
    fit: "Fits up to a 16-inch laptop with everyday room.",
    material: "16 oz waxed cotton canvas.",
    care: "Spot clean with a damp soft cloth.",
  },
  {
    id: "vl-015",
    name: "Washed Twill City Cap",
    slug: "veloura-city-cap",
    price: 1950,
    rating: 4.7,
    reviewCount: 62,
    audience: "Men",
    category: "Accessories",
    collection: "accessories",
    description:
      "Unstructured six-panel low-profile baseball cap in garment-washed sage cotton twill with matte metal strap adjuster and zero loud logos.",
    images: [cityCapImg],
    colors: ["Sage", "Black", "Stone"],
    sizes: ["One Size"],
    stock: 34,
    tags: ["cap", "hat", "accessory", "street", "everyday"],
    featured: false,
    newArrival: true,
    bestSeller: false,
    mood: "Street",
    fit: "Adjustable low-crown six-panel fit.",
    material: "Washed brushed cotton twill.",
    care: "Spot clean only.",
  },

  // ── Women's Collection ───────────────────────────────────────────────────
  {
    id: "vl-w01",
    name: "Tailored Wool Trench Coat",
    slug: "veloura-womens-trench-coat",
    price: 14900,
    salePrice: 12490,
    rating: 4.9,
    reviewCount: 42,
    audience: "Womens",
    category: "Jackets",
    collection: "womens-edit",
    description:
      "A structured knee-length wool-blend trench coat with concealed buttons, removable tie waist belt, and clean raglan shoulders.",
    images: [womensTrenchImg],
    colors: ["Stone", "Taupe", "Black"],
    sizes: ["XS", "S", "M", "L", "XL"],
    stock: 16,
    tags: ["women", "womens", "coat", "trench", "outerwear", "minimal"],
    featured: true,
    newArrival: true,
    bestSeller: true,
    mood: "Elevated",
    fit: "Tailored straight silhouette with adjustable waist tie.",
    material: "65% brushed wool blend, 35% viscose lining.",
    care: "Dry clean only.",
  },
  {
    id: "vl-w02",
    name: "Pleated Linen Midi Dress",
    slug: "veloura-womens-midi-dress",
    price: 6950,
    salePrice: 5790,
    rating: 4.8,
    reviewCount: 38,
    audience: "Womens",
    category: "Dresses",
    collection: "womens-edit",
    description:
      "A breathable ivory linen-cotton midi dress finished with crisp chest pintucks, tailored half sleeves, and fluid A-line movement.",
    images: [womensDressImg],
    colors: ["Ivory", "Stone", "Sage"],
    sizes: ["XS", "S", "M", "L", "XL"],
    stock: 22,
    tags: ["women", "womens", "dress", "midi", "linen", "everyday"],
    featured: true,
    newArrival: true,
    bestSeller: false,
    mood: "Minimal",
    fit: "Fitted through the bodice with a flowing pleated skirt.",
    material: "55% European linen, 45% combed cotton.",
    care: "Gentle cold wash, line dry.",
  },
  {
    id: "vl-w03",
    name: "Ribbed Merino Knit Sweater",
    slug: "veloura-womens-knit-sweater",
    price: 5850,
    rating: 4.8,
    reviewCount: 31,
    audience: "Womens",
    category: "Knitwear",
    collection: "womens-edit",
    description:
      "A fine-gauge sage-olive ribbed crewneck sweater spun from soft merino blend yarn for warm, breathable layering.",
    images: [womensKnitImg],
    colors: ["Sage", "Ivory", "Charcoal"],
    sizes: ["XS", "S", "M", "L", "XL"],
    stock: 26,
    tags: ["women", "womens", "knitwear", "sweater", "merino", "minimal"],
    featured: true,
    newArrival: false,
    bestSeller: true,
    mood: "Minimal",
    fit: "Slim rib fit designed to tuck or wear untucked.",
    material: "70% extra-fine merino wool, 30% recycled nylon.",
    care: "Hand wash cold, dry flat.",
  },
  {
    id: "vl-w04",
    name: "Full-Grain Leather Loafers",
    slug: "veloura-womens-leather-loafers",
    price: 8950,
    salePrice: 7490,
    rating: 4.9,
    reviewCount: 29,
    audience: "Womens",
    category: "Footwear",
    collection: "womens-edit",
    description:
      "Hand-finished black full-grain leather penny loafers with cushioned insoles, low stacked heels, and clean almond toes.",
    images: [womensLoafersImg],
    colors: ["Black", "Taupe"],
    sizes: ["36", "37", "38", "39", "40", "41"],
    stock: 19,
    tags: ["women", "womens", "shoes", "footwear", "loafers", "leather"],
    featured: true,
    newArrival: true,
    bestSeller: true,
    mood: "Elevated",
    fit: "True to EU sizing with soft heel counter.",
    material: "100% full-grain calf leather upper and lining.",
    care: "Wipe clean and condition periodically.",
  },
  {
    id: "vl-w05",
    name: "Structured Leather Shoulder Bag",
    slug: "veloura-womens-shoulder-bag",
    price: 7850,
    rating: 4.9,
    reviewCount: 35,
    audience: "Womens",
    category: "Handbags",
    collection: "womens-edit",
    description:
      "A minimalist pebbled taupe leather shoulder bag accented with a brushed silver turn-lock clasp and interior zip pocket.",
    images: [womensBagImg],
    colors: ["Taupe", "Black", "Stone"],
    sizes: ["One Size"],
    stock: 20,
    tags: ["women", "womens", "handbag", "bag", "shoulder bag", "leather"],
    featured: false,
    newArrival: true,
    bestSeller: true,
    mood: "Elevated",
    fit: "Compact daily carry — fits phone, wallet, keys, and essentials.",
    material: "Full-grain pebbled leather with cotton twill lining.",
    care: "Store in dust bag away from direct sunlight.",
  },

  // ── Kids' Collection ─────────────────────────────────────────────────────
  {
    id: "vl-k01",
    name: "Junior Padded Puffer Jacket",
    slug: "veloura-kids-puffer-jacket",
    price: 5450,
    salePrice: 4590,
    rating: 4.9,
    reviewCount: 27,
    audience: "Kids",
    category: "Jackets",
    collection: "kids-edit",
    description:
      "A lightweight wind-resistant sage-olive hooded puffer with soft recycled fill, tonal zipper, and elasticated cuffs built for play.",
    images: [kidsPufferImg],
    colors: ["Sage", "Charcoal", "Stone"],
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-10Y", "11-12Y"],
    stock: 24,
    tags: ["kids", "junior", "jacket", "puffer", "outerwear", "winter"],
    featured: true,
    newArrival: true,
    bestSeller: true,
    mood: "Everyday",
    fit: "Easy relaxed fit with room for layering.",
    material: "Matte water-repellent shell with hypoallergenic fill.",
    care: "Machine wash cold gentle cycle.",
  },
  {
    id: "vl-k02",
    name: "Organic Cotton Fleece Hoodie",
    slug: "veloura-kids-fleece-hoodie",
    price: 3450,
    rating: 4.8,
    reviewCount: 33,
    audience: "Kids",
    category: "Hoodies",
    collection: "kids-edit",
    description:
      "An ultra-soft oatmeal-ivory pullover hoodie in brushed organic cotton fleece with a cozy double-lined hood and kangaroo pocket.",
    images: [kidsHoodieImg],
    colors: ["Ivory", "Sage", "Charcoal"],
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-10Y", "11-12Y"],
    stock: 30,
    tags: ["kids", "junior", "hoodie", "fleece", "everyday"],
    featured: false,
    newArrival: true,
    bestSeller: false,
    mood: "Everyday",
    fit: "Comfortable relaxed fit with ribbed hem and cuffs.",
    material: "100% brushed organic cotton fleece.",
    care: "Machine wash cold inside out.",
  },
  {
    id: "vl-k03",
    name: "Everyday Knit Co-Ord Set",
    slug: "veloura-kids-jogger-set",
    price: 4250,
    salePrice: 3590,
    rating: 4.9,
    reviewCount: 41,
    audience: "Kids",
    category: "Kids Sets",
    collection: "kids-edit",
    description:
      "A matched two-piece sage-olive crewneck sweatshirt and drawstring jogger set made for effortless school mornings and weekend comfort.",
    images: [kidsJoggerSetImg],
    colors: ["Sage", "Stone", "Charcoal"],
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-10Y", "11-12Y"],
    stock: 28,
    tags: ["kids", "junior", "set", "co-ord", "jogger", "tracksuit"],
    featured: true,
    newArrival: true,
    bestSeller: true,
    mood: "Everyday",
    fit: "Relaxed easy-move silhouette with soft elastic waistband.",
    material: "95% organic cotton French terry, 5% elastane.",
    care: "Machine wash cold with like colors.",
  },
  {
    id: "vl-k04",
    name: "Soft Striped Crew Tee",
    slug: "veloura-kids-striped-tee",
    price: 1650,
    rating: 4.8,
    reviewCount: 36,
    audience: "Kids",
    category: "T-Shirts",
    collection: "kids-edit",
    description:
      "A breathable ivory and charcoal fine-striped short-sleeve t-shirt knitted from combed organic cotton that stays soft wash after wash.",
    images: [kidsStripedTeeImg],
    colors: ["Ivory", "Charcoal"],
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-10Y", "11-12Y"],
    stock: 40,
    tags: ["kids", "junior", "tee", "t-shirt", "striped", "everyday"],
    featured: false,
    newArrival: false,
    bestSeller: true,
    mood: "Minimal",
    fit: "Classic everyday fit with tagless neck label.",
    material: "100% combed organic cotton jersey.",
    care: "Machine wash cold.",
  },
  {
    id: "vl-k05",
    name: "Mini Leather Court Sneakers",
    slug: "veloura-kids-court-sneakers",
    price: 4850,
    salePrice: 3990,
    rating: 4.9,
    reviewCount: 25,
    audience: "Kids",
    category: "Footwear",
    collection: "kids-edit",
    description:
      "Clean ivory low-top leather court sneakers featuring dual easy-fasten velcro straps, padded collars, and flexible rubber grip soles.",
    images: [kidsSneakersImg],
    colors: ["Ivory", "Stone"],
    sizes: ["EU 26", "EU 28", "EU 30", "EU 32", "EU 34"],
    stock: 21,
    tags: ["kids", "junior", "shoes", "footwear", "sneakers", "leather"],
    featured: true,
    newArrival: true,
    bestSeller: true,
    mood: "Street",
    fit: "True to EU kids sizing with cushioned footbed.",
    material: "Soft tumbled leather upper with non-slip rubber sole.",
    care: "Wipe clean with a damp cloth.",
  },
];

export const articles: Article[] = [
  {
    slug: "style-oversized-jacket",
    category: "Styling",
    title: "How to Style a Leather or Wool Zip Jacket",
    description: "A concise guide to clean shoulder lines, layering depth, and balanced trouser proportions.",
    image: campaignStreet,
  },
  {
    slug: "modern-wardrobe",
    category: "Wardrobe",
    title: "Building a 10-Piece Modern Menswear Rotation",
    description: "Why muted neutrals, sturdy weights, and interchangeable layers outperform crowded closets.",
    image: campaignEveryday,
  },
  {
    slug: "tone-on-tone",
    category: "Guide",
    title: "Finishing Details: Belts, Canvas & Low-Top Leather",
    description: "How quiet accessories anchor relaxed silhouettes from morning errands to dinner.",
    image: accessoriesFlatlayImg,
  },
  {
    slug: "everyday-dressing",
    category: "Editorial",
    title: "The Art of Everyday Dressing",
    description: "Quiet silhouettes, tactile fabrics, and the confidence of simplicity.",
    image: overshirtImg,
  },
  {
    slug: "inside-aw26",
    category: "Collection",
    title: "Inside Veloura Apparel AW26",
    description: "A closer look at the ivory, charcoal, stone, and sage palette behind the season.",
    image: catalogGridImg,
  },
];

export const storeConfig = {
  currency: "PKR",
  freeShippingThreshold: 15000,
  standardShipping: 250,
  expressShipping: 550,
  announcement: "New Season Live · Free Delivery Over Rs. 15,000 · Cash on Delivery Nationwide",
};

export const coupons: Record<string, number> = {
  WELCOME10: 10,
  VELOURA15: 15,
};

// Return the correct selling price, even if input is missing.
export function productPrice(product: Product | null | undefined): number {
  if (!product) return 0;
  const salePrice = Number(product.salePrice);
  const regularPrice = Number(product.price);
  if (Number.isFinite(salePrice) && salePrice > 0 && salePrice < regularPrice) return salePrice;
  if (Number.isFinite(regularPrice) && regularPrice >= 0) return regularPrice;
  return 0;
}

// Format prices using active currency (PKR default, supports USD, AED, GBP, EUR, SAR).
export function formatPrice(price: number): string {
  return formatMoney(price);
}

// Find a product by its slug.
export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}