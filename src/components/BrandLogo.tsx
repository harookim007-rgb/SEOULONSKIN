import { Link } from "react-router-dom";
import logoFull from "@/assets/logo-full.png";
import { STORE_NAME, STORE_TAGLINE } from "@/lib/shop";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg";
  /** Kept for existing callers; the logo picture already contains the tagline. */
  showTagline?: boolean;
  className?: string;
  asLink?: boolean;
}

// The final logo file (skyline + SEOUL ON SKIN + tagline) with a transparent background.
const LOGO_RATIO = 516 / 400;
const HEIGHTS = { sm: 68, md: 116, lg: 180 };

const BrandLogo = ({ size = "md", className = "", asLink = true }: BrandLogoProps) => {
  const height = HEIGHTS[size];
  const content = (
    <img
      src={logoFull}
      alt={`${STORE_NAME} — ${STORE_TAGLINE}`}
      width={Math.round(height * LOGO_RATIO)}
      height={height}
      style={{ height, width: "auto" }}
      className={`block shrink-0 object-contain select-none ${className}`}
      draggable={false}
    />
  );

  if (!asLink) return content;
  return (
    <Link to="/" aria-label={`${STORE_NAME} — ${STORE_TAGLINE}`} className="inline-block">
      {content}
    </Link>
  );
};

export default BrandLogo;
