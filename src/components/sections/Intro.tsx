import { useEffect, useRef } from "react";
import { gsap } from "../../lib/gsap";
import { usePrefersReducedMotion } from "../../hooks/useEnvironment";

const STATEMENT: { text: string; accent?: boolean; outline?: boolean }[] = [
  { text: "I" },
  { text: "DON\u2019T" },
  { text: "JUST" },
  { text: "WRITE" },
  { text: "CODE.", outline: true },
  { text: "I" },
  { text: "CREATE" },
  { text: "EXPERIENCES.", accent: true },
];

/**
 * Cinematic word-by-word statement reveal, scrubbed to scroll.
 * Each word enters with its own offset — some drift, some rotate.
 */
export default function Intro() {
  const rootRef = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const ctx = gsap.context(() => {
      const words = gsap.utils.toArray<HTMLElement>(".intro-word");
      if (reduced) {
        gsap.set(words, { opacity: 1 });
        return;
      }
      gsap.set(words, { opacity: 0.13, y: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top 72%",
          end: "bottom 45%",
          scrub: 0.5,
        },
      });

      words.forEach((w, i) => {
        tl.to(
          w,
          {
            opacity: 1,
            y: i % 3 === 0 ? -14 : i % 3 === 1 ? -26 : -8,
            rotate: i % 4 === 0 ? 1.5 : 0,
            duration: 1,
            ease: "power2.out",
          },
          i * 0.45
        );
      });
    }, rootRef);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      ref={rootRef}
      className="relative border-t border-line px-6 py-32 md:px-12 md:py-48 lg:px-20"
      aria-label="Philosophy"
    >
      <p className="mb-12 flex items-center gap-4 font-mono text-[10px] tracking-[0.4em] text-smoke md:text-xs">
        <span className="inline-block h-px w-10 bg-line" />
        THE PHILOSOPHY
      </p>
      <h2
        className="max-w-[16ch] font-display text-[clamp(2.6rem,8vw,8.5rem)] leading-[1.02] font-bold tracking-[-0.02em] text-paper"
        data-cursor="text"
      >
        {STATEMENT.map((w, i) => (
          <span
            key={i}
            className={`intro-word mr-[0.24em] inline-block will-change-transform ${
              w.accent ? "text-accent" : w.outline ? "text-outline" : ""
            }`}
          >
            {w.text}
          </span>
        ))}
      </h2>
    </section>
  );
}
