import { useEffect, useRef } from "react";
import { gsap } from "../lib/gsap";
import HeroCanvas from "./HeroCanvas";
import MagneticButton from "./MagneticButton";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { scrollToSection } from "./Navbar";

interface HeroProps {
  start: boolean;
}

const HEADLINE: { text: string; accent?: boolean; outline?: boolean }[] = [
  { text: "I" },
  { text: "BUILD" },
  { text: "DIGITAL" },
  { text: "EXPERIENCES", accent: true },
  { text: "THAT" },
  { text: "STAND" },
  { text: "OUT.", outline: true },
];

export default function Hero({ start }: HeroProps) {
  const rootRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  // Entrance after preloader + scroll parallax
  useEffect(() => {
    const ctx = gsap.context(() => {
      if (start) {
        const tl = gsap.timeline({ delay: 0.15 });
        tl.fromTo(
          ".hero-label",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }
        )
          .fromTo(
            ".hero-word-inner",
            { yPercent: 115, rotate: 4 },
            {
              yPercent: 0,
              rotate: 0,
              duration: 1.15,
              stagger: 0.07,
              ease: "power4.out",
            },
            "-=0.5"
          )
          .fromTo(
            ".hero-sub",
            { opacity: 0, y: 26 },
            { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" },
            "-=0.7"
          )
          .fromTo(
            ".hero-cta",
            { opacity: 0, y: 26 },
            { opacity: 1, y: 0, duration: 0.9, stagger: 0.1, ease: "power3.out" },
            "-=0.65"
          )
          .fromTo(
            ".hero-meta",
            { opacity: 0 },
            { opacity: 1, duration: 1, ease: "power2.out" },
            "-=0.5"
          );
      }

      // Scroll parallax — content drifts up & fades
      gsap.to(contentRef.current, {
        yPercent: -18,
        opacity: 0.15,
        ease: "none",
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, [start]);

  return (
    <section
      ref={rootRef}
      className="relative flex h-[100svh] min-h-[640px] flex-col justify-center overflow-hidden"
      aria-label="Introduction"
    >
      {/* Interactive background */}
      <HeroCanvas />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/40 via-transparent to-ink" />

      <div ref={contentRef} className="relative z-10 px-6 md:px-12 lg:px-20">
        {/* Label */}
        <p className="hero-label mb-8 flex items-center gap-4 font-mono text-[10px] tracking-[0.4em] text-fog md:text-xs">
          <span className="inline-block h-px w-10 bg-accent" />
          FULL-STACK DEVELOPER / CREATIVE DEVELOPER
        </p>

        {/* Headline */}
        <h1
          className="max-w-[14ch] font-display text-[clamp(3.2rem,10.5vw,10rem)] leading-[0.94] font-bold tracking-[-0.03em] text-paper"
          data-cursor="text"
        >
          {HEADLINE.map((w, i) => (
            <span key={i} className="inline-block overflow-hidden pb-[0.06em] align-bottom">
              <span
                className={`hero-word-inner inline-block will-change-transform ${
                  w.accent ? "text-accent" : w.outline ? "text-outline" : ""
                }`}
              >
                {w.text}
              </span>
              {i < HEADLINE.length - 1 ? <span>&nbsp;</span> : null}
            </span>
          ))}
        </h1>

        {/* Supporting text */}
        <p className="hero-sub mt-10 max-w-md text-base leading-relaxed font-light text-fog md:text-lg">
          I&rsquo;m Omar Mohamed Fawzy — a Full-Stack Developer focused on building
          modern, high-performance websites and digital products.
        </p>

        {/* CTAs */}
        <div className="mt-12 flex flex-wrap items-center gap-5">
          <MagneticButton
            onClick={() => scrollToSection("work")}
            className="hero-cta border border-paper bg-paper px-8 py-4 font-mono text-[11px] tracking-[0.25em] text-ink transition-colors duration-400 group-hover:bg-accent group-hover:border-accent"
          >
            VIEW MY WORK
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
          </MagneticButton>
          <MagneticButton
            href="mailto:omarhelal648@gmail.com"
            className="hero-cta border border-line px-8 py-4 font-mono text-[11px] tracking-[0.25em] text-paper transition-colors duration-400 group-hover:border-accent group-hover:text-accent"
          >
            LET&rsquo;S TALK
          </MagneticButton>
        </div>
      </div>

      {/* Bottom meta bar */}
      <div className="hero-meta absolute bottom-0 left-0 z-10 flex w-full items-center justify-between border-t border-line px-6 py-5 font-mono text-[10px] tracking-[0.25em] text-smoke md:px-12 md:text-[11px]">
        <a
          href="mailto:omarhelal648@gmail.com"
          className="transition-colors duration-300 hover:text-accent"
          data-cursor="link"
        >
          OMARHELAL648@GMAIL.COM
        </a>
        <span className="hidden items-center gap-3 md:flex">
          SCROLL TO EXPLORE
          <ArrowDown className="h-3.5 w-3.5 animate-bounce text-accent" />
        </span>
        <a
          href="tel:01064669189"
          className="transition-colors duration-300 hover:text-accent"
          data-cursor="link"
        >
          01064669189
        </a>
      </div>
    </section>
  );
}
