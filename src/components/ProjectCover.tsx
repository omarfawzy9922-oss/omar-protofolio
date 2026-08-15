import { memo } from "react";
import type { Project } from "../data/projects";

/**
 * Generative "browser frame" cover — each project gets a distinct
 * abstract SVG motif. No screenshots needed, fully performant.
 */
function ProjectCoverInner({ project, large = false }: { project: Project; large?: boolean }) {
  const initials = project.title
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="relative h-full w-full overflow-hidden bg-coal">
      {/* Browser chrome */}
      <div className="absolute top-0 left-0 z-20 flex h-9 w-full items-center gap-3 border-b border-line bg-carbon px-4">
        <span className="flex gap-1.5">
          <i className="h-2 w-2 rounded-full bg-smoke/60" />
          <i className="h-2 w-2 rounded-full bg-smoke/60" />
          <i className="h-2 w-2 rounded-full bg-accent/70" />
        </span>
        <span className="ml-2 flex-1 truncate bg-ink px-3 py-1 text-center font-mono text-[9px] tracking-wider text-smoke">
          https://{project.domain}
        </span>
      </div>

      {/* Motif body */}
      <div className="absolute inset-0 pt-9">
        <svg
          className="h-full w-full"
          viewBox="0 0 800 500"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          {project.motif === 0 && (
            <g stroke="rgba(236,232,225,0.10)" strokeWidth="1">
              {Array.from({ length: 13 }).map((_, i) => (
                <line key={`v${i}`} x1={i * 66} y1="0" x2={i * 66} y2="500" />
              ))}
              {Array.from({ length: 9 }).map((_, i) => (
                <line key={`h${i}`} x1="0" y1={i * 62} x2="800" y2={i * 62} />
              ))}
              <line x1="0" y1="124" x2="800" y2="124" stroke="#ff4d1f" strokeWidth="2" />
              <circle cx="620" cy="124" r="5" fill="#ff4d1f" />
            </g>
          )}
          {project.motif === 1 && (
            <g fill="none" stroke="rgba(236,232,225,0.10)" strokeWidth="1">
              {Array.from({ length: 9 }).map((_, i) => (
                <circle key={i} cx="560" cy="260" r={40 + i * 42} />
              ))}
              <circle cx="560" cy="260" r="40" stroke="#ff4d1f" strokeWidth="2" />
              <line x1="0" y1="260" x2="200" y2="260" stroke="rgba(236,232,225,0.18)" />
            </g>
          )}
          {project.motif === 2 && (
            <g stroke="rgba(236,232,225,0.10)" strokeWidth="1">
              {Array.from({ length: 22 }).map((_, i) => (
                <line key={i} x1={-200 + i * 60} y1="500" x2={100 + i * 60} y2="0" />
              ))}
              <line x1="300" y1="500" x2="600" y2="0" stroke="#ff4d1f" strokeWidth="2" />
            </g>
          )}
          {project.motif === 3 && (
            <g fill="rgba(236,232,225,0.14)">
              {Array.from({ length: 15 }).map((_, x) =>
                Array.from({ length: 10 }).map((_, y) => (
                  <circle key={`${x}-${y}`} cx={x * 57 + 20} cy={y * 55 + 20} r="2.2" />
                ))
              )}
              <circle cx="431" cy="185" r="6" fill="#ff4d1f" />
            </g>
          )}
        </svg>

        {/* Ghost index */}
        <span
          className={`absolute right-5 bottom-2 font-display font-bold text-outline-faint select-none ${
            large ? "text-[10rem] md:text-[16rem]" : "text-[7rem] md:text-[9rem]"
          }`}
        >
          {project.index}
        </span>

        {/* Initials watermark */}
        <span
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[30%] font-display font-bold tracking-tight text-paper/[0.07] select-none ${
            large ? "text-[9rem] md:text-[13rem]" : "text-[5rem] md:text-[7rem]"
          }`}
        >
          {initials}
        </span>
      </div>

      {/* Sheen */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
    </div>
  );
}

const ProjectCover = memo(ProjectCoverInner);
export default ProjectCover;
