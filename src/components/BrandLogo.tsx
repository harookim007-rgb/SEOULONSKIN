import { Link } from "react-router-dom";
import logoEmblem from "@/assets/logo-emblem.png";
import { STORE_NAME, STORE_TAGLINE } from "@/lib/shop";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg";
  showTagline?: boolean;
  className?: string;
  asLink?: boolean;
}

const BrandLogo = ({ size = "md", showTagline = true, className = "", asLink = true }: BrandLogoProps) => {
  const sizes = {
    sm: { text: "text-[15px] xs:text-[17px] sm:text-[20px]", mark: 30, tag: "text-[8px] xs:text-[9px] tracking-[0.14em]", gap: "gap-1.5 xs:gap-2", mt: "mt-1" },
    md: { text: "text-[24px] md:text-[30px]", mark: 46, tag: "text-[11px] md:text-[12px] tracking-[0.22em]", gap: "gap-2 md:gap-3", mt: "mt-1.5" },
    lg: { text: "text-[34px] md:text-[46px]", mark: 68, tag: "text-[13px] md:text-[15px] tracking-[0.26em]", gap: "gap-3 md:gap-4", mt: "mt-2" },
  }[size];

  const content = (
    <div className={`inline-flex items-center ${sizes.gap} ${className}`}>
      <LogoMark size={sizes.mark} />
      <div className="flex flex-col items-center leading-none">
        <span className={`${sizes.text} font-elegant font-semibold uppercase tracking-[0.03em] text-foreground leading-[1] whitespace-nowrap`}>
          {STORE_NAME}
        </span>
        {showTagline && (
          <span className={`${sizes.tag} ${sizes.mt} font-sans font-semibold uppercase text-foreground/70 leading-none text-center w-full whitespace-nowrap`}>
            {STORE_TAGLINE}
          </span>
        )}
      </div>
    </div>
  );

  if (!asLink) return content;
  return (
    <Link to="/" aria-label={`${STORE_NAME} — ${STORE_TAGLINE}`} className="inline-block">
      {content}
    </Link>
  );
};

// The Seoul skyline emblem from the logo; `size` is its height.
// mix-blend-multiply hides the picture's off-white background on light pages.
export const LogoMark = ({ size = 40 }: { size?: number }) => (
  <img
    src={logoEmblem}
    alt=""
    aria-hidden="true"
    height={size}
    style={{ height: size, width: "auto" }}
    className="shrink-0 object-contain select-none mix-blend-multiply"
    draggable={false}
  />
);

// Backwards compatibility aliases
export const FloralMark = LogoMark;
export const SakuraMark = LogoMark;

export default BrandLogo;
