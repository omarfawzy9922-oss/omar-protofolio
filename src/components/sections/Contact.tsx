import { useEffect, useRef, useState } from "react";
import { gsap } from "../../lib/gsap";
import MagneticButton from "../MagneticButton";
import { ArrowUpRight, Check, Loader2, Send } from "lucide-react";

const API_BASE = (import.meta.env.VITE_API_URL as string) || "";

const PROJECT_TYPES = ["Website", "E-Commerce", "Full-Stack App", "Interactive Experience", "Other"];
const BUDGETS = ["< $500", "$500 — $1,000", "$1,000 — $3,000", "$3,000+"];

type Status = "idle" | "loading" | "success" | "error";

/**
 * LET'S BUILD SOMETHING GREAT. — huge typographic contact section
 * with a validated form wired to the secure /api/contact endpoint.
 */
export default function Contact() {
  const rootRef = useRef<HTMLElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [form, setForm] = useState({ name: "", email: "", projectType: "", budget: "", message: "" });
  const [cooldown, setCooldown] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".contact-word",
        { yPercent: 115, rotate: 3 },
        {
          yPercent: 0,
          rotate: 0,
          duration: 1.1,
          stagger: 0.09,
          ease: "power4.out",
          scrollTrigger: { trigger: rootRef.current, start: "top 70%" },
        }
      );
      gsap.fromTo(
        ".contact-form-wrap",
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: ".contact-form-wrap", start: "top 82%" },
        }
      );
      gsap.fromTo(
        ".contact-cta",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: ".contact-ctas", start: "top 88%" },
        }
      );
    }, rootRef);
    return () => ctx.revert();
  }, []);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const validate = (): string | null => {
    if (form.name.trim().length < 2) return "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email)) return "Please enter a valid email address.";
    if (!form.projectType) return "Please select a project type.";
    if (!form.budget) return "Please select a budget range.";
    if (form.message.trim().length < 10) return "Your message should be at least 10 characters.";
    return null;
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "loading" || cooldown) return;
    const v = validate();
    if (v) {
      setError(v);
      setStatus("error");
      return;
    }
    setStatus("loading");
    setError("");
    try {
      const res = await fetch(`${API_BASE}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
      setStatus("success");
      setForm({ name: "", email: "", projectType: "", budget: "", message: "" });
      setCooldown(true);
      setTimeout(() => setCooldown(false), 60_000);
    } catch (err) {
      setStatus("error");
      setError(
        err instanceof Error && err.message !== "Failed to fetch"
          ? err.message
          : "Couldn't reach the server. Email me directly at omarhelal648@gmail.com."
      );
    }
  };

  const inputCls =
    "w-full border-b border-line bg-transparent py-4 text-base font-light text-paper placeholder:text-smoke transition-colors duration-300 focus:border-accent focus:outline-none";
  const labelCls = "font-mono text-[9px] tracking-[0.3em] text-smoke uppercase";

  return (
    <section
      ref={rootRef}
      id="contact"
      className="relative border-t border-line px-6 py-32 md:px-12 md:py-44 lg:px-20"
      aria-label="Contact"
    >
      <p className="mb-10 flex items-center gap-4 font-mono text-[10px] tracking-[0.4em] text-smoke md:text-xs">
        <span className="inline-block h-px w-10 bg-line" />
        CONTACT / LET&rsquo;S TALK
      </p>

      {/* Headline */}
      <h2
        className="max-w-[12ch] font-display text-[clamp(2.8rem,9vw,9rem)] leading-[0.95] font-bold tracking-[-0.02em] text-paper"
        data-cursor="text"
      >
        {["LET'S", "BUILD", "SOMETHING", "GREAT."].map((w, i) => (
          <span key={i} className="inline-block overflow-hidden pb-[0.05em] align-bottom">
            <span className={`contact-word inline-block will-change-transform ${i === 3 ? "text-accent" : ""}`}>
              {w}
            </span>
            {i < 3 ? <span>&nbsp;</span> : null}
          </span>
        ))}
      </h2>

      {/* Direct CTAs */}
      <div className="contact-ctas mt-14 flex flex-wrap gap-5">
        <MagneticButton
          href="mailto:omarhelal648@gmail.com"
          className="contact-cta border border-paper bg-paper px-9 py-5 font-mono text-[11px] tracking-[0.25em] text-ink transition-colors duration-400 group-hover:border-accent group-hover:bg-accent"
        >
          OMARHELAL648@GMAIL.COM
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
        </MagneticButton>
        <MagneticButton
          href="tel:01064669189"
          className="contact-cta border border-line px-9 py-5 font-mono text-[11px] tracking-[0.25em] text-paper transition-colors duration-400 group-hover:border-accent group-hover:text-accent"
        >
          01064669189
        </MagneticButton>
      </div>

      {/* Form */}
      <div className="contact-form-wrap mt-24 grid grid-cols-1 gap-16 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h3 className="font-display text-2xl font-bold tracking-tight text-paper md:text-3xl">
            START A PROJECT
            <ArrowUpRight className="ml-2 inline h-6 w-6 text-accent" />
          </h3>
          <p className="mt-5 max-w-xs text-base font-light leading-relaxed text-fog">
            Tell me about your idea — I usually reply within 24 hours.
            Every message lands directly in my private inbox.
          </p>
        </div>

        <form onSubmit={submit} className="lg:col-span-8" noValidate>
          <div className="grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-2">
            <div>
              <label htmlFor="cf-name" className={labelCls}>Name *</label>
              <input id="cf-name" type="text" value={form.name} onChange={set("name")} placeholder="Your name" className={inputCls} autoComplete="name" maxLength={80} />
            </div>
            <div>
              <label htmlFor="cf-email" className={labelCls}>Email *</label>
              <input id="cf-email" type="email" value={form.email} onChange={set("email")} placeholder="you@company.com" className={inputCls} autoComplete="email" maxLength={120} />
            </div>
            <div>
              <label htmlFor="cf-type" className={labelCls}>Project Type *</label>
              <select id="cf-type" value={form.projectType} onChange={set("projectType")} className={`${inputCls} appearance-none ${form.projectType ? "" : "text-smoke"}`}>
                <option value="" disabled className="bg-coal">Select a type</option>
                {PROJECT_TYPES.map((t) => <option key={t} value={t} className="bg-coal text-paper">{t}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="cf-budget" className={labelCls}>Budget *</label>
              <select id="cf-budget" value={form.budget} onChange={set("budget")} className={`${inputCls} appearance-none ${form.budget ? "" : "text-smoke"}`}>
                <option value="" disabled className="bg-coal">Select a range</option>
                {BUDGETS.map((b) => <option key={b} value={b} className="bg-coal text-paper">{b}</option>)}
              </select>
            </div>
            <div className="md:col-span-2">
              <label htmlFor="cf-msg" className={labelCls}>Message *</label>
              <textarea id="cf-msg" value={form.message} onChange={set("message")} placeholder="Tell me about your project — goals, timeline, references…" rows={4} className={`${inputCls} resize-none`} maxLength={2000} />
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-6">
            <MagneticButton
              submit
              disabled={status === "loading" || cooldown}
              className={`px-10 py-5 font-mono text-[11px] tracking-[0.25em] transition-colors duration-400 ${
                status === "success"
                  ? "border border-accent bg-accent text-ink"
                  : "border border-paper bg-paper text-ink group-hover:border-accent group-hover:bg-accent"
              }`}
              ariaLabel="Send message"
            >
              {status === "loading" ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : status === "success" ? (
                <Check className="h-4 w-4" />
              ) : (
                <Send className="h-4 w-4" />
              )}
              {status === "success" ? "MESSAGE SENT" : cooldown ? "PLEASE WAIT A MINUTE" : "SEND MESSAGE"}
            </MagneticButton>

            {status === "error" && <p className="font-mono text-[10px] tracking-wider text-accent" role="alert">{error}</p>}
            {status === "success" && (
              <p className="font-mono text-[10px] tracking-wider text-fog" role="status">
                Thanks — your message is in. I&rsquo;ll get back to you soon.
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
