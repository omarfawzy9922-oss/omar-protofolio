import { useEffect, useRef, useState } from "react";
import { gsap } from "../lib/gsap";
import { useIsMobile } from "../hooks/useEnvironment";

interface NavbarProps {
  start: boolean;
}

const LINKS = [
  { label: "WORK", id: "work" },
  { label: "ABOUT", id: "about" },
  { label: "SKILLS", id: "skills" },
  { label: "CONTACT", id: "contact" },
];

export function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

export default function Navbar({ start }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();

  // Entrance stagger after preloader
  useEffect(() => {
    if (!start) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".nav-item",
        { y: -28, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, stagger: 0.08, ease: "power4.out", delay: 0.35 }
      );
    }, navRef);
    return () => ctx.revert();
  }, [start]);

  // Shrink on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Mobile menu animation
  useEffect(() => {
    if (!menuRef.current) return;
    if (open) {
      document.body.style.overflow = "hidden";
      gsap.fromTo(
        menuRef.current,
        { clipPath: "inset(0 0 100% 0)" },
        { clipPath: "inset(0 0 0% 0)", duration: 0.7, ease: "expo.inOut" }
      );
      gsap.fromTo(
        ".menu-link",
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, stagger: 0.07, delay: 0.3, ease: "power4.out" }
      );
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    setTimeout(() => scrollToSection(id), open ? 450 : 0);
  };

  return (
    <>
      <header
        ref={navRef}
        className={`fixed top-0 left-0 z-[60] w-full border-b transition-all duration-500 ${
          scrolled ? "border-line bg-ink/85 backdrop-blur-md" : "border-transparent bg-transparent"
        }`}
      >
        <div
          className={`flex items-center justify-between px-6 transition-all duration-500 md:px-12 ${
            scrolled ? "py-4" : "py-7"
          }`}
        >
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="nav-item font-display text-xl font-bold tracking-tight text-paper"
            data-cursor="link"
            aria-label="Back to top"
          >
            OMAR<span className="text-accent">.</span>
          </button>

          {/* Desktop links */}
          {!isMobile && (
            <nav className="flex items-center gap-10" aria-label="Primary">
              {LINKS.map((l) => (
                <button
                  key={l.id}
                  onClick={() => go(l.id)}
                  className="nav-item group relative font-mono text-[11px] tracking-[0.25em] text-fog transition-colors duration-300 hover:text-paper"
                  data-cursor="link"
                >
                  {l.label}
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-accent transition-all duration-400 group-hover:w-full" />
                </button>
              ))}
              <button
                onClick={() => go("contact")}
                className="nav-item flex items-center gap-2 border border-line px-4 py-2 font-mono text-[10px] tracking-[0.2em] text-paper transition-colors duration-300 hover:border-accent"
                data-cursor="link"
              >
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
                </span>
                AVAILABLE FOR WORK
              </button>
            </nav>
          )}

          {/* Mobile burger */}
          {isMobile && (
            <button
              className="nav-item flex flex-col gap-1.5 p-2"
              onClick={() => setOpen(!open)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              <span
                className={`h-px w-7 bg-paper transition-transform duration-300 ${open ? "translate-y-[3.5px] rotate-45" : ""}`}
              />
              <span
                className={`h-px w-7 bg-paper transition-transform duration-300 ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`}
              />
            </button>
          )}
        </div>
      </header>

      {/* Mobile fullscreen menu */}
      {isMobile && (
        <div
          ref={menuRef}
          className={`fixed inset-0 z-[55] flex flex-col justify-center bg-coal px-8 ${
            open ? "" : "pointer-events-none"
          }`}
          style={{ clipPath: "inset(0 0 100% 0)" }}
          aria-hidden={!open}
        >
          <nav className="flex flex-col gap-2" aria-label="Mobile">
            {LINKS.map((l, i) => (
              <button
                key={l.id}
                onClick={() => go(l.id)}
                className="menu-link group flex items-baseline gap-4 text-left"
              >
                <span className="font-mono text-xs text-accent">0{i + 1}</span>
                <span className="font-display text-5xl font-bold tracking-tight text-paper">
                  {l.label}
                </span>
              </button>
            ))}
          </nav>
          <div className="menu-link mt-14 flex flex-col gap-2 border-t border-line pt-6">
            <a href="mailto:omarhelal648@gmail.com" className="font-mono text-xs tracking-widest text-fog">
              OMARHELAL648@GMAIL.COM
            </a>
            <a href="tel:01064669189" className="font-mono text-xs tracking-widest text-fog">
              01064669189
            </a>
          </div>
        </div>
      )}
    </>
  );
}
