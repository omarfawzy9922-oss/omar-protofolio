import { useEffect, useRef } from "react";
import { useFinePointer } from "../hooks/useEnvironment";

/**
 * Premium custom cursor.
 * States driven by [data-cursor] attributes:
 *  - "view"  -> projects: expands with label "VIEW"
 *  - "open"  -> external links / images: "OPEN PROJECT"
 *  - "text"  -> large typography: expands into a hollow ring
 *  - "link"  -> buttons: shrinks and inverts
 */
export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const fine = useFinePointer();

  useEffect(() => {
    if (!fine || !dotRef.current || !ringRef.current || !labelRef.current) return;

    document.documentElement.classList.add("custom-cursor-active");

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ring = { x: pos.x, y: pos.y };
    let scale = 1;
    let targetScale = 1;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      dotRef.current!.style.transform = `translate(${pos.x}px, ${pos.y}px) translate(-50%, -50%)`;
    };

    const onOver = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest?.("[data-cursor]") as HTMLElement | null;
      const mode = target?.dataset.cursor;
      const label = labelRef.current!;
      const ringEl = ringRef.current!;

      ringEl.classList.remove("cursor-inverted");
      label.textContent = "";

      switch (mode) {
        case "view":
          targetScale = 4.2;
          label.textContent = "VIEW";
          break;
        case "open":
          targetScale = 4.6;
          label.textContent = "OPEN PROJECT";
          break;
        case "text":
          targetScale = 3;
          break;
        case "link":
          targetScale = 0.5;
          ringEl.classList.add("cursor-inverted");
          break;
        default:
          targetScale = 1;
      }
    };

    const loop = () => {
      ring.x += (pos.x - ring.x) * 0.14;
      ring.y += (pos.y - ring.y) * 0.14;
      scale += (targetScale - scale) * 0.16;
      const ringEl = ringRef.current!;
      ringEl.style.transform = `translate(${ring.x}px, ${ring.y}px) translate(-50%, -50%) scale(${scale})`;
      const label = labelRef.current!;
      label.style.opacity = scale > 2.5 ? "1" : "0";
      label.style.transform = `scale(${1 / Math.max(scale, 0.01)})`;
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver, { passive: true });
    raf = requestAnimationFrame(loop);

    return () => {
      document.documentElement.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      cancelAnimationFrame(raf);
    };
  }, [fine]);

  if (!fine) return null;

  return (
    <>
      {/* Trailing ring / label carrier */}
      <div
        ref={ringRef}
        className="pointer-events-none fixed top-0 left-0 z-[95] flex h-10 w-10 items-center justify-center rounded-full border border-paper/60 transition-colors duration-200"
      >
        <span
          ref={labelRef}
          className="font-mono text-[6px] font-medium tracking-[0.2em] text-paper opacity-0 transition-opacity duration-200"
        />
      </div>
      {/* Precise dot */}
      <div
        ref={dotRef}
        className="pointer-events-none fixed top-0 left-0 z-[96] h-1.5 w-1.5 rounded-full bg-accent"
      />
      <style>{`
        .cursor-inverted { background: var(--color-accent) !important; border-color: var(--color-accent) !important; }
      `}</style>
    </>
  );
}
