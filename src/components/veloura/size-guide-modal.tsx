import { useEffect, useMemo, useState } from "react";
import { Check, Ruler, Sparkles, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { normalizeAudience, type ShopDepartment } from "@/lib/product-audience";

export type SizeGuideCategory =
  | "mens-tops"
  | "mens-outerwear"
  | "mens-trousers"
  | "mens-footwear"
  | "womens-outerwear"
  | "womens-dresses"
  | "womens-knitwear"
  | "womens-footwear"
  | "kids-apparel"
  | "kids-footwear";

type Unit = "in" | "cm";
type FitPref = "slim" | "regular" | "relaxed";

interface MeasurementChart {
  id: SizeGuideCategory;
  department: ShopDepartment;
  label: string;
  subtitle: string;
  columns: { key: string; label: string; convertible?: boolean }[];
  rows: Record<string, string | number>[];
  tips: string[];
  fitNote: string;
}

const CHARTS: MeasurementChart[] = [
  {
    id: "mens-tops",
    department: "Mens",
    label: "Tops & Shirts",
    subtitle: "T-shirts, Oxford shirts, overshirts, hoodies & polos",
    columns: [
      { key: "size", label: "Size" },
      { key: "eu", label: "EU / IT" },
      { key: "chest", label: "Chest", convertible: true },
      { key: "shoulder", label: "Shoulder", convertible: true },
      { key: "sleeve", label: "Sleeve", convertible: true },
      { key: "length", label: "Length", convertible: true },
    ],
    rows: [
      { size: "XS", eu: "44", chest: 36, shoulder: 17.5, sleeve: 23.5, length: 26.5 },
      { size: "S", eu: "46", chest: 38, shoulder: 18.25, sleeve: 24.25, length: 27.5 },
      { size: "M", eu: "48", chest: 40, shoulder: 19.0, sleeve: 25.0, length: 28.5 },
      { size: "L", eu: "50", chest: 42, shoulder: 19.75, sleeve: 25.75, length: 29.25 },
      { size: "XL", eu: "52", chest: 45, shoulder: 20.5, sleeve: 26.5, length: 30.0 },
      { size: "XXL", eu: "54", chest: 48, shoulder: 21.5, sleeve: 27.0, length: 30.75 },
    ],
    tips: [
      "Measure around the fullest part of your chest with the tape horizontal under your arms.",
      "For oversized tees & hoodies, choose your true size for the intended relaxed drape.",
    ],
    fitNote: "True to size. Pre-shrunk organic cotton minimizes post-wash shrinkage to under 1%.",
  },
  {
    id: "mens-outerwear",
    department: "Mens",
    label: "Jackets & Outerwear",
    subtitle: "Leather jackets, wool zip layers & structured coats",
    columns: [
      { key: "size", label: "Size" },
      { key: "eu", label: "EU / IT" },
      { key: "chest", label: "Chest", convertible: true },
      { key: "waist", label: "Waist", convertible: true },
      { key: "shoulder", label: "Shoulder", convertible: true },
      { key: "sleeve", label: "Sleeve", convertible: true },
      { key: "length", label: "Length", convertible: true },
    ],
    rows: [
      { size: "XS", eu: "44", chest: 37, waist: 33, shoulder: 17.75, sleeve: 24.0, length: 25.0 },
      { size: "S", eu: "46", chest: 39, waist: 35, shoulder: 18.5, sleeve: 24.75, length: 25.75 },
      { size: "M", eu: "48", chest: 41, waist: 37, shoulder: 19.25, sleeve: 25.5, length: 26.5 },
      { size: "L", eu: "50", chest: 43, waist: 39, shoulder: 20.0, sleeve: 26.25, length: 27.25 },
      { size: "XL", eu: "52", chest: 46, waist: 42, shoulder: 20.75, sleeve: 26.75, length: 28.0 },
      { size: "XXL", eu: "54", chest: 49, waist: 45, shoulder: 21.5, sleeve: 27.25, length: 28.75 },
    ],
    tips: [
      "Add 1.5–2 inches over your chest measurement if you plan to layer over heavy hoodies or knits.",
      "Full-grain leather relaxes slightly across shoulders and elbows after 3–5 wears.",
    ],
    fitNote: "Structured shoulder line with tailored waist taper.",
  },
  {
    id: "mens-trousers",
    department: "Mens",
    label: "Trousers & Denim",
    subtitle: "Pleated trousers, utility cargos & wide-leg raw denim",
    columns: [
      { key: "size", label: "Size" },
      { key: "waistNum", label: "Tag (US)" },
      { key: "waist", label: "Waist", convertible: true },
      { key: "hip", label: "Hip", convertible: true },
      { key: "thigh", label: "Thigh", convertible: true },
      { key: "inseam", label: "Inseam", convertible: true },
      { key: "outseam", label: "Outseam", convertible: true },
    ],
    rows: [
      { size: "XS", waistNum: "28", waist: 28.5, hip: 36.5, thigh: 22.0, inseam: 29.5, outseam: 39.5 },
      { size: "S", waistNum: "30", waist: 30.5, hip: 38.5, thigh: 23.0, inseam: 30.0, outseam: 40.5 },
      { size: "M", waistNum: "32", waist: 32.5, hip: 40.5, thigh: 24.0, inseam: 30.5, outseam: 41.25 },
      { size: "L", waistNum: "34", waist: 34.5, hip: 42.5, thigh: 25.0, inseam: 31.0, outseam: 42.0 },
      { size: "XL", waistNum: "36", waist: 36.5, hip: 44.5, thigh: 26.25, inseam: 31.5, outseam: 42.75 },
      { size: "XXL", waistNum: "38", waist: 38.5, hip: 46.5, thigh: 27.5, inseam: 32.0, outseam: 43.5 },
    ],
    tips: [
      "Measure around your natural waistline where your waistband comfortably sits.",
      "Compare the inseam against a favorite pair laid flat from crotch seam to hem.",
    ],
    fitNote: "Relaxed mid-rise with clean straight-to-wide leg drape.",
  },
  {
    id: "mens-footwear",
    department: "Mens",
    label: "Footwear",
    subtitle: "Minimal leather runners & low-top court sneakers",
    columns: [
      { key: "size", label: "EU" },
      { key: "uk", label: "UK" },
      { key: "us", label: "US" },
      { key: "footLength", label: "Foot Length", convertible: true },
    ],
    rows: [
      { size: "39", uk: "5.5", us: "6.5", footLength: 9.6 },
      { size: "40", uk: "6.5", us: "7.5", footLength: 9.85 },
      { size: "41", uk: "7", us: "8", footLength: 10.1 },
      { size: "42", uk: "8", us: "9", footLength: 10.35 },
      { size: "43", uk: "9", us: "10", footLength: 10.6 },
      { size: "44", uk: "9.5", us: "10.5", footLength: 10.9 },
    ],
    tips: [
      "Stand on paper with your heel against a wall, mark the longest toe, and measure wall to mark.",
      "If you are between two sizes, size up for thicker everyday socks.",
    ],
    fitNote: "Standard D width. Full-grain leather molds softly to your foot.",
  },
  {
    id: "womens-outerwear",
    department: "Womens",
    label: "Outerwear & Coats",
    subtitle: "Tailored wool trench coats & structured layers",
    columns: [
      { key: "size", label: "Size" },
      { key: "uk", label: "UK / EU" },
      { key: "bust", label: "Bust", convertible: true },
      { key: "waist", label: "Waist", convertible: true },
      { key: "hip", label: "Hip", convertible: true },
      { key: "shoulder", label: "Shoulder", convertible: true },
      { key: "length", label: "Length", convertible: true },
    ],
    rows: [
      { size: "XS", uk: "6 / 34", bust: 33.5, waist: 27.0, hip: 36.5, shoulder: 15.25, length: 42.5 },
      { size: "S", uk: "8 / 36", bust: 35.5, waist: 29.0, hip: 38.5, shoulder: 15.75, length: 43.25 },
      { size: "M", uk: "10 / 38", bust: 37.5, waist: 31.0, hip: 40.5, shoulder: 16.25, length: 44.0 },
      { size: "L", uk: "12 / 40", bust: 40.0, waist: 33.5, hip: 43.0, shoulder: 16.75, length: 44.75 },
      { size: "XL", uk: "14 / 42", bust: 42.5, waist: 36.0, hip: 45.5, shoulder: 17.5, length: 45.5 },
    ],
    tips: [
      "Measured over light knitwear — includes ease for layering a blazer or sweater underneath.",
      "Tie-belt coats can be cinched up to 2 inches smaller at the waist.",
    ],
    fitNote: "True to size with fluid knee-length tailored silhouette.",
  },
  {
    id: "womens-dresses",
    department: "Womens",
    label: "Dresses",
    subtitle: "Pleated linen-cotton midi dresses & everyday silhouettes",
    columns: [
      { key: "size", label: "Size" },
      { key: "uk", label: "UK / EU" },
      { key: "bust", label: "Bust", convertible: true },
      { key: "waist", label: "Waist", convertible: true },
      { key: "hip", label: "Hip", convertible: true },
      { key: "length", label: "Length", convertible: true },
    ],
    rows: [
      { size: "XS", uk: "6 / 34", bust: 32.5, waist: 25.5, hip: 35.5, length: 46.5 },
      { size: "S", uk: "8 / 36", bust: 34.5, waist: 27.5, hip: 37.5, length: 47.25 },
      { size: "M", uk: "10 / 38", bust: 36.5, waist: 29.5, hip: 39.5, length: 48.0 },
      { size: "L", uk: "12 / 40", bust: 39.0, waist: 32.0, hip: 42.0, length: 48.75 },
      { size: "XL", uk: "14 / 42", bust: 41.5, waist: 34.5, hip: 44.5, length: 49.5 },
    ],
    tips: [
      "Take bust and natural waist measurements closely, without pulling the tape tight.",
      "Pleated skirts offer generous hip ease — prioritize your bust and waist fit.",
    ],
    fitNote: "Fitted bodice with softly draped pleated skirt.",
  },
  {
    id: "womens-knitwear",
    department: "Womens",
    label: "Knitwear & Tops",
    subtitle: "Fine ribbed merino sweaters & layering tops",
    columns: [
      { key: "size", label: "Size" },
      { key: "uk", label: "UK / EU" },
      { key: "bust", label: "Bust", convertible: true },
      { key: "shoulder", label: "Shoulder", convertible: true },
      { key: "sleeve", label: "Sleeve", convertible: true },
      { key: "length", label: "Length", convertible: true },
    ],
    rows: [
      { size: "XS", uk: "6 / 34", bust: 32.0, shoulder: 14.25, sleeve: 23.0, length: 22.0 },
      { size: "S", uk: "8 / 36", bust: 34.0, shoulder: 14.75, sleeve: 23.5, length: 22.75 },
      { size: "M", uk: "10 / 38", bust: 36.0, shoulder: 15.25, sleeve: 24.0, length: 23.5 },
      { size: "L", uk: "12 / 40", bust: 38.5, shoulder: 15.75, sleeve: 24.5, length: 24.25 },
      { size: "XL", uk: "14 / 42", bust: 41.0, shoulder: 16.5, sleeve: 25.0, length: 25.0 },
    ],
    tips: [
      "Fine-ribbed merino naturally stretches 1.5–2 inches comfortably across the bust.",
      "Size up one size if you prefer a relaxed, un-tucked weekend fit.",
    ],
    fitNote: "Soft slim rib designed to tuck effortlessly into trousers.",
  },
  {
    id: "womens-footwear",
    department: "Womens",
    label: "Footwear",
    subtitle: "Full-grain leather penny loafers & flats",
    columns: [
      { key: "size", label: "EU" },
      { key: "uk", label: "UK" },
      { key: "us", label: "US" },
      { key: "footLength", label: "Foot Length", convertible: true },
    ],
    rows: [
      { size: "36", uk: "3", us: "5.5", footLength: 9.0 },
      { size: "37", uk: "4", us: "6.5", footLength: 9.25 },
      { size: "38", uk: "5", us: "7.5", footLength: 9.5 },
      { size: "39", uk: "6", us: "8.5", footLength: 9.8 },
      { size: "40", uk: "6.5", us: "9", footLength: 10.05 },
      { size: "41", uk: "7.5", us: "10", footLength: 10.3 },
    ],
    tips: [
      "Measure both feet at the end of the day when feet are slightly fuller, using the larger foot.",
      "Soft leather loafers break in naturally without heel blistering.",
    ],
    fitNote: "True to EU sizing with cushioned leather footbed.",
  },
  {
    id: "kids-apparel",
    department: "Kids",
    label: "Kids Clothing",
    subtitle: "Puffer jackets, fleece hoodies, co-ord sets & cotton tees",
    columns: [
      { key: "size", label: "Age / Size" },
      { key: "height", label: "Height", convertible: true },
      { key: "chest", label: "Chest", convertible: true },
      { key: "waist", label: "Waist", convertible: true },
      { key: "inseam", label: "Inseam", convertible: true },
    ],
    rows: [
      { size: "2-3Y", height: 37.5, chest: 21.0, waist: 20.0, inseam: 14.5 },
      { size: "4-5Y", height: 42.5, chest: 23.0, waist: 21.5, inseam: 17.5 },
      { size: "6-7Y", height: 47.5, chest: 25.0, waist: 22.5, inseam: 20.5 },
      { size: "8-10Y", height: 53.5, chest: 27.5, waist: 24.5, inseam: 24.0 },
      { size: "11-12Y", height: 59.0, chest: 30.5, waist: 26.5, inseam: 27.0 },
    ],
    tips: [
      "Choose by height rather than age alone — if between sizes, pick the taller size for growth room.",
      "Elastic-waist joggers adapt comfortably through active play and growth spurts.",
    ],
    fitNote: "Relaxed, easy-movement cut with gentle ribbed cuffs.",
  },
  {
    id: "kids-footwear",
    department: "Kids",
    label: "Kids Footwear",
    subtitle: "Velcro-strap leather court sneakers",
    columns: [
      { key: "size", label: "EU Size" },
      { key: "uk", label: "UK" },
      { key: "us", label: "US" },
      { key: "footLength", label: "Foot Length", convertible: true },
    ],
    rows: [
      { size: "EU 26", uk: "8.5K", us: "9.5K", footLength: 6.4 },
      { size: "EU 28", uk: "10K", us: "11K", footLength: 6.9 },
      { size: "EU 30", uk: "11.5K", us: "12.5K", footLength: 7.4 },
      { size: "EU 32", uk: "13K", us: "1Y", footLength: 7.9 },
      { size: "EU 34", uk: "2Y", us: "3Y", footLength: 8.45 },
    ],
    tips: [
      "Leave approximately 0.4 inches (1 cm) of toe room in front of the longest toe for growing feet.",
      "Dual velcro straps allow fine adjustment for narrow or wider insteps.",
    ],
    fitNote: "True to EU kids sizing with non-slip flexible rubber sole.",
  },
];

function formatMeasurement(value: string | number, unit: Unit, convertible?: boolean): string {
  if (typeof value === "string" || !convertible) return String(value);
  if (unit === "cm") return `${(value * 2.54).toFixed(1)} cm`;
  const rounded = Number.isInteger(value) ? value.toString() : value.toFixed(2).replace(/0$/, "");
  return `${rounded}"`;
}

function getDefaultChartId(audience?: string, category?: string): SizeGuideCategory {
  const dept = normalizeAudience(audience) ?? "Mens";
  const cat = (category ?? "").toLowerCase();

  if (dept === "Kids") {
    return cat.includes("foot") || cat.includes("sneak") || cat.includes("shoe")
      ? "kids-footwear"
      : "kids-apparel";
  }
  if (dept === "Womens") {
    if (cat.includes("foot") || cat.includes("loafer") || cat.includes("shoe") || cat.includes("sneak")) {
      return "womens-footwear";
    }
    if (cat.includes("dress")) return "womens-dresses";
    if (cat.includes("knit") || cat.includes("sweater") || cat.includes("shirt") || cat.includes("tee")) {
      return "womens-knitwear";
    }
    return "womens-outerwear";
  }
  if (cat.includes("foot") || cat.includes("sneak") || cat.includes("shoe")) return "mens-footwear";
  if (cat.includes("trouser") || cat.includes("pant") || cat.includes("denim") || cat.includes("cargo")) {
    return "mens-trousers";
  }
  if (cat.includes("jacket") || cat.includes("outerwear") || cat.includes("coat")) return "mens-outerwear";
  return "mens-tops";
}

function MeasurementDiagram({ chartId }: { chartId: SizeGuideCategory }) {
  const isFootwear = chartId.includes("footwear");
  const isTrousers = chartId === "mens-trousers";

  if (isFootwear) {
    return (
      <svg viewBox="0 0 260 120" className="h-auto w-full max-w-[260px]" role="img" aria-label="How to measure foot length">
        <path
          d="M32 82 C32 60, 56 50, 96 52 L166 56 C204 58, 228 67, 228 82 C228 92, 214 96, 198 96 L48 96 C37 96, 32 90, 32 82 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="text-foreground/70"
        />
        <line x1="32" y1="108" x2="228" y2="108" stroke="currentColor" strokeWidth="1.4" className="text-sage" />
        <line x1="32" y1="102" x2="32" y2="114" stroke="currentColor" strokeWidth="1.4" className="text-sage" />
        <line x1="228" y1="102" x2="228" y2="114" stroke="currentColor" strokeWidth="1.4" className="text-sage" />
        <text x="130" y="103" textAnchor="middle" className="fill-foreground text-[9px] font-semibold uppercase tracking-widest">
          Heel to Toe
        </text>
      </svg>
    );
  }

  if (isTrousers) {
    return (
      <svg viewBox="0 0 220 200" className="h-auto w-full max-w-[180px]" role="img" aria-label="How to measure trousers">
        <path
          d="M68 20 L152 20 L164 185 L124 185 L110 74 L96 185 L56 185 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="text-foreground/70"
        />
        <line x1="68" y1="26" x2="152" y2="26" stroke="currentColor" strokeWidth="1.6" strokeDasharray="3 3" className="text-sage" />
        <line x1="63" y1="58" x2="157" y2="58" stroke="currentColor" strokeWidth="1.4" strokeDasharray="3 3" className="text-sage" />
        <line x1="108" y1="78" x2="94" y2="184" stroke="currentColor" strokeWidth="1.4" className="text-sage" />
        <circle cx="110" cy="26" r="8" className="fill-sage" />
        <text x="110" y="29" textAnchor="middle" className="fill-white text-[9px] font-bold">1</text>
        <circle cx="110" cy="58" r="8" className="fill-sage" />
        <text x="110" y="61" textAnchor="middle" className="fill-white text-[9px] font-bold">2</text>
        <circle cx="101" cy="132" r="8" className="fill-sage" />
        <text x="101" y="135" textAnchor="middle" className="fill-white text-[9px] font-bold">3</text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 220 200" className="h-auto w-full max-w-[180px]" role="img" aria-label="How to measure tops and outerwear">
      <path
        d="M78 24 Q110 38 142 24 L178 46 L192 98 L166 106 L154 68 L154 182 L66 182 L66 68 L54 106 L28 98 L42 46 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="text-foreground/70"
      />
      <line x1="42" y1="44" x2="178" y2="44" stroke="currentColor" strokeWidth="1.4" strokeDasharray="3 3" className="text-sage" />
      <line x1="66" y1="76" x2="154" y2="76" stroke="currentColor" strokeWidth="1.6" strokeDasharray="3 3" className="text-sage" />
      <line x1="110" y1="30" x2="110" y2="180" stroke="currentColor" strokeWidth="1.4" className="text-sage" />
      <line x1="176" y1="48" x2="190" y2="96" stroke="currentColor" strokeWidth="1.4" className="text-sage" />
      <circle cx="110" cy="44" r="8" className="fill-sage" />
      <text x="110" y="47" textAnchor="middle" className="fill-white text-[9px] font-bold">1</text>
      <circle cx="110" cy="76" r="8" className="fill-sage" />
      <text x="110" y="79" textAnchor="middle" className="fill-white text-[9px] font-bold">2</text>
      <circle cx="110" cy="134" r="8" className="fill-sage" />
      <text x="110" y="137" textAnchor="middle" className="fill-white text-[9px] font-bold">3</text>
      <circle cx="183" cy="72" r="8" className="fill-sage" />
      <text x="183" y="75" textAnchor="middle" className="fill-white text-[9px] font-bold">4</text>
    </svg>
  );
}

export function InteractiveSizeGuideModal({
  onClose,
  audience,
  category,
  availableSizes,
  selectedSize,
  onSelectSize,
}: {
  onClose: () => void;
  audience?: string | undefined;
  category?: string | undefined;
  availableSizes?: string[] | undefined;
  selectedSize?: string | undefined;
  onSelectSize?: ((size: string) => void) | undefined;
}) {
  const initialChartId = getDefaultChartId(audience, category);
  const initialDept = CHARTS.find((c) => c.id === initialChartId)?.department ?? "Mens";

  const [dept, setDept] = useState<ShopDepartment>(initialDept);
  const [chartId, setChartId] = useState<SizeGuideCategory>(initialChartId);
  const [unit, setUnit] = useState<Unit>("in");
  const [activeTab, setActiveTab] = useState<"chart" | "finder" | "measure">("chart");
  const [highlightedSize, setHighlightedSize] = useState<string>(selectedSize ?? "");

  // Smart Fit Finder inputs (in inches)
  const [measureInput, setMeasureInput] = useState<number>(() => {
    if (initialChartId === "mens-footwear") return 10.2;
    if (initialChartId === "womens-footwear") return 9.5;
    if (initialChartId === "kids-footwear") return 7.3;
    if (initialChartId === "kids-apparel") return 47.0;
    if (initialChartId === "mens-trousers") return 32.5;
    if (initialDept === "Womens") return 36.0;
    return 40.0;
  });
  const [fitPref, setFitPref] = useState<FitPref>("regular");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const deptCharts = useMemo(() => CHARTS.filter((c) => c.department === dept), [dept]);
  const chart = useMemo(() => CHARTS.find((c) => c.id === chartId) ?? deptCharts[0]!, [chartId, deptCharts]);

  const handleDeptChange = (nextDept: ShopDepartment) => {
    setDept(nextDept);
    const firstChart = CHARTS.find((c) => c.department === nextDept);
    if (firstChart) {
      setChartId(firstChart.id);
      resetSliderForChart(firstChart.id);
    }
  };

  const resetSliderForChart = (id: SizeGuideCategory) => {
    if (id === "mens-footwear") setMeasureInput(10.2);
    else if (id === "womens-footwear") setMeasureInput(9.5);
    else if (id === "kids-footwear") setMeasureInput(7.3);
    else if (id === "kids-apparel") setMeasureInput(47.0);
    else if (id === "mens-trousers") setMeasureInput(32.5);
    else if (id.startsWith("womens-")) setMeasureInput(36.0);
    else setMeasureInput(40.0);
  };

  const sliderConfig = useMemo(() => {
    if (chart.id === "mens-footwear") return { label: "Foot Length", key: "footLength", min: 9.2, max: 11.2, step: 0.1 };
    if (chart.id === "womens-footwear") return { label: "Foot Length", key: "footLength", min: 8.6, max: 10.6, step: 0.1 };
    if (chart.id === "kids-footwear") return { label: "Foot Length", key: "footLength", min: 6.0, max: 8.8, step: 0.1 };
    if (chart.id === "kids-apparel") return { label: "Child Height", key: "height", min: 34, max: 62, step: 0.5 };
    if (chart.id === "mens-trousers") return { label: "Natural Waist", key: "waist", min: 27, max: 40, step: 0.5 };
    if (chart.department === "Womens") return { label: "Full Bust", key: "bust", min: 31, max: 44, step: 0.5 };
    return { label: "Full Chest", key: "chest", min: 34, max: 50, step: 0.5 };
  }, [chart]);

  const recommendedSize = useMemo(() => {
    const ease = chart.id.includes("footwear") ? 0 : fitPref === "slim" ? -0.75 : fitPref === "relaxed" ? 1.25 : 0;
    const target = measureInput + ease;
    let bestRow = chart.rows[0]!;
    let smallestDiff = Infinity;
    for (const row of chart.rows) {
      const val = Number(row[sliderConfig.key] ?? 0);
      const diff = Math.abs(val - target);
      if (diff < smallestDiff) {
        smallestDiff = diff;
        bestRow = row;
      }
    }
    return String(bestRow["size"]);
  }, [chart, measureInput, fitPref, sliderConfig.key]);

  const canApplySize = (size: string) => {
    if (!onSelectSize) return false;
    if (!availableSizes || availableSizes.length === 0) return true;
    return availableSizes.some((s) => s.toLowerCase() === size.toLowerCase());
  };

  const handleApply = (size: string) => {
    if (!onSelectSize) return;
    const exactMatch = availableSizes?.find((s) => s.toLowerCase() === size.toLowerCase()) ?? size;
    onSelectSize(exactMatch);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="size-guide-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex max-h-[90svh] w-full max-w-4xl flex-col overflow-hidden rounded-md border border-border bg-background shadow-2xl">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-border px-5 py-5 sm:px-7">
          <div>
            <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              <Ruler className="size-3.5 text-sage" /> International Size & Fit Guide
            </p>
            <h2 id="size-guide-modal-title" className="mt-1.5 font-display text-3xl leading-none sm:text-4xl">
              Find Your Exact Fit
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {/* Unit Toggle */}
            <div className="flex rounded-md border border-border bg-secondary p-0.5" role="group" aria-label="Measurement unit">
              <button
                type="button"
                onClick={() => setUnit("in")}
                className={`rounded-sm px-2.5 py-1 text-[11px] font-semibold uppercase transition-colors ${
                  unit === "in" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                IN
              </button>
              <button
                type="button"
                onClick={() => setUnit("cm")}
                className={`rounded-sm px-2.5 py-1 text-[11px] font-semibold uppercase transition-colors ${
                  unit === "cm" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                CM
              </button>
            </div>
            <Button variant="ghost" size="icon" onClick={onClose} aria-label="Close size guide">
              <X className="size-5" />
            </Button>
          </div>
        </div>

        {/* Controls Bar */}
        <div className="border-b border-border bg-secondary/50 px-5 py-3 sm:px-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* Department switcher */}
            <div className="flex gap-1 rounded-md border border-border bg-background p-1" role="tablist" aria-label="Department">
              {(["Mens", "Womens", "Kids"] as const).map((d) => {
                const label = d === "Mens" ? "Men" : d === "Womens" ? "Women" : "Kids";
                return (
                  <button
                    key={d}
                    type="button"
                    role="tab"
                    aria-selected={dept === d}
                    onClick={() => handleDeptChange(d)}
                    className={`rounded-sm px-3 py-1.5 text-xs font-medium transition-colors ${
                      dept === d ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            {/* Mode tabs */}
            <div className="flex gap-4 text-xs font-semibold uppercase tracking-[0.12em]">
              {(
                [
                  ["chart", "Size Chart"],
                  ["finder", "Fit Calculator"],
                  ["measure", "How to Measure"],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveTab(id)}
                  className={`border-b-2 pb-1 transition-colors ${
                    activeTab === id
                      ? "border-primary text-foreground"
                      : "border-transparent text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Category sub-tabs */}
          <div className="mt-3 flex flex-wrap gap-2">
            {deptCharts.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  setChartId(c.id);
                  resetSliderForChart(c.id);
                }}
                className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                  chart.id === c.id
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background text-muted-foreground hover:text-foreground"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-7">
          <p className="text-xs text-muted-foreground">{chart.subtitle}</p>

          {activeTab === "chart" ? (
            <div className="mt-4">
              <div className="overflow-x-auto rounded-md border border-border">
                <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-border bg-secondary/70 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                      {chart.columns.map((col) => (
                        <th key={col.key} className="px-4 py-3 whitespace-nowrap">
                          {col.label}
                          {col.convertible ? ` (${unit})` : ""}
                        </th>
                      ))}
                      {onSelectSize ? <th className="px-4 py-3 text-right">Select</th> : null}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border tabular-nums">
                    {chart.rows.map((row) => {
                      const sizeVal = String(row["size"]);
                      const isHighlighted = highlightedSize.toLowerCase() === sizeVal.toLowerCase();
                      const isRecommended = recommendedSize.toLowerCase() === sizeVal.toLowerCase();
                      const selectable = canApplySize(sizeVal);
                      return (
                        <tr
                          key={sizeVal}
                          onClick={() => setHighlightedSize(sizeVal)}
                          className={`cursor-pointer transition-colors ${
                            isHighlighted
                              ? "bg-sage/12"
                              : isRecommended
                                ? "bg-secondary/50"
                                : "hover:bg-secondary/40"
                          }`}
                        >
                          {chart.columns.map((col, idx) => (
                            <td
                              key={col.key}
                              className={`px-4 py-3 whitespace-nowrap ${
                                idx === 0 ? "font-semibold text-foreground" : "text-muted-foreground"
                              }`}
                            >
                              <span className="inline-flex items-center gap-2">
                                {formatMeasurement(row[col.key] ?? "—", unit, col.convertible)}
                                {idx === 0 && isHighlighted ? (
                                  <Check className="size-3.5 text-sage" />
                                ) : null}
                              </span>
                            </td>
                          ))}
                          {onSelectSize ? (
                            <td className="px-4 py-3 text-right">
                              {selectable ? (
                                <Button
                                  type="button"
                                  size="sm"
                                  variant={isHighlighted ? "editorial" : "outline"}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleApply(sizeVal);
                                  }}
                                >
                                  Pick {sizeVal}
                                </Button>
                              ) : (
                                <span className="text-[11px] text-muted-foreground">N/A</span>
                              )}
                            </td>
                          ) : null}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <p className="mt-4 text-xs text-muted-foreground">
                <strong className="font-semibold text-foreground">Fit Note:</strong> {chart.fitNote} All garment measurements are recorded in inches and automatically converted when toggled to centimeters.
              </p>
            </div>
          ) : null}

          {activeTab === "finder" ? (
            <div className="mt-4 grid gap-6 md:grid-cols-[1.2fr_0.8fr]">
              <div className="space-y-6 rounded-md border border-border bg-secondary/30 p-5">
                <div>
                  <div className="flex items-center justify-between">
                    <label htmlFor="fit-slider" className="text-xs font-semibold uppercase tracking-[0.14em] text-foreground">
                      Your {sliderConfig.label}
                    </label>
                    <span className="text-lg font-semibold tabular-nums text-foreground">
                      {unit === "cm"
                        ? `${(measureInput * 2.54).toFixed(1)} cm`
                        : `${measureInput.toFixed(1)}"`}
                    </span>
                  </div>
                  <input
                    id="fit-slider"
                    type="range"
                    min={sliderConfig.min}
                    max={sliderConfig.max}
                    step={sliderConfig.step}
                    value={measureInput}
                    onChange={(e) => setMeasureInput(Number(e.target.value))}
                    className="mt-4 w-full accent-primary cursor-pointer"
                  />
                  <div className="mt-1 flex justify-between text-[11px] tabular-nums text-muted-foreground">
                    <span>{formatMeasurement(sliderConfig.min, unit, true)}</span>
                    <span>{formatMeasurement(sliderConfig.max, unit, true)}</span>
                  </div>
                </div>

                {!chart.id.includes("footwear") ? (
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-foreground">
                      Preferred Fit
                    </p>
                    <div className="mt-3 grid grid-cols-3 gap-2">
                      {(
                        [
                          ["slim", "Close / Slim"],
                          ["regular", "True / Regular"],
                          ["relaxed", "Relaxed / Roomy"],
                        ] as const
                      ).map(([id, label]) => (
                        <button
                          key={id}
                          type="button"
                          onClick={() => setFitPref(id)}
                          className={`rounded-md border px-3 py-2.5 text-xs font-medium transition-colors ${
                            fitPref === id
                              ? "border-primary bg-primary text-primary-foreground"
                              : "border-border bg-background text-foreground hover:border-primary/40"
                          }`}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>

              <div className="flex flex-col justify-between rounded-md border border-border bg-background p-6 text-center">
                <div>
                  <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-sage">
                    <Sparkles className="size-3.5" /> Recommended Size
                  </p>
                  <p className="mt-3 font-display text-6xl leading-none text-foreground tabular-nums">
                    {recommendedSize}
                  </p>
                  <p className="mt-3 text-xs leading-5 text-muted-foreground">
                    Matched for a {formatMeasurement(measureInput, unit, true)} {sliderConfig.label.toLowerCase()}
                    {!chart.id.includes("footwear") ? ` with ${fitPref} ease.` : "."}
                  </p>
                </div>

                {canApplySize(recommendedSize) ? (
                  <Button variant="editorial" className="mt-6 w-full" onClick={() => handleApply(recommendedSize)}>
                    Select Size {recommendedSize}
                  </Button>
                ) : (
                  <Button
                    variant="outline"
                    className="mt-6 w-full"
                    onClick={() => {
                      setHighlightedSize(recommendedSize);
                      setActiveTab("chart");
                    }}
                  >
                    Highlight in Chart
                  </Button>
                )}
              </div>
            </div>
          ) : null}

          {activeTab === "measure" ? (
            <div className="mt-4 grid items-center gap-8 rounded-md border border-border bg-secondary/25 p-6 md:grid-cols-[240px_1fr]">
              <div className="flex justify-center">
                <MeasurementDiagram chartId={chart.id} />
              </div>
              <div className="space-y-4">
                <h3 className="font-display text-2xl">How to Take Accurate Measurements</h3>
                <ol className="space-y-2.5 text-sm leading-6 text-muted-foreground">
                  {chart.id.includes("footwear") ? (
                    <>
                      <li><strong className="text-foreground">1. Heel to wall:</strong> Place a sheet of paper flat on the floor with one edge against a wall and stand bare-footed or in thin socks.</li>
                      <li><strong className="text-foreground">2. Mark longest toe:</strong> Draw a crisp pencil line just ahead of your longest toe on both feet.</li>
                      <li><strong className="text-foreground">3. Measure straight:</strong> Measure from the wall edge to your mark in inches (or toggle to cm above).</li>
                    </>
                  ) : chart.id === "mens-trousers" ? (
                    <>
                      <li><strong className="text-foreground">1. Natural Waist:</strong> Wrap a soft tape loosely around where your belt naturally rests.</li>
                      <li><strong className="text-foreground">2. Hip:</strong> Measure around the fullest part of your seat with feet close together.</li>
                      <li><strong className="text-foreground">3. Inseam:</strong> Measure straight down the inner leg from the crotch seam to your preferred hem break.</li>
                    </>
                  ) : (
                    <>
                      <li><strong className="text-foreground">1. Shoulder:</strong> Measure across the upper back from one shoulder seam point to the other.</li>
                      <li><strong className="text-foreground">2. Chest / Bust:</strong> Keep the tape level across the fullest part of your chest while breathing normally.</li>
                      <li><strong className="text-foreground">3. Body Length:</strong> Measure straight down from the highest point of the shoulder beside the collar to the hem.</li>
                      <li><strong className="text-foreground">4. Sleeve:</strong> Measure from the outer shoulder seam down to the wrist cuff edge.</li>
                    </>
                  )}
                </ol>
                <div className="border-t border-border pt-3 text-xs text-muted-foreground space-y-1">
                  {chart.tips.map((tip) => (
                    <p key={tip}>• {tip}</p>
                  ))}
                </div>
              </div>
            </div>
          ) : null}
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border bg-secondary/40 px-5 py-3.5 text-xs text-muted-foreground sm:px-7">
          <span>Still unsure? Free 7-day size exchange on every order across Pakistan.</span>
          <Button variant="outline" size="sm" onClick={onClose}>
            Done
          </Button>
        </div>
      </div>
    </div>
  );
}
