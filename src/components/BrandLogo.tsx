import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import logoHeader from "@/assets/logo-header.jpg";
import { STORE_NAME, STORE_TAGLINE } from "@/lib/shop";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg";
  /** Kept for existing callers; the logo picture already contains the tagline. */
  showTagline?: boolean;
  className?: string;
  asLink?: boolean;
}

/** The paper colour of the logo picture. The header uses it so the logo has no visible edge. */
export const LOGO_PAPER = "#FDF8F5";

// Largest height for each size; the logo also shrinks to fit narrower spaces (max-w-full).
const SIZES = {
  sm: "max-h-[50px] xs:max-h-[56px]",
  md: "max-h-[92px] xl:max-h-[120px]",
  lg: "max-h-[150px] md:max-h-[190px]",
};

// Fades the picture's edges so it also blends into backgrounds other than the header.
const EDGE_FADE = {
  WebkitMaskImage:
    "linear-gradient(to right, transparent, #000 3%, #000 97%, transparent), linear-gradient(to bottom, transparent, #000 6%, #000 94%, transparent)",
  WebkitMaskComposite: "source-in",
  maskImage:
    "linear-gradient(to right, transparent, #000 3%, #000 97%, transparent), linear-gradient(to bottom, transparent, #000 6%, #000 94%, transparent)",
  maskComposite: "intersect",
} as CSSProperties;

const BrandLogo = ({ size = "md", className = "", asLink = true }: BrandLogoProps) => {
  const content = (
    <img
      src={logoHeader}
      alt={`${STORE_NAME} — ${STORE_TAGLINE}`}
      width={1089}
      height={320}
      style={EDGE_FADE}
      className={`block h-auto w-auto max-w-full shrink-0 select-none ${SIZES[size]} ${className}`}
      draggable={false}
    />
  );

  if (!asLink) return content;
  // Always lands on the top of the home page, also when already on it.
  return (
    <Link
      to="/"
      aria-label={`${STORE_NAME} — ${STORE_TAGLINE}`}
      className="inline-block max-w-full"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      {content}
    </Link>
  );
};

export default BrandLogo;
