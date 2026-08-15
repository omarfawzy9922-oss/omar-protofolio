import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "../lib/gsap";
import { PROJECTS } from "../data/projects";
import ProjectCover from "./ProjectCover";
import MagneticButton from "./MagneticButton";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

interface ProjectOverlayProps {
  slug: string;
  onClose: () => void;
  onNext: (slug: string) => void;
}

export default function ProjectOverlay({ slug, onClose, onNext }: ProjectOverlayProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const project = PROJECTS.find((p) => p.slug === slug);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      tl.fromTo(
        rootRef.current,
        { clipPath: "inset(100% 0 0 0)" },
        { clipPath: "inset(0% 0 0 0)", duration: 0.7, ease: "expo.inOut" }
      )
        .fromTo(
          ".ov-reveal",
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.8, stagger: 0.07, ease: "power4.out" },
          "-=0.25"
        )
        .fromTo(
          ".ov-cover",
          { clipPath: "inset(0 0 100% 0)", scale: 1.08 },
          { clipPath: "inset(0 0 0% 0)", scale: 1, duration: 1, ease: "power4.inOut" },
          "-=0.6"
        );
    }, rootRef);

    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      ctx.revert();
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);

  if (!project) return null;
  const next = PROJECTS[(PROJECTS.indexOf(project) + 1) % PROJECTS.length];

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[70] overflow-y-auto bg-ink"
      role="dialog"
      aria-modal="true"
      aria-label={`Case study: ${project.title}`}
    >
      <div className="mx-auto max-w-7xl px-6 pt-24 pb-20 md:px-12 md:pt-32">
        {/* Top bar */}
        <div className="ov-reveal mb-10 flex items-center justify-between">
          <button
            onClick={onClose}
            className="group flex items-center gap-3 font-mono text-[10px] tracking-[0.3em] text-fog transition-colors hover:text-paper"
            data-cursor="link"
          >
            <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
            BACK TO WORK
          </button>
          <span className="font-mono text-[10px] tracking-[0.3em] text-smoke">
            PROJECT {project.index} / {PROJECTS.length}
          </span>
        </div>

        {/* Header */}
        <p className="ov-reveal font-mono text-[10px] tracking-[0.4em] text-accent md:text-xs">
          {project.category.toUpperCase()} — {project.year}
        </p>
        <h2
          className="ov-reveal mt-5 font-display text-[clamp(2.8rem,9vw,9rem)] leading-[0.95] font-bold tracking-tight text-paper"
          data-cursor="text"
        >
          {project.title.toUpperCase()}
        </h2>

        {/* Meta grid */}
        <div className="ov-reveal mt-12 grid grid-cols-2 gap-px border border-line bg-line md:grid-cols-4">
          {[
            ["CLIENT", project.title],
            ["YEAR", project.year],
            ["TYPE", project.category],
            ["STACK", project.tech.join(", ")],
          ].map(([k, v]) => (
            <div key={k} className="bg-coal p-5">
              <p className="font-mono text-[9px] tracking-[0.3em] text-smoke">{k}</p>
              <p className="mt-2 text-sm leading-snug font-light text-paper">{v}</p>
            </div>
          ))}
        </div>

        {/* Large cover */}
        <div className="ov-cover mt-12 aspect-[16/9] border border-line">
          <ProjectCover project={project} large />
        </div>

        {/* Description + CTA */}
        <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h3 className="ov-reveal font-display text-2xl font-bold tracking-tight text-paper md:text-3xl">
              ABOUT THE PROJECT
            </h3>
            <p className="ov-reveal mt-6 max-w-2xl text-lg leading-relaxed font-light text-fog">
              {project.description}
            </p>
          </div>
          <div className="ov-reveal flex flex-col items-start gap-6 lg:col-span-5">
            <MagneticButton
              href={project.url}
              className="border border-paper bg-paper px-10 py-5 font-mono text-[11px] tracking-[0.25em] text-ink transition-colors duration-400 group-hover:border-accent group-hover:bg-accent"
            >
              VISIT WEBSITE
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
            </MagneticButton>
            <button
              onClick={() => onNext(next.slug)}
              className="group flex items-center gap-3 font-mono text-[10px] tracking-[0.3em] text-fog transition-colors hover:text-accent"
              data-cursor="link"
            >
              NEXT — {next.title.toUpperCase()}
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
