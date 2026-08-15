import { useEffect, useRef } from "react";
import { gsap } from "../lib/gsap";
import { ArrowUp, Globe, Mail, Phone } from "lucide-react";

export default function Footer() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".footer-name span",
        { yPercent: 110 },
        {
          yPercent: 0,
          duration: 1.1,
          stagger: 0.08,
          ease: "power4.out",
          scrollTrigger: { trigger: rootRef.current, start: "top 85%" },
        }
      );
      gsap.fromTo(
        ".footer-item",
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: { trigger: rootRef.current, start: "top 85%" },
        }
      );
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <footer ref={rootRef} className="relative border-t border-line bg-coal" aria-label="Footer">
      <div className="px-6 pt-20 pb-8 md:px-12 md:pt-28 lg:px-20">
        {/* Giant name */}
        <h2 className="footer-name overflow-hidden font-display text-[clamp(2.2rem,7.5vw,8rem)] leading-[0.95] font-bold tracking-tight text-paper">
          <span className="block">OMAR MOHAMED</span>
          <span className="block text-outline">FAWZY</span>
        </h2>

        <div className="mt-14 grid grid-cols-1 gap-10 border-t border-line pt-10 md:grid-cols-4">
          <div className="footer-item">
            <p className="font-mono text-[9px] tracking-[0.3em] text-smoke uppercase">Role</p>
            <p className="mt-3 font-display text-lg font-bold text-paper">FULL-STACK DEVELOPER</p>
          </div>
          <div className="footer-item">
            <p className="font-mono text-[9px] tracking-[0.3em] text-smoke uppercase">Email</p>
            <a href="mailto:omarhelal648@gmail.com" className="mt-3 flex items-center gap-2 text-sm font-light text-fog transition-colors hover:text-accent" data-cursor="link">
              <Mail className="h-3.5 w-3.5 text-accent" /> omarhelal648@gmail.com
            </a>
          </div>
          <div className="footer-item">
            <p className="font-mono text-[9px] tracking-[0.3em] text-smoke uppercase">Phone</p>
            <a href="tel:01064669189" className="mt-3 flex items-center gap-2 text-sm font-light text-fog transition-colors hover:text-accent" data-cursor="link">
              <Phone className="h-3.5 w-3.5 text-accent" /> 01064669189
            </a>
          </div>
          <div className="footer-item">
            <p className="font-mono text-[9px] tracking-[0.3em] text-smoke uppercase">Website</p>
            <a href="https://weblinx.tech" target="_blank" rel="noopener noreferrer" className="mt-3 flex items-center gap-2 text-sm font-light text-fog transition-colors hover:text-accent" data-cursor="link">
              <Globe className="h-3.5 w-3.5 text-accent" /> weblinx.tech
            </a>
          </div>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
          <p className="font-mono text-[10px] tracking-[0.25em] text-smoke">
            © 2026 OMAR MOHAMED FAWZY — ALL RIGHTS RESERVED
          </p>
          <div className="flex items-center gap-6">
            <a href="#/admin" className="font-mono text-[10px] tracking-[0.25em] text-smoke transition-colors hover:text-fog" data-cursor="link">
              ADMIN
            </a>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="flex items-center gap-2 font-mono text-[10px] tracking-[0.25em] text-fog transition-colors hover:text-accent"
              data-cursor="link"
              aria-label="Back to top"
            >
              BACK TO TOP <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
