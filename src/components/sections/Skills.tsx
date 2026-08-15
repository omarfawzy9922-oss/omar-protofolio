import { useEffect, useRef, useState } from "react";
import { gsap } from "../../lib/gsap";
import { SKILLS } from "../../data/skills";
import { ArrowUpRight } from "lucide-react";

/**
 * Interactive skills — large typography rows (no progress bars).
 * Hover: name shifts & accents, blurb slides in, cursor reacts.
 */
export default function Skills() {
  const rootRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".skills-row",
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.06,
          ease: "power3.out",
          scrollTrigger: { trigger: ".skills-list", start: "top 80%" },
        }
      );
      gsap.fromTo(
        ".skills-heading",
        { yPercent: 110 },
        {
          yPercent: 0,
          duration: 1.1,
          ease: "power4.out",
          scrollTrigger: { trigger: rootRef.current, start: "top 72%" },
        }
      );
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      id="skills"
      className="relative border-t border-line px-6 py-32 md:px-12 md:py-44 lg:px-20"
      aria-label="Skills"
    >
      <p className="mb-10 flex items-center gap-4 font-mono text-[10px] tracking-[0.4em] text-smoke md:text-xs">
        <span className="inline-block h-px w-10 bg-line" />
        CAPABILITIES / STACK
      </p>

      <h2 className="overflow-hidden font-display text-[clamp(2.6rem,7vw,7.5rem)] leading-none font-bold tracking-tight text-paper">
        <span className="skills-heading block">THE ARSENAL</span>
      </h2>

      <div className="skills-list mt-16 md:mt-24">
        {SKILLS.map((skill, i) => (
          <div
            key={skill.name}
            className={`skills-row group relative flex items-center justify-between border-b border-line py-5 transition-all duration-500 md:py-6 ${
              active !== null && active !== i ? "opacity-25" : "opacity-100"
            }`}
            onMouseEnter={() => setActive(i)}
            onMouseLeave={() => setActive(null)}
            data-cursor="text"
          >
            {/* Hover flash */}
            <span
              className={`absolute inset-0 origin-bottom scale-y-0 bg-carbon transition-transform duration-500 ease-out ${
                active === i ? "scale-y-100" : ""
              }`}
            />

            <div className="relative z-10 flex items-baseline gap-5 md:gap-8">
              <span className="font-mono text-[10px] text-smoke md:text-xs">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3
                className={`font-display text-[clamp(1.7rem,4.5vw,4.2rem)] leading-none font-bold tracking-tight transition-all duration-500 ${
                  active === i ? "translate-x-4 text-accent md:translate-x-8" : "text-paper"
                }`}
              >
                {skill.name.toUpperCase()}
              </h3>
            </div>

            <div className="relative z-10 flex items-center gap-6">
              {/* Blurb — revealed on hover */}
              <p
                className={`hidden max-w-[240px] text-right font-mono text-[10px] leading-relaxed tracking-wider text-fog transition-all duration-500 lg:block ${
                  active === i ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
                }`}
              >
                {skill.blurb}
              </p>
              <span className="flex items-center gap-2 font-mono text-[9px] tracking-[0.3em] text-smoke uppercase md:text-[10px]">
                {skill.category}
                <ArrowUpRight
                  className={`h-3.5 w-3.5 transition-all duration-500 ${
                    active === i ? "rotate-45 text-accent" : "text-smoke"
                  }`}
                />
              </span>
            </div>
          </div>
        ))}
      </div>

      <p className="mt-10 font-mono text-[10px] tracking-[0.3em] text-smoke">
        + REST API DESIGN / AUTH FLOWS / DEPLOYMENT / PERFORMANCE
      </p>
    </section>
  );
}
