"use client";

import { useEffect, useRef } from "react";
import { CheckCircle2, Sparkles, TrendingUp, FileText } from "lucide-react";

/**
 * Reusable shell: gradient aura behind a perspective-tilted mock panel.
 * Subtle parallax on mouse move. Minimal, product-shaped 3D feel.
 */
function MockShell({ children, tone = "violet", align = "left" }) {
  const wrapRef = useRef(null);
  const panelRef = useRef(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const panel = panelRef.current;
    if (!wrap || !panel) return;

    let rx = 0,
      ry = 0,
      trx = 0,
      try_ = 0,
      raf;

    const base = align === "left" ? -5 : 5;
    trx = base;

    const onMove = (e) => {
      const r = wrap.getBoundingClientRect();
      const cx = (e.clientX - r.left) / r.width - 0.5;
      const cy = (e.clientY - r.top) / r.height - 0.5;
      trx = base + cx * 6;
      try_ = -cy * 4;
    };

    const onLeave = () => {
      trx = base;
      try_ = 0;
    };

    const tick = () => {
      rx += (trx - rx) * 0.08;
      ry += (try_ - ry) * 0.08;
      panel.style.transform = `rotateY(${rx}deg) rotateX(${ry}deg)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    wrap.addEventListener("mousemove", onMove);
    wrap.addEventListener("mouseleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      wrap.removeEventListener("mousemove", onMove);
      wrap.removeEventListener("mouseleave", onLeave);
    };
  }, [align]);

  return (
    <div
      ref={wrapRef}
      className="relative w-full aspect-[5/4]"
      style={{ perspective: "1400px" }}
    >
      {/* Aura */}
      <div
        aria-hidden
        className={`absolute -inset-6 rounded-[2rem] blur-3xl opacity-30 ${
          tone === "cyan"
            ? "bg-gradient-to-br from-cyan-400 via-sky-500 to-violet-500"
            : tone === "amber"
              ? "bg-gradient-to-br from-amber-400 via-rose-500 to-violet-500"
              : "bg-gradient-to-br from-violet-500 via-fuchsia-500 to-cyan-400"
        }`}
      />

      {/* Panel */}
      <div
        ref={panelRef}
        className="absolute inset-0 rounded-2xl border border-border/80 bg-card/70 backdrop-blur-xl ring-soft overflow-hidden"
        style={{
          transformStyle: "preserve-3d",
          transition: "transform 0.2s ease-out",
          willChange: "transform",
        }}
      >
        {/* Window chrome */}
        <div className="flex items-center gap-1.5 px-4 h-9 border-b border-border/60 bg-muted/30">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
          <span className="ml-3 text-[10px] uppercase tracking-wider text-muted-foreground">
            skillsync
          </span>
        </div>

        {/* Body */}
        <div className="relative p-5 md:p-6 h-[calc(100%-2.25rem)]">
          {children}
        </div>
      </div>
    </div>
  );
}

export function ResumeMock() {
  return (
    <MockShell tone="amber" align="left">
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-1">
            Resume · Senior PM
          </p>
          <p className="font-semibold text-sm flex items-center gap-1.5">
            <FileText className="h-3.5 w-3.5 text-primary" />
            sarah-chen.pdf
          </p>
        </div>
        <div className="text-right">
          <p className="text-[10px] text-muted-foreground">ATS score</p>
          <p className="text-2xl md:text-3xl font-semibold gradient-text leading-none">
            94
          </p>
        </div>
      </div>

      <div className="h-1.5 rounded-full bg-muted overflow-hidden mb-5">
        <div className="h-full w-[94%] gradient-brand" />
      </div>

      <div className="space-y-2.5">
        {[
          { label: "Keyword alignment", value: 92 },
          { label: "Impact bullets", value: 88 },
          { label: "Formatting & parse", value: 100 },
        ].map((row) => (
          <div key={row.label} className="flex items-center gap-3">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
            <span className="text-xs text-foreground/90 w-32 shrink-0">
              {row.label}
            </span>
            <div className="h-1 flex-1 rounded-full bg-muted overflow-hidden">
              <div
                className="h-full bg-foreground/80"
                style={{ width: `${row.value}%` }}
              />
            </div>
            <span className="text-[11px] text-muted-foreground tabular-nums w-7 text-right">
              {row.value}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-5 pt-4 border-t border-border/60">
        <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-2">
          Detected skills
        </p>
        <div className="flex flex-wrap gap-1.5">
          {["Product strategy", "SQL", "A/B testing", "Roadmapping", "Figma"].map(
            (s) => (
              <span
                key={s}
                className="text-[10px] rounded-full bg-primary/10 text-primary px-2 py-0.5"
              >
                {s}
              </span>
            )
          )}
        </div>
      </div>

      {/* Floating badge */}
      <div className="absolute -right-2 bottom-5 rotate-[2deg] rounded-lg border border-border bg-background/95 backdrop-blur px-3 py-2 shadow-xl">
        <p className="text-[10px] text-emerald-500 font-semibold">
          ▲ +32 this week
        </p>
      </div>
    </MockShell>
  );
}

export function InterviewMock() {
  return (
    <MockShell tone="violet" align="right">
      <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-3">
        Mock round · System design
      </p>

      <div className="space-y-3">
        {/* Interviewer */}
        <div className="flex gap-2 max-w-[85%]">
          <div className="h-6 w-6 rounded-full gradient-brand shrink-0 flex items-center justify-center">
            <Sparkles className="h-3 w-3 text-white" />
          </div>
          <div className="rounded-lg rounded-tl-sm bg-muted/60 px-3 py-2 text-xs leading-relaxed">
            How would you design notifications at Slack scale?
          </div>
        </div>

        {/* User */}
        <div className="flex gap-2 max-w-[90%] ml-auto flex-row-reverse">
          <div className="h-6 w-6 rounded-full bg-foreground/90 text-background text-[10px] font-bold flex items-center justify-center shrink-0">
            S
          </div>
          <div className="rounded-lg rounded-tr-sm bg-primary/10 border border-primary/20 px-3 py-2 text-xs leading-relaxed">
            I'd split by read/unread path — a fanout service writes to per-user
            inboxes, WebSocket gateway pushes…
          </div>
        </div>

        {/* Typing */}
        <div className="flex gap-2 max-w-[70%]">
          <div className="h-6 w-6 rounded-full gradient-brand shrink-0 flex items-center justify-center">
            <Sparkles className="h-3 w-3 text-white" />
          </div>
          <div className="rounded-lg rounded-tl-sm bg-muted/60 px-3 py-2 text-xs flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-foreground/60 animate-pulse" />
            <span
              className="h-1.5 w-1.5 rounded-full bg-foreground/60 animate-pulse"
              style={{ animationDelay: "120ms" }}
            />
            <span
              className="h-1.5 w-1.5 rounded-full bg-foreground/60 animate-pulse"
              style={{ animationDelay: "240ms" }}
            />
          </div>
        </div>
      </div>

      {/* Floating score */}
      <div className="absolute -left-2 bottom-5 -rotate-[2deg] rounded-xl border border-border bg-background/95 backdrop-blur p-3 shadow-xl w-40">
        <p className="text-[10px] text-muted-foreground mb-1.5">Response score</p>
        <div className="space-y-1.5">
          {[
            { k: "Clarity", v: 9.2 },
            { k: "Structure", v: 8.7 },
            { k: "Signal", v: 9.0 },
          ].map((m) => (
            <div
              key={m.k}
              className="flex items-center justify-between text-[11px]"
            >
              <span className="text-muted-foreground">{m.k}</span>
              <span className="font-semibold tabular-nums">{m.v}</span>
            </div>
          ))}
        </div>
      </div>
    </MockShell>
  );
}

export function InsightsMock() {
  const bars = [58, 72, 84, 100, 92, 78];

  return (
    <MockShell tone="cyan" align="left">
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-1">
            Senior PM · San Francisco
          </p>
          <p className="font-semibold text-sm">Compensation · P25–P90</p>
        </div>
        <div className="flex items-center gap-1 text-[11px] font-semibold text-emerald-500">
          <TrendingUp className="h-3.5 w-3.5" />
          +6.2% YoY
        </div>
      </div>

      {/* Bar chart */}
      <div className="h-28 flex items-end gap-2">
        {bars.map((h, i) => (
          <div key={i} className="flex-1 h-full flex flex-col justify-end">
            <div
              className="w-full rounded-t-md gradient-brand opacity-90"
              style={{ height: `${h}%` }}
            />
          </div>
        ))}
      </div>
      <div className="mt-1.5 flex gap-2 text-[9px] text-muted-foreground">
        {["Apr", "May", "Jun", "Jul", "Aug", "Sep"].map((m) => (
          <span key={m} className="flex-1 text-center">
            {m}
          </span>
        ))}
      </div>

      {/* Stats row */}
      <div className="mt-4 pt-4 border-t border-border/60 grid grid-cols-3 gap-3">
        {[
          { k: "P50", v: "$184k" },
          { k: "P75", v: "$221k" },
          { k: "P90", v: "$268k" },
        ].map((s) => (
          <div key={s.k}>
            <p className="text-[10px] text-muted-foreground">{s.k}</p>
            <p className="text-base font-semibold tabular-nums">{s.v}</p>
          </div>
        ))}
      </div>

      {/* Floating skills chip */}
      <div className="absolute -right-2 top-16 rotate-[3deg] rounded-lg border border-border bg-background/95 backdrop-blur px-3 py-2 shadow-xl">
        <p className="text-[9px] uppercase tracking-wider text-muted-foreground mb-1">
          Rising skills
        </p>
        <p className="text-[11px] font-medium">AI strategy · RAG · Evals</p>
      </div>
    </MockShell>
  );
}
