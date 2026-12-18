import logoHero from "@/assets/logo-hero.png";
import FallingPetals from "@/components/FallingPetals";
import { STORE_NAME, STORE_TAGLINE } from "@/lib/shop";

/**
 * The first thing on the home page: the logo, large, with cherry blossom petals
 * drifting behind it. The logo has a transparent background, so the petals pass
 * behind its letters and the page colour shows through.
 */
const BrandStage = () => (
  <section
    className="relative overflow-hidden"
    style={{
      background:
        "radial-gradient(ellipse 70% 60% at 50% 45%, hsl(var(--primary-soft) / 0.75), transparent 70%), hsl(var(--background))",
    }}
  >
    {/* petals behind the logo */}
    <div className="absolute inset-0 z-0">
      <FallingPetals count={22} />
    </div>

    <div className="relative z-10 container px-3 sm:px-6 pt-8 pb-10 md:pt-14 md:pb-16 flex flex-col items-center">
      <img
        src={logoHero}
        alt={`${STORE_NAME} — ${STORE_TAGLINE}`}
        width={1410}
        height={420}
        className="block w-[min(96vw,1240px)] h-auto select-none animate-brand-in"
        draggable={false}
      />
      {/* thin gold rule with a centre dot */}
      <div className="mt-6 md:mt-8 flex items-center gap-3 animate-brand-in [animation-delay:350ms]" aria-hidden="true">
        <span className="h-px w-16 md:w-28 bg-gradient-to-r from-transparent to-[hsl(38_45%_62%)]" />
        <span className="h-1.5 w-1.5 rotate-45 bg-[hsl(38_45%_62%)]" />
        <span className="h-px w-16 md:w-28 bg-gradient-to-l from-transparent to-[hsl(38_45%_62%)]" />
      </div>
    </div>
  </section>
);

export default BrandStage;
