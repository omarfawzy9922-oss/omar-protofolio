import { useEffect, useRef } from "react";
import { gsap } from "../../lib/gsap";
import { ArrowUpRight } from "lucide-react";

const SERVICES = [
  { n: "01", title: "WEBSITES", desc: "Marketing sites, portfolios and landing pages that load fast, look sharp and rank well." },
  { n: "02", title: "E-COMMERCE", desc: "Storefronts built to convert — catalogs, cart, checkout and payment flows." },
  { n: "03", title: "FULL-STACK APPS", desc: "Complete products from database schema to deployed interface." },
  { n: "04", title: "INTERACTIVE EXPERIENCES", desc: "Animation, motion design and creative development that make brands memorable." },
  { n: "05", title: "RESPONSIVE INTERFACES", desc: "Pixel-perfect on every device — phones, tablets and ultrawide monitors." },
  { n: "06", title: "API INTEGRATIONS", desc: "Payments, shipping, auth and third-party services wired in cleanly." },
];

/**
 * WHAT I CAN BUILD — large numbered rows that expand on hover.
 */
export default function Services() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".services-heading",
        { yPercent: 110 },
        {
          yPercent: 0,
          duration: 1.1,
          ease: "power4.out",
          scrollTrigger: { trigger: rootRef.current, start: "top 72%" },
        }
      );
      gsap.fromTo(
        ".service-row",
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: { trigger: ".services-list", start: "top 82%" },
        }
      );
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      className="relative border-t border-line px-6 py-32 md:px-12 md:py-44 lg:px-20"
      aria-label="Services"
    >
      <p className="mb-10 flex items-center gap-4 font-mono text-[10px] tracking-[0.4em] text-smoke md:text-xs">
        <span className="inline-block h-px w-10 bg-line" />
        SERVICES / WHAT I CAN BUILD
      </p>

      <h2 className="overflow-hidden font-display text-[clamp(2.6rem,7vw,7.5rem)] leading-none font-bold tracking-tight text-paper">
        <span className="services-heading block">WHAT I CAN BUILD</span>
      </h2>

      <div className="services-list mt-16 md:mt-24">
        {SERVICES.map((s) => (
          <div
            key={s.n}
            className="service-row group relative border-b border-line transition-colors duration-500 hover:bg-carbon"
            data-cursor="text"
          >
            <div className="flex items-center gap-6 px-2 py-6 transition-all duration-500 group-hover:px-6 md:gap-12 md:py-8 md:group-hover:px-10">
              <span className="font-mono text-xs text-accent md:text-sm">{s.n}</span>
              <h3 className="flex-1 font-display text-[clamp(1.5rem,4vw,3.8rem)] leading-none font-bold tracking-tight text-paper transition-transform duration-500 group-hover:translate-x-4">
                {s.title}
              </h3>
              <ArrowUpRight className="h-6 w-6 shrink-0 text-smoke transition-all duration-500 group-hover:rotate-45 group-hover:text-accent" />
            </div>
            {/* Expandable description */}
            <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 ease-out group-hover:grid-rows-[1fr]">
              <div className="overflow-hidden">
                <p className="px-2 pb-6 pl-12 text-base font-light text-fog md:pl-24 md:pb-8 md:text-lg">
                  {s.desc}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
