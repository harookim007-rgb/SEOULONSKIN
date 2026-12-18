import { Link } from "react-router-dom";
import logoHeader from "@/assets/logo-header.png";
import logoHero from "@/assets/logo-hero.png";
import { STORE_NAME, STORE_TAGLINE } from "@/lib/shop";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg";
  /** Kept for existing callers; the logo picture already contains the tagline. */
  showTagline?: boolean;
  className?: string;
  asLink?: boolean;
}

// The logo picture has a transparent background, so it sits on any page colour.
// Each size is a largest height; the logo also shrinks to fit narrower spaces (max-w-full).
const SIZES = {
  sm: "max-h-[56px] xs:max-h-[64px]",
  md: "max-h-[104px] xl:max-h-[124px]",
  lg: "max-h-[150px] md:max-h-[200px]",
};

const BrandLogo = ({ size = "md", className = "", asLink = true }: BrandLogoProps) => {
  const content = (
    <img
      src={size === "lg" ? logoHero : logoHeader}
      alt={`${STORE_NAME} — ${STORE_TAGLINE}`}
      width={size === "lg" ? 1600 : 943}
      height={size === "lg" ? 475 : 280}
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
