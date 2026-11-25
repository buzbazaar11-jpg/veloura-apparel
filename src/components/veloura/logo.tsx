import { useEffect, useState } from "react";
import { useSettings } from "@/lib/api";
import { assetUrl } from "@/lib/live-catalog";

interface LogoProps {
  className?: string;
  imageSrc?: string | null;
  text?: string;
  forceText?: boolean;
  light?: boolean;
}

export function LotusEmblem({ className = "size-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 34" fill="none" className={className} aria-hidden="true">
      <path
        d="M24 3C21 9 19.5 15 24 23C28.5 15 27 9 24 3Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M24 23C17.5 19.5 13 13 13 7C17.5 9.5 21 15 24 23Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M24 23C30.5 19.5 35 13 35 7C30.5 9.5 27 15 24 23Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M24 24.5C15.5 23.5 8.5 18.5 5 12.5C11 13.5 17 17.5 24 24.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M24 24.5C32.5 23.5 39.5 18.5 43 12.5C37 13.5 31 17.5 24 24.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M14 29.5H34" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ className = "", imageSrc, text, forceText = false, light = false }: LogoProps) {
  const { data: settingsData } = useSettings();
  const [imageError, setImageError] = useState(false);
  const rawLogo = imageSrc ?? settingsData?.settings?.logo_url ?? null;
  useEffect(() => setImageError(false), [rawLogo]);

  const activeImage =
    !forceText && !imageError
      ? imageSrc ?? (settingsData?.settings?.logo_url ? assetUrl(settingsData?.settings?.logo_url) : null)
      : null;
  const brandName = text ?? settingsData?.settings?.brand_name ?? "SCENT OBSESSION";
  const brandTagline = settingsData?.settings?.brand_tagline ?? "FRAGRANCES";
  const customHeight = settingsData?.settings?.logo_height;

  if (activeImage) {
    return (
      <img
        src={activeImage}
        alt={brandName}
        onError={() => setImageError(true)}
        style={customHeight ? { height: `${customHeight}px`, maxHeight: "none", width: "auto", maxWidth: "none" } : undefined}
        className={`brand-logo-img w-auto object-contain select-none transition-all duration-200 ${!customHeight ? "h-11 sm:h-13 md:h-14 max-h-[54px] max-w-[220px]" : ""} ${className}`}
      />
    );
  }

  return (
    <div className={`flex flex-col items-center justify-center leading-none ${light ? "text-[#F5EFE6]" : "text-[#1C2A1E]"} ${className}`}>
      <LotusEmblem className={`mb-1 h-5 w-7 ${light ? "text-[#D4B475]" : "text-[#9E7E43]"}`} />
      <span className="brand-wordmark font-display text-lg sm:text-xl md:text-2xl font-semibold tracking-[0.2em] uppercase select-none">
        {brandName}
      </span>
      {brandTagline && (
        <span className={`brand-tagline mt-0.5 text-[9px] sm:text-[10px] font-medium tracking-[0.32em] uppercase select-none ${light ? "text-[#D4B475]" : "text-[#6E6559]"}`}>
          {brandTagline}
        </span>
      )}
    </div>
  );
}
