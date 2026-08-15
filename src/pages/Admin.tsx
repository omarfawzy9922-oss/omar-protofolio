import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Inbox, Loader2, Lock, LogOut, Mail, Trash2 } from "lucide-react";

const API_BASE = (import.meta.env.VITE_API_URL as string) || "";

interface Message {
  _id: string;
  name: string;
  email: string;
  projectType: string;
  budget: string;
  message: string;
  status: "new" | "read";
  createdAt: string;
}

/**
 * Protected admin dashboard.
 * Authentication is enforced server-side via HTTP-only cookies —
 * this view simply consumes the protected /api endpoints.
 */
export default function Admin() {
  const navigate = useNavigate();
  const [authed, setAuthed] = useState(false);
  const [checking, setChecking] = useState(true);
  const [loginError, setLoginError] = useState("");
  const [form, setForm] = useState({ email: "", password: "" });
  const [messages, setMessages] = useState<Message[]>([]);
  const [loadingMsg, setLoadingMsg] = useState(false);
  const [offline, setOffline] = useState(false);

  const checkSession = useCallback(async () => {
    try {
      const res = await fetch(`${API_BASE}/api/auth/me`, { credentials: "include" });
      if (res.ok) setAuthed(true);
    } catch {
      /* server offline */
    } finally {
      setChecking(false);
    }
  }, []);

  useEffect(() => {
    checkSession();
  }, [checkSession]);

  const loadMessages = useCallback(async () => {
    setLoadingMsg(true);
    try {
      const res = await fetch(`${API_BASE}/api/messages`, { credentials: "include" });
      if (res.status === 401) {
        setAuthed(false);
        return;
      }
      const data = await res.json();
      setMessages(data.messages ?? []);
      setOffline(false);
    } catch {
      setOffline(true);
    } finally {
      setLoadingMsg(false);
    }
  }, []);

  useEffect(() => {
    if (authed) loadMessages();
  }, [authed, loadMessages]);

  const login = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    try {
      const res = await fetch(`${API_BASE}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Invalid credentials");
      setAuthed(true);
    } catch (err) {
      setLoginError(
        err instanceof Error && err.message !== "Failed to fetch"
          ? err.message
          : "API offline — start the backend first (cd server && npm run dev)."
      );
    }
  };

  const logout = async () => {
    try {
      await fetch(`${API_BASE}/api/auth/logout`, { method: "POST", credentials: "include" });
    } catch {
      /* ignore */
    }
    setAuthed(false);
    setMessages([]);
  };

  const toggleStatus = async (m: Message) => {
    setMessages((prev) => prev.map((x) => (x._id === m._id ? { ...x, status: x.status === "new" ? "read" : "new" } : x)));
    try {
      await fetch(`${API_BASE}/api/messages/${m._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ status: m.status === "new" ? "read" : "new" }),
      });
    } catch {
      loadMessages();
    }
  };

  const remove = async (id: string) => {
    setMessages((prev) => prev.filter((x) => x._id !== id));
    try {
      await fetch(`${API_BASE}/api/messages/${id}`, { method: "DELETE", credentials: "include" });
    } catch {
      loadMessages();
    }
  };

  const inputCls =
    "w-full border-b border-line bg-transparent py-3 text-sm font-light text-paper placeholder:text-smoke focus:border-accent focus:outline-none";

  return (
    <div className="min-h-screen bg-ink px-6 py-10 md:px-12 lg:px-20">
      {/* Top bar */}
      <div className="flex items-center justify-between border-b border-line pb-6">
        <div className="flex items-center gap-3">
          <span className="h-2 w-2 rotate-45 bg-accent" />
          <h1 className="font-display text-xl font-bold tracking-tight text-paper">
            OMAR<span className="text-accent">/</span>ADMIN
          </h1>
        </div>
        <div className="flex items-center gap-5">
          {authed && (
            <button onClick={logout} className="flex items-center gap-2 font-mono text-[10px] tracking-[0.25em] text-fog transition-colors hover:text-accent" data-cursor="link">
              <LogOut className="h-3.5 w-3.5" /> LOGOUT
            </button>
          )}
          <button onClick={() => navigate("/")} className="flex items-center gap-2 font-mono text-[10px] tracking-[0.25em] text-fog transition-colors hover:text-paper" data-cursor="link">
            <ArrowLeft className="h-3.5 w-3.5" /> SITE
          </button>
        </div>
      </div>

      {checking ? (
        <div className="flex items-center justify-center py-40">
          <Loader2 className="h-6 w-6 animate-spin text-accent" />
        </div>
      ) : !authed ? (
        /* ----- LOGIN ----- */
        <div className="mx-auto flex max-w-md flex-col items-start pt-24">
          <Lock className="h-8 w-8 text-accent" />
          <h2 className="mt-6 font-display text-4xl font-bold tracking-tight text-paper">
            RESTRICTED AREA
          </h2>
          <p className="mt-3 font-mono text-[10px] tracking-[0.3em] text-smoke">
            AUTHENTICATION REQUIRED — SESSIONS ARE HTTP-ONLY
          </p>
          <form onSubmit={login} className="mt-12 flex w-full flex-col gap-8" noValidate>
            <div>
              <label htmlFor="ad-email" className="font-mono text-[9px] tracking-[0.3em] text-smoke uppercase">Email</label>
              <input id="ad-email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={inputCls} placeholder="admin@example.com" autoComplete="username" />
            </div>
            <div>
              <label htmlFor="ad-pass" className="font-mono text-[9px] tracking-[0.3em] text-smoke uppercase">Password</label>
              <input id="ad-pass" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className={inputCls} placeholder="••••••••" autoComplete="current-password" />
            </div>
            {loginError && <p className="font-mono text-[10px] tracking-wider text-accent" role="alert">{loginError}</p>}
            <button type="submit" className="border border-paper bg-paper px-8 py-4 font-mono text-[11px] tracking-[0.25em] text-ink transition-colors duration-300 hover:border-accent hover:bg-accent" data-cursor="link">
              LOGIN
            </button>
          </form>
        </div>
      ) : (
        /* ----- DASHBOARD ----- */
        <div className="pt-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="flex items-center gap-3 font-display text-4xl font-bold tracking-tight text-paper md:text-5xl">
                <Inbox className="h-8 w-8 text-accent" /> INBOX
              </h2>
              <p className="mt-2 font-mono text-[10px] tracking-[0.3em] text-smoke">
                {messages.filter((m) => m.status === "new").length} NEW — {messages.length} TOTAL
              </p>
            </div>
            <button onClick={loadMessages} className="font-mono text-[10px] tracking-[0.25em] text-fog transition-colors hover:text-accent" data-cursor="link">
              {loadingMsg ? "REFRESHING…" : "REFRESH"}
            </button>
          </div>

          {offline && (
            <p className="mt-8 border border-accent/40 bg-accent/10 px-5 py-4 font-mono text-[10px] tracking-wider text-accent">
              API OFFLINE — RUN THE BACKEND: cd server && npm install && npm run dev
            </p>
          )}

          <div className="mt-10 flex flex-col gap-5">
            {messages.length === 0 && !offline && (
              <p className="py-20 text-center font-mono text-[10px] tracking-[0.3em] text-smoke">
                {loadingMsg ? "LOADING…" : "NO MESSAGES YET"}
              </p>
            )}
            {messages.map((m) => (
              <article key={m._id} className={`border p-6 transition-colors ${m.status === "new" ? "border-accent/50 bg-accent/[0.04]" : "border-line bg-coal"}`}>
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3">
                      <h3 className="font-display text-xl font-bold text-paper">{m.name}</h3>
                      {m.status === "new" && <span className="bg-accent px-2 py-0.5 font-mono text-[8px] tracking-[0.2em] text-ink">NEW</span>}
                    </div>
                    <a href={`mailto:${m.email}`} className="mt-1 flex items-center gap-2 font-mono text-[10px] tracking-wider text-fog hover:text-accent" data-cursor="link">
                      <Mail className="h-3 w-3" /> {m.email}
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <button onClick={() => toggleStatus(m)} className="border border-line px-3 py-1.5 font-mono text-[9px] tracking-[0.2em] text-fog transition-colors hover:border-accent hover:text-accent" data-cursor="link">
                      MARK {m.status === "new" ? "READ" : "NEW"}
                    </button>
                    <button onClick={() => remove(m._id)} className="border border-line p-2 text-fog transition-colors hover:border-accent hover:text-accent" data-cursor="link" aria-label={`Delete message from ${m.name}`}>
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-x-8 gap-y-1 font-mono text-[9px] tracking-[0.2em] text-smoke uppercase">
                  <span>TYPE: {m.projectType}</span>
                  <span>BUDGET: {m.budget}</span>
                  <span>{new Date(m.createdAt).toLocaleString()}</span>
                </div>
                <p className="mt-4 max-w-3xl text-sm leading-relaxed font-light text-fog">{m.message}</p>
              </article>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
