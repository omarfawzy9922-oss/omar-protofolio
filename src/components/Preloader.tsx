import { useEffect, useRef } from "react";
import { gsap } from "../lib/gsap";
import { usePrefersReducedMotion } from "../hooks/useEnvironment";

interface PreloaderProps {
  onComplete: () => void;
}

const NAME = "OMAR".split("");

export default function Preloader({ onComplete }: PreloaderProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const ctx = gsap.context(() => {
      if (reduced) {
        // Reduced motion: quick fade, no theatrics
        gsap.to(rootRef.current, {
          autoAlpha: 0,
          duration: 0.3,
          delay: 0.2,
          onComplete: () => {
            document.body.style.overflow = "";
            onComplete();
          },
        });
        return;
      }

      const counter = { v: 0 };
      const tl = gsap.timeline({
        onComplete: () => {
          document.body.style.overflow = "";
          onComplete();
        },
      });

      // 1. Letters slam in with rotation/scale
      tl.fromTo(
        ".pre-letter",
        {
          yPercent: 130,
          rotateX: -80,
          scale: 1.35,
          opacity: 0,
        },
        {
          yPercent: 0,
          rotateX: 0,
          scale: 1,
          opacity: 1,
          duration: 0.9,
          stagger: 0.07,
          ease: "power4.out",
        }
      )
        // 2. Subtitle + counter fade
        .fromTo(
          ".pre-sub",
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" },
          "-=0.5"
        )
        // 3. Count 0 -> 100
        .to(
          counter,
          {
            v: 100,
            duration: 1.35,
            ease: "power2.inOut",
            onUpdate: () => {
              if (counterRef.current)
                counterRef.current.textContent = String(Math.round(counter.v)).padStart(3, "0");
            },
          },
          "-=0.35"
        )
        // 4. Progress line
        .fromTo(
          barRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 1.35, ease: "power2.inOut" },
          "<"
        )
        // 5. Letters exit upward
        .to(
          ".pre-letter",
          {
            yPercent: -130,
            rotateX: 60,
            opacity: 0,
            duration: 0.55,
            stagger: 0.05,
            ease: "power3.in",
          },
          "+=0.15"
        )
        .to(
          ".pre-sub, .pre-meta",
          { opacity: 0, duration: 0.3, ease: "power1.out" },
          "<"
        )
        // 6. Curtain lifts
        .to(rootRef.current, {
          clipPath: "inset(0 0 100% 0)",
          duration: 0.85,
          ease: "expo.inOut",
        });
    }, rootRef);

    return () => {
      ctx.revert();
      document.body.style.overflow = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink"
      style={{ clipPath: "inset(0 0 0% 0)" }}
      aria-hidden="true"
    >
      {/* Letters */}
      <div className="flex overflow-hidden px-4" style={{ perspective: "600px" }}>
        {NAME.map((letter, i) => (
          <span
            key={i}
            className="pre-letter font-display text-[22vw] leading-none font-bold tracking-tight text-paper md:text-[11rem]"
          >
            {letter}
          </span>
        ))}
      </div>

      {/* Subtitle */}
      <p className="pre-sub mt-4 font-mono text-[10px] tracking-[0.5em] text-fog uppercase md:text-xs">
        Mohamed Fawzy — Full-Stack Developer
      </p>

      {/* Counter + progress */}
      <div className="pre-meta absolute bottom-10 left-0 w-full flex items-end justify-between px-6 md:px-12">
        <span className="font-mono text-[10px] tracking-[0.35em] text-smoke uppercase">
          Loading Experience
        </span>
        <div className="flex flex-col items-end gap-3">
          <span ref={counterRef} className="font-display text-5xl font-medium text-paper tabular-nums md:text-6xl">
            000
          </span>
          <div className="h-px w-40 bg-line md:w-64">
            <div ref={barRef} className="h-full w-full origin-left bg-accent" style={{ transform: "scaleX(0)" }} />
          </div>
        </div>
      </div>
    </div>
  );
}
