import { Link } from "react-router-dom";
import logoArt from "@/assets/logo-art.png";
import logoTaegeuk from "@/assets/logo-taegeuk.png";
import { STORE_NAME, STORE_TAGLINE } from "@/lib/shop";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg" | "header";
  /** Show "K-BEAUTY COSMETIC SHOP" under the name. */
  showTagline?: boolean;
  className?: string;
  asLink?: boolean;
}

// The logo is built from the skyline picture of the owner's logo plus real text:
// the name and tagline use the menu's typeface (font-sans, semibold, uppercase) in black,
// and the taegeuk circle from the logo stands in for the O of SEOUL.
// The name's font size sets the logo's width; the skyline stretches to that width.
const SIZES = {
  sm: { name: "text-[19px] min-[400px]:text-[21px]", tag: "text-[7px] min-[400px]:text-[7.5px] mt-[3px]" },
  // Phone header: shrinks with the screen below 400px so the whole name fits between the menu
  // button and the icons (the same as sm from 400px up).
  header: { name: "text-[clamp(13px,calc((100vw-196px)/8.25),19px)] min-[400px]:text-[21px]", tag: "text-[clamp(4.8px,calc((100vw-196px)/22.4),7px)] min-[400px]:text-[7.5px] mt-[3px]" },
  md: { name: "text-[28px] xl:text-[33px]", tag: "text-[9.5px] xl:text-[11px] mt-1" },
  lg: { name: "text-[38px] md:text-[50px]", tag: "text-[12px] md:text-[15px] mt-1.5" },
};

const BrandLogo = ({ size = "md", showTagline = true, className = "", asLink = true }: BrandLogoProps) => {
  const s = SIZES[size];
  const content = (
    <span
      role="img"
      aria-label={`${STORE_NAME} — ${STORE_TAGLINE}`}
      className={`inline-flex flex-col items-center select-none text-neutral-900 ${className}`}
    >
      {/* w-0 + min-w-full: the picture takes the text's width without widening the logo */}
      <img src={logoArt} alt="" width={1000} height={195} className="block w-0 min-w-full h-auto" draggable={false} />
      <span className={`${s.name} -mt-[0.06em] font-sans font-semibold uppercase tracking-[0.04em] leading-none whitespace-nowrap`} aria-hidden="true">
        SE
        <img
          src={logoTaegeuk}
          alt=""
          className="inline-block h-[0.74em] w-[0.74em] align-[-0.02em] mx-[0.01em]"
          draggable={false}
        />
        UL ON SKIN
      </span>
      {showTagline && (
        <span className={`${s.tag} font-sans font-medium uppercase tracking-[0.32em] leading-none whitespace-nowrap text-neutral-800`} aria-hidden="true">
          {STORE_TAGLINE}
        </span>
      )}
    </span>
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
