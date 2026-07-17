import {
  CheckCircle2,
  FileText,
  Sparkles,
  ArrowUpRight,
  TrendingUp,
  Mic,
} from "lucide-react";

function Frame({ children }) {
  return (
    <div className="relative" style={{ perspective: "1400px" }}>
      <div
        aria-hidden
        className="absolute -inset-8 gradient-brand opacity-20 blur-3xl rounded-[2rem]"
      />
      <div className="relative rounded-2xl glass-card ring-1 ring-border/70 ring-soft p-6 md:p-7 transition-transform duration-700 will-change-transform hover:[transform:rotateY(-4deg)_rotateX(2deg)]">
        {children}
      </div>
    </div>
  );
}

function GradientRing({ pct = 94, label = "ATS" }) {
  const dash = `${pct} 100`;
  return (
    <div className="relative h-16 w-16">
      <svg viewBox="0 0 36 36" className="h-16 w-16 -rotate-90">
        <circle
          cx="18"
          cy="18"
          r="15.5"
          fill="none"
          stroke="hsl(var(--muted))"
          strokeWidth="2.5"
        />
        <circle
          cx="18"
          cy="18"
          r="15.5"
          fill="none"
          stroke={`url(#g-${label})`}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray={dash}
          pathLength="100"
        />
        <defs>
          <linearGradient id={`g-${label}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="hsl(252 92% 68%)" />
            <stop offset="100%" stopColor="hsl(190 95% 60%)" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex items-center justify-center text-base font-semibold gradient-text">
        {pct}
      </div>
    </div>
  );
}

export function ResumeMock() {
  return (
    <Frame>
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2.5">
          <div className="h-8 w-8 rounded-lg gradient-brand flex items-center justify-center">
            <FileText className="h-4 w-4 text-white" />
          </div>
          <div>
            <p className="text-xs font-semibold">Senior PM Resume</p>
            <p className="text-[10px] text-muted-foreground">
              v3 · saved just now
            </p>
          </div>
        </div>
        <span className="text-[9px] uppercase tracking-[0.18em] text-muted-foreground">
          Live ATS
        </span>
      </div>

      {/* Skeleton resume body */}
      <div className="space-y-2.5">
        <div className="h-2 rounded-full bg-muted-foreground/15 w-3/4" />
        <div className="h-2 rounded-full bg-muted-foreground/15 w-1/2" />
        <div className="h-2 rounded-full bg-primary/40 w-5/6" />
        <div className="h-2 rounded-full bg-muted-foreground/15 w-2/3" />
        <div className="h-2 rounded-full bg-muted-foreground/15 w-4/5" />
        <div className="h-2 rounded-full bg-primary/40 w-3/5" />
        <div className="h-2 rounded-full bg-muted-foreground/15 w-3/4" />
        <div className="h-2 rounded-full bg-muted-foreground/15 w-1/3" />
      </div>

      {/* Footer row */}
      <div className="flex items-center justify-between pt-5 mt-5 border-t border-border/60">
        <div className="flex items-center gap-1.5 text-[10px]">
          <CheckCircle2 className="h-3 w-3 text-emerald-500" />
          <span className="text-muted-foreground">5 keywords aligned</span>
        </div>
        <div className="text-[10px] text-muted-foreground">2 fixes left</div>
      </div>

      {/* Floating ATS ring chip */}
      <div className="absolute -top-5 -right-5 hidden md:flex animate-float-slow">
        <div className="glass-card rounded-2xl p-3 shadow-2xl flex flex-col items-center">
          <GradientRing pct={94} label="ats" />
          <p className="text-[9px] text-muted-foreground mt-1">ATS score</p>
        </div>
      </div>

      {/* Floating "improved" chip */}
      <div className="absolute -bottom-4 -left-4 hidden md:flex animate-float">
        <div className="glass-card rounded-full pl-2 pr-3 py-1.5 shadow-xl flex items-center gap-1.5">
          <ArrowUpRight className="h-3 w-3 text-emerald-500" />
          <span className="text-[10px] font-medium">+32 since draft</span>
        </div>
      </div>
    </Frame>
  );
}

export function InterviewMock() {
  return (
    <Frame>
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2.5">
          <div className="h-8 w-8 rounded-lg bg-primary/15 flex items-center justify-center">
            <Mic className="h-4 w-4 text-primary" />
          </div>
          <div>
            <p className="text-xs font-semibold">System Design — Round 3</p>
            <p className="text-[10px] text-muted-foreground">
              Senior PM · 32 min
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 text-[10px]">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-muted-foreground">live</span>
        </div>
      </div>

      {/* Chat */}
      <div className="space-y-3">
        {/* Interviewer */}
        <div className="flex gap-2">
          <div className="h-6 w-6 rounded-full bg-muted shrink-0" />
          <div className="rounded-2xl rounded-tl-sm bg-muted/70 px-3 py-2 max-w-[88%]">
            <p className="text-[11px] leading-snug">
              Walk me through how you'd design a notification system for 50M
              users.
            </p>
          </div>
        </div>

        {/* User answer */}
        <div className="flex gap-2 justify-end">
          <div className="rounded-2xl rounded-tr-sm bg-primary/15 text-foreground px-3 py-2 max-w-[88%]">
            <p className="text-[11px] leading-snug">
              I'd start with constraints — read/write ratio, latency budget, and
              fan-out shape. Then a queue-backed pub/sub with…
            </p>
          </div>
          <div className="h-6 w-6 rounded-full gradient-brand shrink-0" />
        </div>

        {/* Coach feedback card */}
        <div className="rounded-xl border border-border/60 bg-background/60 p-3 mt-3">
          <div className="flex items-center gap-1.5 mb-2">
            <Sparkles className="h-3 w-3 text-primary" />
            <span className="text-[10px] font-semibold">Coach feedback</span>
          </div>
          <ScoreBar label="Clarity" value={92} />
          <ScoreBar label="Structure" value={87} />
          <ScoreBar label="Trade-offs" value={78} />
        </div>
      </div>

      {/* Floating round-complete chip */}
      <div className="absolute -top-4 -right-4 hidden md:flex animate-float-slow">
        <div className="glass-card rounded-full pl-2 pr-3 py-1.5 shadow-xl flex items-center gap-1.5">
          <CheckCircle2 className="h-3 w-3 text-emerald-500" />
          <span className="text-[10px] font-medium">Round complete</span>
        </div>
      </div>
    </Frame>
  );
}

function ScoreBar({ label, value }) {
  return (
    <div className="mb-1.5 last:mb-0">
      <div className="flex justify-between text-[9px] mb-0.5">
        <span className="text-muted-foreground">{label}</span>
        <span className="font-semibold">{value / 10}</span>
      </div>
      <div className="h-1 rounded-full bg-muted overflow-hidden">
        <div
          className="h-full gradient-brand"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}

export function InsightsMock() {
  const bars = [38, 52, 47, 65, 60, 78, 92];
  const skills = ["LangGraph", "Eval Ops", "Vector DBs", "RLHF"];

  return (
    <Frame>
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2.5">
          <div className="h-8 w-8 rounded-lg bg-accent/20 flex items-center justify-center">
            <TrendingUp className="h-4 w-4 text-accent" />
          </div>
          <div>
            <p className="text-xs font-semibold">PM compensation · SF</p>
            <p className="text-[10px] text-muted-foreground">
              Updated 2d ago · 3,142 samples
            </p>
          </div>
        </div>
        <span className="text-[10px] font-semibold text-emerald-500">
          ↑ 6.2% YoY
        </span>
      </div>

      {/* Bar chart */}
      <div className="flex items-end gap-2 h-28 mb-4">
        {bars.map((h, i) => (
          <div key={i} className="flex-1 flex flex-col justify-end">
            <div
              className="rounded-t-md gradient-brand opacity-90"
              style={{ height: `${h}%` }}
            />
          </div>
        ))}
      </div>

      {/* Salary range bar */}
      <div className="mb-3">
        <div className="flex justify-between text-[10px] mb-1.5">
          <span className="text-muted-foreground">Range P25 → P90</span>
          <span className="font-semibold">$128k — $245k</span>
        </div>
        <div className="relative h-1.5 rounded-full bg-muted overflow-hidden">
          <div
            className="absolute h-full gradient-brand opacity-60"
            style={{ left: "12%", right: "8%" }}
          />
          <div
            className="absolute top-1/2 -translate-y-1/2 h-3 w-3 rounded-full bg-background border-2 border-primary shadow-md"
            style={{ left: "calc(48% - 6px)" }}
          />
        </div>
        <div className="flex justify-between text-[9px] mt-1 text-muted-foreground">
          <span>$128k</span>
          <span className="text-foreground font-medium">P50 $184k</span>
          <span>$245k</span>
        </div>
      </div>

      {/* Rising skills */}
      <div className="pt-3 border-t border-border/60">
        <p className="text-[10px] text-muted-foreground mb-2">
          Rising skills this quarter
        </p>
        <div className="flex flex-wrap gap-1.5">
          {skills.map((s) => (
            <span
              key={s}
              className="text-[10px] rounded-full bg-primary/10 text-primary px-2 py-0.5 font-medium"
            >
              {s}
            </span>
          ))}
        </div>
      </div>

      {/* Floating P90 chip */}
      <div className="absolute -bottom-4 -right-4 hidden md:flex animate-float">
        <div className="glass-card rounded-2xl p-3 shadow-xl">
          <p className="text-[9px] text-muted-foreground">P90 · Staff PM</p>
          <p className="text-base font-semibold gradient-text">$245k</p>
        </div>
      </div>
    </Frame>
  );
}
