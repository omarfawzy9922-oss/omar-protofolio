import { useEffect, useRef } from "react";
import { gsap } from "../../lib/gsap";
import { PROJECTS, type Project } from "../../data/projects";
import { useIsMobile, usePrefersReducedMotion } from "../../hooks/useEnvironment";
import ProjectCover from "../ProjectCover";
import { ArrowUpRight } from "lucide-react";

interface WorkProps {
  onOpen: (slug: string) => void;
}

export default function Work({ onOpen }: WorkProps) {
  const rootRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();
  const reduced = usePrefersReducedMotion();
  const pinned = !isMobile && !reduced;

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading reveal
      gsap.fromTo(
        ".work-heading",
        { yPercent: 110 },
        {
          yPercent: 0,
          duration: 1.1,
          ease: "power4.out",
          scrollTrigger: { trigger: rootRef.current, start: "top 72%" },
        }
      );

      if (!pinned) {
        // Mobile / reduced — elegant stacked reveals
        gsap.utils.toArray<HTMLElement>(".work-panel").forEach((panel) => {
          gsap.fromTo(
            panel,
            { opacity: 0, y: 70 },
            {
              opacity: 1,
              y: 0,
              duration: 1,
              ease: "power3.out",
              scrollTrigger: { trigger: panel, start: "top 88%" },
            }
          );
        });
        return;
      }

      // Desktop cinematic pinned presentation
      const panels = gsap.utils.toArray<HTMLElement>(".work-panel");
      const n = panels.length;
      const scrollLen = `${n * 55}%`;

      gsap.set(panels, { autoAlpha: 0, yPercent: 14, scale: 0.965 });
      gsap.set(panels[0], { autoAlpha: 1, yPercent: 0, scale: 1 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: frameRef.current,
          start: "top top",
          end: `+=${scrollLen}`,
          pin: true,
          scrub: 0.7,
          anticipatePin: 1,
          onUpdate: (self) => {
            const idx = Math.min(n - 1, Math.round(self.progress * (n - 1)));
            if (counterRef.current)
              counterRef.current.textContent = String(idx + 1).padStart(2, "0");
          },
        },
      });

      panels.forEach((panel, i) => {
        if (i === 0) return;
        tl.to(panels[i - 1], {
          autoAlpha: 0,
          yPercent: -12,
          scale: 0.965,
          duration: 1,
          ease: "power2.inOut",
        }, i - 1).fromTo(
          panel,
          { autoAlpha: 0, yPercent: 14, scale: 0.965 },
          { autoAlpha: 1, yPercent: 0, scale: 1, duration: 1, ease: "power2.inOut" },
          i - 1
        );
      });

      // Progress bar synced to the same scroll length
      gsap.fromTo(
        barRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: frameRef.current,
            start: "top top",
            end: `+=${scrollLen}`,
            scrub: true,
          },
        }
      );
    }, rootRef);

    return () => ctx.revert();
  }, [pinned]);

  // Mouse-follow micro-parallax for covers (desktop)
  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!pinned) return;
    const cover = e.currentTarget.querySelector(".panel-cover");
    if (!cover) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    gsap.to(cover, { x: relX * 26, y: relY * 20, duration: 0.7, ease: "power3.out", overwrite: "auto" });
  };
  const handleLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    const cover = e.currentTarget.querySelector(".panel-cover");
    if (cover) gsap.to(cover, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1,0.4)" });
  };

  const renderPanel = (p: Project) => (
    <div
      key={p.slug}
      className={`work-panel group absolute inset-0 flex items-center px-6 will-change-transform md:px-12 lg:px-20 ${
        pinned ? "opacity-0" : ""
      }`}
      onClick={() => onOpen(p.slug)}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      data-cursor="view"
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && onOpen(p.slug)}
      aria-label={`Open case study: ${p.title}`}
    >
      {p.layout === 0 && (
        /* FULL-BLEED */
        <div className="relative h-full max-h-[74vh] w-full self-center">
          <div className="panel-cover h-full w-full will-change-transform">
            <div className="h-full w-full border border-line transition-transform duration-700 ease-out group-hover:scale-[1.03]">
              <ProjectCover project={p} large />
            </div>
          </div>
          <div className="absolute bottom-0 left-0 flex w-full items-end justify-between p-6 md:p-10">
            <div>
              <p className="mb-3 font-mono text-[10px] tracking-[0.35em] text-accent">
                {p.index} — {p.category.toUpperCase()}
              </p>
              <h3 className="font-display text-[clamp(2rem,5vw,5rem)] leading-none font-bold tracking-tight text-paper transition-transform duration-500 group-hover:translate-x-3">
                {p.title.toUpperCase()}
              </h3>
            </div>
            <span className="hidden items-center gap-2 font-mono text-[10px] tracking-[0.3em] text-paper/70 md:flex">
              VIEW PROJECT <ArrowUpRight className="h-4 w-4 text-accent" />
            </span>
          </div>
        </div>
      )}

      {p.layout === 1 && (
        /* SPLIT — meta left, cover right */
        <div className="grid w-full grid-cols-12 items-center gap-8">
          <div className="col-span-4 hidden md:block">
            <p className="font-display text-[7rem] leading-none font-bold text-outline-faint lg:text-[9rem]">
              {p.index}
            </p>
            <p className="mt-6 font-mono text-[10px] tracking-[0.35em] text-accent">
              {p.category.toUpperCase()}
            </p>
            <h3 className="mt-3 font-display text-4xl font-bold tracking-tight text-paper transition-transform duration-500 group-hover:translate-x-3 lg:text-5xl">
              {p.title.toUpperCase()}
            </h3>
            <p className="mt-6 max-w-xs font-mono text-[10px] leading-relaxed tracking-wider text-fog">
              {p.domain}
            </p>
            <span className="mt-8 inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.3em] text-paper/70">
              VIEW PROJECT <ArrowUpRight className="h-4 w-4 text-accent" />
            </span>
          </div>
          <div className="col-span-12 h-[52vh] md:col-span-8 md:h-[62vh]">
            <div className="panel-cover h-full w-full will-change-transform">
              <div className="h-full w-full border border-line transition-transform duration-700 ease-out group-hover:scale-[1.03]">
                <ProjectCover project={p} large />
              </div>
            </div>
            {/* Mobile meta */}
            <div className="mt-5 md:hidden">
              <p className="font-mono text-[9px] tracking-[0.3em] text-accent">
                {p.index} — {p.category.toUpperCase()}
              </p>
              <h3 className="mt-2 font-display text-3xl font-bold tracking-tight text-paper">
                {p.title.toUpperCase()}
              </h3>
            </div>
          </div>
        </div>
      )}

      {p.layout === 2 && (
        /* EDITORIAL OFFSET — number left, portrait cover right */
        <div className="flex w-full items-center justify-between gap-6">
          <div className="max-w-[38%]">
            <p className="font-mono text-[10px] tracking-[0.35em] text-accent">
              {p.category.toUpperCase()}
            </p>
            <h3 className="mt-4 font-display text-[clamp(1.8rem,3.6vw,3.8rem)] leading-[0.95] font-bold tracking-tight text-paper transition-transform duration-500 group-hover:translate-x-3">
              {p.title.toUpperCase()}
            </h3>
            <p className="mt-6 hidden font-mono text-[10px] tracking-wider text-fog lg:block">
              {p.domain}
            </p>
            <span className="mt-8 hidden items-center gap-2 font-mono text-[10px] tracking-[0.3em] text-paper/70 lg:inline-flex">
              VIEW PROJECT <ArrowUpRight className="h-4 w-4 text-accent" />
            </span>
          </div>
          <div className="relative h-[58vh] w-[52%] md:w-[46%]">
            <span className="absolute -top-10 -left-6 z-10 font-display text-6xl font-bold text-outline-faint md:-left-14 md:text-8xl">
              {p.index}
            </span>
            <div className="panel-cover h-full w-full will-change-transform">
              <div className="h-full w-full border border-line transition-transform duration-700 ease-out group-hover:scale-[1.03]">
                <ProjectCover project={p} large />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <section ref={rootRef} id="work" className="relative border-t border-line" aria-label="Selected work">
      {/* Section header */}
      <div className="px-6 pt-32 md:px-12 md:pt-44 lg:px-20">
        <p className="mb-10 flex items-center gap-4 font-mono text-[10px] tracking-[0.4em] text-smoke md:text-xs">
          <span className="inline-block h-px w-10 bg-line" />
          PORTFOLIO / 2024 — 2026
        </p>
        <div className="flex items-end justify-between">
          <h2 className="overflow-hidden font-display text-[clamp(2.8rem,8vw,8.5rem)] leading-none font-bold tracking-tight text-paper">
            <span className="work-heading block">SELECTED WORK</span>
          </h2>
          <span className="hidden font-display text-2xl font-medium text-smoke md:block">
            ({PROJECTS.length})
          </span>
        </div>
      </div>

      {/* Pinned frame (desktop) / stacked list (mobile) */}
      <div
        ref={frameRef}
        className={`relative ${
          pinned ? "h-screen" : "flex flex-col gap-16 px-6 py-16 md:px-12 lg:px-20"
        }`}
      >
        {pinned && (
          /* HUD: counter + progress */
          <div className="absolute top-6 left-0 z-30 flex w-full items-center justify-between px-6 md:px-12 lg:px-20">
            <span className="font-mono text-[10px] tracking-[0.35em] text-smoke">
              SCROLL — CINEMATIC VIEW
            </span>
            <div className="flex items-center gap-4">
              <span className="font-display text-xl font-bold text-paper tabular-nums">
                <span ref={counterRef}>01</span>
                <span className="text-smoke"> / {PROJECTS.length}</span>
              </span>
              <div className="h-px w-24 overflow-hidden bg-line md:w-40">
                <div ref={barRef} className="h-full w-full origin-left bg-accent" />
              </div>
            </div>
          </div>
        )}

        {PROJECTS.map((p) =>
          pinned ? (
            renderPanel(p)
          ) : (
            <div key={p.slug} className="work-panel will-change-transform" onClick={() => onOpen(p.slug)} data-cursor="view">
              <div className="border border-line">
                <ProjectCover project={p} large />
              </div>
              <div className="mt-5 flex items-start justify-between">
                <div>
                  <p className="font-mono text-[9px] tracking-[0.3em] text-accent">
                    {p.index} — {p.category.toUpperCase()}
                  </p>
                  <h3 className="mt-2 font-display text-3xl font-bold tracking-tight text-paper">
                    {p.title.toUpperCase()}
                  </h3>
                </div>
                <ArrowUpRight className="mt-2 h-5 w-5 text-accent" />
              </div>
            </div>
          )
        )}
      </div>
    </section>
  );
}
