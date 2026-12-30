"use client";

import { useState, type FormEvent } from "react";

type Mode = "consultation" | "request" | "helpdesk";
type Domain = "default" | "agency" | "healthcare" | "legal" | "finance";

const phone = "+91 77669 42151";
const phoneLink = "tel:+917766942151";
const whatsapp = "917766942151";

const themes: Record<Domain, { label: string; accent: string; dark: string; light: string }> = {
  default: { label: "Default", accent: "#38bdf8", dark: "#080d18", light: "#f4f7fb" },
  agency: { label: "Codecrest / Agency", accent: "#8b5cf6", dark: "#0c0b16", light: "#f7f5ff" },
  healthcare: { label: "Healthcare", accent: "#14b8a6", dark: "#071417", light: "#f2fbfc" },
  legal: { label: "Legal", accent: "#d97706", dark: "#12100c", light: "#faf7f2" },
  finance: { label: "Finance", accent: "#10b981", dark: "#081410", light: "#f2fbf6" },
};

const drawerInfo: Record<Mode, { badge: string; title: string; subtitle: string }> = {
  consultation: {
    badge: "FREE CONSULTATION",
    title: "Schedule a Free Consultation",
    subtitle: "Book a complimentary session with our specialist.",
  },
  request: {
    badge: "REQUEST",
    title: "Begin Your Journey",
    subtitle: "Connect with experienced professionals for a tailored plan.",
  },
  helpdesk: {
    badge: "HELP DESK",
    title: "Have Questions?",
    subtitle: "Send us your question and our team will get in touch.",
  },
};

const cards: { mode: Mode; number: string; title: string; description: string; button: string }[] = [
  {
    mode: "consultation",
    number: "01",
    title: "FREE CONSULTATION",
    description: "Schedule a free consultation with our specialist.",
    button: "SCHEDULE NOW",
  },
  {
    mode: "request",
    number: "02",
    title: "REQUEST",
    description: "Begin your Journey with Experienced Professionals.",
    button: "SCHEDULE NOW",
  },
  {
    mode: "helpdesk",
    number: "03",
    title: "HELP DESK",
    description: "Do you have questions or want more information?",
    button: "HAVE QUESTIONS?",
  },
];

export default function ConsultationSupport() {
  const [domain, setDomain] = useState<Domain>("agency");
  const [light, setLight] = useState(true);
  const [activeMode, setActiveMode] = useState<Mode | null>(null);
  const [activeCard, setActiveCard] = useState<Mode | null>(null);
  const [status, setStatus] = useState("");
  const [name, setName] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [slot, setSlot] = useState("Flexible - Please contact me");
  const [note, setNote] = useState("");

  const theme = themes[domain];
  const colors = {
    bg: light ? theme.light : theme.dark,
    surface: light ? "rgba(255,255,255,.88)" : "rgba(16,24,42,.88)",
    solid: light ? "#ffffff" : "#10182a",
    text: light ? "#17152b" : "#f1f5ff",
    muted: light ? "#64708a" : "#98a6c4",
    accent: light && domain === "agency" ? "#6d28d9" : theme.accent,
    border: light ? "rgba(15,23,42,.13)" : "rgba(148,163,184,.2)",
  };

  const openDrawer = (mode: Mode) => {
    setActiveMode(mode);
    setStatus("");
  };

  const closeDrawer = () => setActiveMode(null);

  const submitRequest = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!activeMode) return;

    const message = [
      "Hello Codecrest Software Solutions,",
      "",
      `Enquiry Type: ${drawerInfo[activeMode].badge}`,
      `Name: ${name}`,
      `Phone: ${clientPhone}`,
      `Preferred Time: ${slot}`,
      `Requirement: ${note || "I would like to discuss my requirement."}`,
    ].join("\n");

    const url = `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    closeDrawer();
    setStatus("Your WhatsApp enquiry is ready. Please send the message to our team.");
    setName("");
    setClientPhone("");
    setNote("");
  };

  return (
    <section
      className="consultation-canvas relative overflow-hidden py-14 sm:py-20"
      style={{
        backgroundColor: colors.bg,
        color: colors.text,
        ["--canvas-accent" as string]: colors.accent,
        ["--canvas-border" as string]: colors.border,
        ["--canvas-muted" as string]: colors.muted,
        ["--canvas-surface" as string]: colors.surface,
        ["--canvas-solid" as string]: colors.solid,
      }}
    >
      <div className="canvas-backdrop pointer-events-none absolute inset-0" />

      <div className="relative mx-auto max-w-6xl space-y-8 px-4 sm:px-6">
        

        {/* Three connected cards */}
        <div className="relative py-3">
          <svg
            className="pointer-events-none absolute inset-0 z-0 hidden h-full w-full lg:block"
            viewBox="0 0 1200 420"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path className="connector-base" d="M 340 210 C 440 210, 440 210, 480 210" />
            <path className="connector-glow" d="M 340 210 C 440 210, 440 210, 480 210" />
            <path className="connector-base" d="M 720 210 C 820 210, 820 210, 860 210" />
            <path className="connector-glow" d="M 720 210 C 820 210, 820 210, 860 210" />
          </svg>

          <div className="mb-5 flex items-center justify-center gap-2 text-xs canvas-muted lg:hidden">
            <span className="h-2 w-2 rounded-full" style={{ background: colors.accent }} />
            Connected Flow: Free Consultation → Request → Help Desk
          </div>

          <div className="relative z-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {cards.map((card) => (
              <article
                key={card.mode}
                onMouseEnter={() => setActiveCard(card.mode)}
                onMouseLeave={() => setActiveCard(null)}
                className={`canvas-panel flex flex-col justify-between gap-7 rounded-2xl p-6 transition-all duration-300 sm:p-7 ${
                  activeCard === card.mode ? "canvas-active" : ""
                }`}
              >
                <div className="space-y-4">
                  <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-xl canvas-chip">
                    {card.mode === "request" ? (
                      <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M22 2 11 13" />
                        <path d="m22 2-7 20-4-9-9-4Z" />
                      </svg>
                    ) : (
                      <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.2 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.58 2.8.7A2 2 0 0 1 22 16.92z"/>
                      </svg>
                    )}
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="canvas-chip rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider">
                      {card.title}
                    </span>
                    <span className="font-mono text-xs canvas-muted">{card.number}</span>
                  </div>

                  <p className="text-base font-semibold leading-relaxed sm:text-lg">
                    {card.description}
                  </p>

                  {card.mode === "helpdesk" && (
                    <div className="space-y-2 pt-1">
                      <a
                        href={phoneLink}
                        className="block text-lg font-bold tracking-tight canvas-accent hover:underline sm:text-xl"
                      >
                        {phone}
                      </a>
                      <button
                        type="button"
                        onClick={() => openDrawer("helpdesk")}
                        className="text-sm font-medium canvas-muted hover:underline"
                      >
                        Have Questions?
                      </button>
                    </div>
                  )}
                </div>

                {card.mode === "consultation" ? (
                  <div className="space-y-3">
                    <a
                      href="https://wa.me/917766942151?text=%20Hi%20Team,%20I%20want%20to%20schedule%20a%20free%20consultation%20for%20IT%20services%20for%20my%20business."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="canvas-button block w-full rounded-xl px-4 py-3 text-center text-sm font-bold tracking-wide"
                    >
                      SCHEDULE NOW
                    </a>
                    <a href={phoneLink} className="flex items-center justify-center gap-2 text-sm font-semibold canvas-accent hover:underline">
                      <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.2 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.58 2.8.7A2 2 0 0 1 22 16.92z"/>
                      </svg>
                      Call: +91 77669 42151
                    </a>
                  </div>
                ) : card.mode === "helpdesk" ? (
                  <a href={phoneLink} className="canvas-button block w-full rounded-xl px-4 py-3 text-center text-sm font-bold tracking-wide">
                    CALL NOW
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => openDrawer(card.mode)}
                    className="canvas-button w-full rounded-xl px-4 py-3 text-sm font-bold tracking-wide"
                  >
                    {card.button}
                  </button>
                )}
              </article>
            ))}
          </div>
        </div>

        {status && (
          <div role="status" className="canvas-panel flex items-center justify-between gap-3 rounded-xl px-4 py-3 text-sm">
            <span>{status}</span>
            <button type="button" onClick={() => setStatus("")} className="canvas-accent font-bold">
              Dismiss
            </button>
          </div>
        )}
      </div>

      {/* Request drawer */}
      {activeMode && (
        <div
          className="canvas-overlay fixed inset-0 z-[100] flex items-end justify-center p-0 sm:items-center sm:p-4"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) closeDrawer();
          }}
          onKeyDown={(e) => {
            if (e.key === "Escape") closeDrawer();
          }}
        >
          <div className="canvas-drawer w-full space-y-5 rounded-t-3xl p-6 sm:max-w-lg sm:rounded-2xl sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="canvas-chip rounded-full px-2.5 py-1 text-xs font-bold uppercase">
                  {drawerInfo[activeMode].badge}
                </span>
                <h3 className="mt-3 text-xl font-bold">{drawerInfo[activeMode].title}</h3>
                <p className="mt-1 text-sm canvas-muted">{drawerInfo[activeMode].subtitle}</p>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                className="canvas-control rounded-full px-3 py-2 text-xs font-semibold"
              >
                Close
              </button>
            </div>

            <form onSubmit={submitRequest} className="space-y-4">
              <div>
                <label htmlFor="clientName" className="mb-1 block text-xs font-semibold canvas-muted">
                  Your Name
                </label>
                <input
                  id="clientName"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="canvas-input w-full rounded-xl px-3.5 py-3 text-sm"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="clientPhone" className="mb-1 block text-xs font-semibold canvas-muted">
                    Phone / WhatsApp
                  </label>
                  <input
                    id="clientPhone"
                    type="tel"
                    required
                    value={clientPhone}
                    onChange={(e) => setClientPhone(e.target.value)}
                    placeholder="+91 XXXXX XXXXX"
                    className="canvas-input w-full rounded-xl px-3.5 py-3 text-sm"
                  />
                </div>

                <div>
                  <label htmlFor="slotSelect" className="mb-1 block text-xs font-semibold canvas-muted">
                    Preferred Time
                  </label>
                  <select
                    id="slotSelect"
                    value={slot}
                    onChange={(e) => setSlot(e.target.value)}
                    className="canvas-input w-full rounded-xl px-3.5 py-3 text-sm"
                  >
                    <option>Flexible - Please contact me</option>
                    <option>Morning</option>
                    <option>Afternoon</option>
                    <option>Evening</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="clientNote" className="mb-1 block text-xs font-semibold canvas-muted">
                  Question or Requirement
                </label>
                <textarea
                  id="clientNote"
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Tell us what you would like to discuss..."
                  className="canvas-input w-full resize-y rounded-xl px-3.5 py-3 text-sm"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <a href={phoneLink} className="text-sm font-semibold canvas-accent hover:underline">
                  Direct Help Desk: {phone}
                </a>
                <button type="submit" className="canvas-button rounded-xl px-5 py-3 text-sm font-bold">
                  Continue to WhatsApp
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <style jsx>{`
        .canvas-backdrop {
          background-image:
            radial-gradient(circle at 18% 12%, color-mix(in srgb, var(--canvas-accent) 14%, transparent), transparent 42%),
            radial-gradient(circle at 82% 18%, color-mix(in srgb, var(--canvas-accent) 12%, transparent), transparent 40%),
            linear-gradient(to right, rgba(148,163,184,.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(148,163,184,.05) 1px, transparent 1px);
          background-size: 100% 100%, 100% 100%, 36px 36px, 36px 36px;
        }
        .canvas-panel {
          position: relative;
          z-index: 2;
          background: var(--canvas-surface);
          border: 1px solid var(--canvas-border);
          backdrop-filter: blur(16px);
          box-shadow: 0 24px 60px -24px rgba(0,0,0,.22);
          transition: transform 220ms ease, border-color 220ms ease, box-shadow 220ms ease;
        }
        .canvas-active {
          transform: translateY(-4px);
          border-color: var(--canvas-accent);
          box-shadow: 0 24px 60px -18px var(--canvas-accent);
        }
        .canvas-button {
          background: var(--canvas-accent);
          color: white;
          box-shadow: 0 12px 26px -12px var(--canvas-accent);
          transition: filter 180ms ease, transform 180ms ease;
        }
        .canvas-button:hover {
          filter: brightness(1.08);
          transform: translateY(-1px);
        }
        .canvas-chip {
          background: color-mix(in srgb, var(--canvas-accent) 13%, transparent);
          color: var(--canvas-accent);
          border: 1px solid var(--canvas-border);
        }
        .canvas-accent { color: var(--canvas-accent); }
        .canvas-muted { color: var(--canvas-muted); }
        .canvas-control, .canvas-input {
          color: inherit;
          background: var(--canvas-solid);
          border: 1px solid var(--canvas-border);
          outline: none;
        }
        .canvas-control:focus, .canvas-input:focus {
          border-color: var(--canvas-accent);
          box-shadow: 0 0 0 3px color-mix(in srgb, var(--canvas-accent) 20%, transparent);
        }
        .connector-base {
          stroke: var(--canvas-border);
          stroke-width: 2.5;
          fill: none;
        }
        .connector-glow {
          stroke: var(--canvas-accent);
          stroke-width: 2.5;
          fill: none;
          stroke-dasharray: 10 12;
          animation: flowDash 2.6s linear infinite;
          filter: drop-shadow(0 0 8px var(--canvas-accent));
        }
        @keyframes flowDash {
          to { stroke-dashoffset: -44; }
        }
        .canvas-overlay {
          background: rgba(2,6,23,.68);
          backdrop-filter: blur(6px);
        }
        .canvas-drawer {
          color: var(--canvas-text, inherit);
          background: var(--canvas-solid);
          border: 1px solid var(--canvas-border);
          box-shadow: 0 24px 60px rgba(0,0,0,.3);
        }
        @media (prefers-reduced-motion: reduce) {
          .connector-glow { animation: none; }
          .canvas-panel, .canvas-button { transition: none; }
        }
      `}</style>
    </section>
  );
}





