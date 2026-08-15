import { useEffect, useRef } from "react";
import { gsap } from "../../lib/gsap";
import { ArrowUpRight } from "lucide-react";

const STATS = [
  { value: "11+", label: "Shipped projects" },
  { value: "E-COM", label: "Commerce specialty" },
  { value: "100%", label: "Client-focused" },
];

/**
 * WHO IS OMAR? — editorial split layout with masked image reveal,
 * parallax image drift and line-by-line text reveal.
 */
export default function About() {
  const rootRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section label + heading reveal
      gsap.fromTo(
        ".about-heading",
        { yPercent: 110 },
        {
          yPercent: 0,
          duration: 1.1,
          ease: "power4.out",
          scrollTrigger: { trigger: rootRef.current, start: "top 70%" },
        }
      );

      // Paragraph lines fade up
      gsap.fromTo(
        ".about-line",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: { trigger: ".about-copy", start: "top 78%" },
        }
      );

      // Image mask reveal (clip-path) + parallax drift
      gsap.fromTo(
        imgRef.current,
        { clipPath: "inset(12% 12% 12% 12% round 2px)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 2px)",
          duration: 1.4,
          ease: "power4.inOut",
          scrollTrigger: { trigger: imgRef.current, start: "top 80%" },
        }
      );
      gsap.fromTo(
        imgRef.current,
        { yPercent: -8 },
        {
          yPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: imgRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );

      // Stats counter rows
      gsap.fromTo(
        ".about-stat",
        { opacity: 0, y: 34 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: { trigger: ".about-stats", start: "top 85%" },
        }
      );

      // Availability badge
      gsap.fromTo(
        ".about-badge",
        { opacity: 0, scale: 0.9 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.8,
          ease: "back.out(1.6)",
          scrollTrigger: { trigger: ".about-badge", start: "top 90%" },
        }
      );
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      id="about"
      className="relative border-t border-line px-6 py-32 md:px-12 md:py-44 lg:px-20"
      aria-label="About Omar"
    >
      <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-8">
        {/* Copy column */}
        <div className="lg:col-span-7 lg:pr-16">
          <p className="mb-10 flex items-center gap-4 font-mono text-[10px] tracking-[0.4em] text-smoke md:text-xs">
            <span className="inline-block h-px w-10 bg-line" />
            WHO IS OMAR?
          </p>

          <h2 className="overflow-hidden font-display text-[clamp(2.4rem,5.5vw,5.5rem)] leading-[1.02] font-bold tracking-tight text-paper">
            <span className="about-heading block">
              A developer who treats
              <br />
              the web as <span className="text-accent">a craft.</span>
            </span>
          </h2>

          <div className="about-copy mt-12 max-w-xl space-y-6 text-lg leading-relaxed font-light text-fog">
            <p className="about-line">
              I&rsquo;m Omar Mohamed Fawzy, a Full-Stack Developer passionate about
              creating modern websites, interactive interfaces and digital
              experiences.
            </p>
            <p className="about-line">
              From e-commerce platforms to booking systems and agency sites — I
              design and build products that are fast, expressive and built to
              convert. Front-end obsessed, back-end capable.
            </p>
          </div>

          {/* Stats */}
          <div className="about-stats mt-14 grid grid-cols-3 gap-6 border-t border-line pt-8">
            {STATS.map((s) => (
              <div key={s.label} className="about-stat">
                <p className="font-display text-2xl font-bold text-paper md:text-4xl">
                  {s.value}
                </p>
                <p className="mt-2 font-mono text-[9px] tracking-[0.25em] text-smoke uppercase md:text-[10px]">
                  {s.label}
                </p>
              </div>
            ))}
          </div>

          <a
            href="https://weblinx.tech"
            target="_blank"
            rel="noopener noreferrer"
            className="about-badge group mt-14 inline-flex items-center gap-3 border border-line px-6 py-3.5 font-mono text-[10px] tracking-[0.25em] text-paper transition-colors duration-300 hover:border-accent hover:text-accent"
            data-cursor="link"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
            AVAILABLE FOR FREELANCE / COLLABORATION
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-45" />
          </a>
        </div>

        {/* Image column — offset for asymmetry */}
        <div className="lg:col-span-5 lg:pt-24">
          <div
            ref={imgRef}
            className="relative aspect-[4/5] overflow-hidden border border-line"
            data-cursor="open"
          >
            <img
              src="/images/about.jpg"
              alt="Omar Mohamed Fawzy's development workspace at night"
              className="h-full w-full scale-110 object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 w-full p-5">
              <p className="font-mono text-[9px] tracking-[0.3em] text-paper/70">
                THE WORKSPACE — WHERE IDEAS BECOME PRODUCTS
              </p>
            </div>
          </div>
          <p className="mt-4 text-right font-mono text-[9px] tracking-[0.3em] text-smoke">
            FULL-STACK / CAIRO — WORKING WORLDWIDE
          </p>
        </div>
      </div>
    </section>
  );
}
