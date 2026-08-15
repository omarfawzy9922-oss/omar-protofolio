import { useEffect, useRef } from "react";
import { gsap } from "../../lib/gsap";

const STEPS = [
  { n: "01", title: "DISCOVER", tag: "Understand the idea", desc: "Goals, audience and scope defined before a single line of code." },
  { n: "02", title: "DESIGN", tag: "Create the experience", desc: "Wireframes to high-fidelity — structure, typography and motion." },
  { n: "03", title: "DEVELOP", tag: "Build the product", desc: "Clean, scalable code across front-end and back-end." },
  { n: "04", title: "TEST", tag: "Optimize performance", desc: "Speed, accessibility and cross-device quality assurance." },
  { n: "05", title: "LAUNCH", tag: "Deploy the final product", desc: "Shipping, monitoring and iteration after release." },
];

/**
 * MY PROCESS — sticky editorial layout, line draws with scroll,
 * each stage rotates/fades in as it enters the viewport.
 */
export default function Process() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Vertical progress line
      gsap.fromTo(
        ".process-line",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".process-steps",
            start: "top 70%",
            end: "bottom 60%",
            scrub: true,
          },
        }
      );

      gsap.utils.toArray<HTMLElement>(".process-step").forEach((step, i) => {
        gsap.fromTo(
          step,
          { opacity: 0, y: 80, rotate: i % 2 === 0 ? -1.5 : 1.5 },
          {
            opacity: 1,
            y: 0,
            rotate: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: { trigger: step, start: "top 85%" },
          }
        );
      });

      gsap.fromTo(
        ".process-heading",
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
      className="relative border-t border-line px-6 py-32 md:px-12 md:py-44 lg:px-20"
      aria-label="Process"
    >
      <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
        {/* Sticky heading */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <p className="mb-10 flex items-center gap-4 font-mono text-[10px] tracking-[0.4em] text-smoke md:text-xs">
              <span className="inline-block h-px w-10 bg-line" />
              HOW I WORK
            </p>
            <h2 className="overflow-hidden font-display text-[clamp(2.6rem,6vw,6.5rem)] leading-none font-bold tracking-tight text-paper">
              <span className="process-heading block">MY PROCESS</span>
            </h2>
            <p className="mt-8 max-w-sm text-base font-light leading-relaxed text-fog">
              A proven rhythm from first conversation to final deploy —
              transparent at every step.
            </p>
          </div>
        </div>

        {/* Steps */}
        <div className="process-steps relative lg:col-span-7">
          {/* Progress line */}
          <div className="absolute top-0 left-[7px] hidden h-full w-px bg-line md:block">
            <div className="process-line h-full w-full origin-top bg-accent" style={{ transform: "scaleY(0)" }} />
          </div>

          <div className="flex flex-col gap-14 md:gap-20 md:pl-16">
            {STEPS.map((s) => (
              <div key={s.n} className="process-step relative will-change-transform">
                <span className="absolute top-2 -left-16 hidden h-[15px] w-[15px] items-center justify-center md:flex">
                  <span className="h-[7px] w-[7px] rotate-45 bg-accent" />
                </span>
                <span className="font-display text-6xl leading-none font-bold text-outline-faint md:text-8xl">
                  {s.n}
                </span>
                <h3 className="mt-4 font-display text-3xl font-bold tracking-tight text-paper md:text-5xl">
                  {s.title}
                </h3>
                <p className="mt-2 font-mono text-[10px] tracking-[0.3em] text-accent uppercase md:text-xs">
                  {s.tag}
                </p>
                <p className="mt-4 max-w-md text-base font-light text-fog">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
