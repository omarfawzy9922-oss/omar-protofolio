import { MARQUEE_TECH } from "../../data/skills";

/**
 * Infinite technology marquee — two rows, opposite directions,
 * pauses on hover. Pure CSS animation for performance.
 */
export default function Marquee() {
  const row = (key: string, reverse = false) => (
    <div key={key} className="marquee-track flex overflow-hidden border-b border-line">
      <div
        className={`marquee-inner flex shrink-0 items-center gap-0 whitespace-nowrap py-6 will-change-transform md:py-8 ${
          reverse ? "animate-marquee-rev" : "animate-marquee"
        }`}
      >
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center" aria-hidden={dup === 1}>
            {MARQUEE_TECH.map((t) => (
              <span key={`${dup}-${t}`} className="flex items-center">
                <span className="px-6 font-display text-4xl font-bold tracking-tight text-outline transition-all duration-300 hover:text-paper md:px-10 md:text-7xl">
                  {t}
                </span>
                <span className="h-2 w-2 rotate-45 bg-accent" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <section className="border-t border-line" aria-label="Technologies">
      {row("a")}
      {row("b", true)}
    </section>
  );
}
