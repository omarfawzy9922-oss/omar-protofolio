import { useEffect, useRef } from "react";
import { gsap } from "../../lib/gsap";
import { useIsMobile, usePrefersReducedMotion } from "../../hooks/useEnvironment";

/**
 * CODE × DESIGN × EXPERIENCE — pinned horizontal scroll with
 * each word moving at a different speed and rotation.
 */
export default function BigType() {
  const rootRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();
  const reduced = usePrefersReducedMotion();
  const pinned = !isMobile && !reduced;

  useEffect(() => {
    if (!pinned || !trackRef.current) return;
    const ctx = gsap.context(() => {
      const track = trackRef.current!;
      const getX = () => -(track.scrollWidth - window.innerWidth);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top top",
          end: "+=250%",
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      tl.to(track, { x: getX, ease: "none" }, 0)
        .to(".bt-1", { rotate: -4, yPercent: -6, ease: "none" }, 0)
        .to(".bt-2", { rotate: 3, yPercent: 8, ease: "none" }, 0)
        .to(".bt-3", { rotate: -2, yPercent: -10, scale: 1.04, ease: "none" }, 0);
    }, rootRef);
    return () => ctx.revert();
  }, [pinned]);

  const words = (
    <>
      <span className="bt-1 inline-block font-display text-[24vw] leading-none font-bold tracking-tight text-paper">
        CODE
      </span>
      <span className="mx-[6vw] inline-block font-display text-[14vw] leading-none font-bold text-accent">
        ×
      </span>
      <span className="bt-2 inline-block font-display text-[24vw] leading-none font-bold tracking-tight text-outline">
        DESIGN
      </span>
      <span className="mx-[6vw] inline-block font-display text-[14vw] leading-none font-bold text-accent">
        ×
      </span>
      <span className="bt-3 inline-block font-display text-[24vw] leading-none font-bold tracking-tight text-outline-accent">
        EXPERIENCE
      </span>
      <span className="mx-[6vw] inline-block font-display text-[24vw] leading-none font-bold text-smoke">
        —
      </span>
    </>
  );

  return (
    <section
      ref={rootRef}
      className={`relative overflow-hidden border-t border-line bg-coal ${
        pinned ? "flex h-screen items-center" : "py-24"
      }`}
      aria-label="Code, design and experience"
    >
      <div
        ref={trackRef}
        className={`flex items-center whitespace-nowrap will-change-transform ${
          pinned ? "" : "flex-wrap justify-center gap-y-6 overflow-x-auto"
        }`}
      >
        {words}
      </div>
      {/* Edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-coal to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-coal to-transparent" />
    </section>
  );
}
