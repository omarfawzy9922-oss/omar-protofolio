import { ReactNode } from "react";
import { useMagnetic } from "../hooks/useMagnetic";

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  cursor?: string;
  ariaLabel?: string;
  /** Render shell as a submit button (form submission support) */
  submit?: boolean;
  disabled?: boolean;
}

/**
 * Button/anchor wrapper with magnetic hover physics.
 * The shell is a div that drifts toward the cursor; the control inside
 * handles semantics (click, link, or form submit).
 */
export default function MagneticButton({
  children,
  className = "",
  onClick,
  href,
  cursor = "link",
  ariaLabel,
  submit = false,
  disabled = false,
}: MagneticButtonProps) {
  const ref = useMagnetic<HTMLDivElement>(0.32);

  const shared = `group relative inline-flex items-center justify-center overflow-hidden ${
    disabled ? "opacity-60 pointer-events-none" : ""
  } ${className}`;

  return (
    <div ref={ref} className="inline-block will-change-transform">
      {href ? (
        <a
          href={href}
          className={shared}
          data-cursor={cursor}
          aria-label={ariaLabel}
          {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          <span className="pointer-events-none flex items-center gap-3 will-change-transform">{children}</span>
        </a>
      ) : (
        <button
          type={submit ? "submit" : "button"}
          onClick={onClick}
          className={shared}
          data-cursor={cursor}
          aria-label={ariaLabel}
          disabled={disabled}
        >
          <span className="pointer-events-none flex items-center gap-3 will-change-transform">{children}</span>
        </button>
      )}
    </div>
  );
}
