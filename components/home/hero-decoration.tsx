import Image from "next/image";

/**
 * Purely decorative flourish echoing the reference design's soft wave and dove.
 */
export function HeroDecoration() {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-4 z-[5] hidden sm:block" aria-hidden>
      <svg
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
        className="w-full h-[140px] sm:h-[170px] lg:h-[200px] opacity-90"
      >
        <path
          d="M0,90 C220,150 380,20 620,70 C860,120 980,40 1230,60 C1330,68 1400,90 1440,100 L1440,220 L0,220 Z"
          fill="var(--background)"
          fillOpacity="0.55"
        />
      </svg>
      <div className="hero-dove">
        <div className="hero-dove__bob">
          <div className="hero-dove__flap relative h-16 w-24 sm:h-20 sm:w-32">
            <Image src="/images/decorative/dove.png" alt="" fill sizes="128px" className="object-contain" />
          </div>
        </div>
      </div>
    </div>
  );
}
