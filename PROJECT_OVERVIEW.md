# SkillSync — Project Overview

> An AI career copilot that turns job hunts into offers.
> Resume builder · Mock interviews · Live market intelligence.

---

## 1. Problem Statement

Job seekers today juggle a dozen disconnected tools to land a single role:

- A **resume builder** that doesn't know what passes ATS filters.
- A **prep platform** that asks generic, role-agnostic questions.
- A **salary site** with stale numbers from years ago.
- A **cover-letter generator** that has never read the job description.

The result: candidates spend weeks guessing at what recruiters want, tailoring
the same resume by hand to ten postings, and walking into interviews unprepared
for the role's actual seniority level. Companies, in turn, get a flood of
poorly-targeted applications.

**SkillSync solves this by collapsing the entire job-search workflow into one
AI-assisted workspace** — grounded in the candidate's own profile, the
industry they're targeting, and live market data refreshed weekly.

---

## 2. Core Features

| # | Feature | What it does |
|---|---------|--------------|
| 1 | **AI Resume Builder** | Markdown-based editor with live preview, ATS-aware "Improve with AI" on Summary, Skills, and every entry description. PDF export. |
| 2 | **Cover Letter Generator** | Generates a tailored, role-specific cover letter from the candidate's profile + a pasted job description. |
| 3 | **Mock Interviews** | 10-question adaptive technical quizzes per industry/skill, scored with AI-generated improvement tips for the questions you missed. |
| 4 | **Industry Insights Dashboard** | Personalized greeting + market outlook, growth rate, demand level, top skills, salary ranges (P25 / P50 / P90), key trends, and recommended skills — refreshed weekly via background cron. |
| 5 | **Onboarding** | One-time profile capture (industry, sub-industry, experience, skills, bio) that powers every downstream AI prompt. |
| 6 | **Auth + Profiles** | Clerk-managed sign-up/sign-in with auto-provisioned Postgres user records on first login. |

---

## 3. Tech Stack

### Frontend

| Layer | Choice | Why |
|------|--------|-----|
| Framework | **Next.js 15** (App Router, React 19, Turbopack) | Server components reduce client JS; Turbopack speeds up dev. |
| Styling | **Tailwind CSS 3.4** + custom HSL CSS variables | Consistent design tokens, dark-mode by class. |
| Components | **shadcn/ui** on **Radix primitives** | Accessible, composable, no vendor lock-in. |
| Icons | **lucide-react** | Tree-shakable SVG set. |
| Forms | **react-hook-form** + **Zod** (`@hookform/resolvers`) | Declarative validation, no controlled-input overhead. |
| Animation | **GSAP** (with ScrollTrigger via dynamic import) | Used for hero timeline, scroll reveal, marquee. |
| 3D | **Three.js** (vanilla, dynamic import, `ssr: false`) | Hero icosahedron + particle field, kept out of initial bundle. |
| Charts | **Recharts** | Salary range bar chart on the dashboard. |
| Markdown | **@uiw/react-md-editor** + **react-markdown** | Resume editor and preview. |
| PDF Export | **html2pdf.js** (lazy-loaded) | One-click PDF from the rendered resume. |
| Toasts | **sonner** | Lightweight notifications. |
| Theme | **next-themes** | System / light / dark. |

### Backend

| Layer | Choice | Why |
|-------|--------|-----|
| Runtime | **Next.js Server Actions** (`"use server"`) | Same-process RPC, no separate API surface needed. |
| Auth | **Clerk** (`@clerk/nextjs` v6) | Hosted UI + server-side `auth()` and `currentUser()`. |
| Database | **PostgreSQL** (Neon serverless) | Production-grade, generous free tier. |
| ORM | **Prisma 6** | Type-safe queries; schema migrations. |
| AI | **Google Gemini** (`@google/generative-ai`) | Free-tier models for resume polish, quiz generation, cover letters, market insights. |
| Background Jobs | **Inngest** | Scheduled cron (`0 0 * * 0`) to refresh industry insights weekly. |

### Tooling

- **ESLint 9** + `eslint-config-next`
- **PostCSS** + `tailwindcss-animate`
- **Prisma CLI** (`postinstall: prisma generate`)

---

## 4. Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                         BROWSER (React 19)                          │
│   - Server components stream HTML                                   │
│   - Client islands: GSAP, Three.js, Recharts, MD editor (lazy)      │
└──────────────────────────────┬──────────────────────────────────────┘
                               │   HTTPS · server actions
                               ▼
┌─────────────────────────────────────────────────────────────────────┐
│                    NEXT.JS 15 (App Router · Edge & Node)            │
│                                                                     │
│  ┌───────────────────┐   ┌───────────────────┐   ┌──────────────┐  │
│  │ Clerk Middleware  │ → │ Route Handlers /  │ → │ Server       │  │
│  │ (auth gate on     │   │ Server Actions    │   │ Components   │  │
│  │  /dashboard, etc) │   │ (`actions/*.js`)  │   │ (RSC)        │  │
│  └───────────────────┘   └─────────┬─────────┘   └──────────────┘  │
│                                    │                                │
└────────────────────────────────────┼────────────────────────────────┘
                                     │
              ┌──────────────────────┼──────────────────────┐
              ▼                      ▼                      ▼
   ┌──────────────────┐   ┌──────────────────┐   ┌──────────────────┐
   │  Clerk           │   │  Prisma Client   │   │  Gemini API      │
   │  (sessions, JWT) │   │  → PostgreSQL    │   │  withGemini()    │
   │                  │   │  (Neon serverless)│   │  fallback chain  │
   └──────────────────┘   └──────────────────┘   └─────────┬────────┘
                                                            │
                                              ┌─────────────┴──────────┐
                                              ▼                        ▼
                                    ┌──────────────────┐   ┌──────────────────┐
                                    │  gemini-2.0-     │   │  Inngest         │
                                    │  flash → 2.5-    │   │  (cron: weekly   │
                                    │  flash-lite →    │   │  refresh of      │
                                    │  2.5-flash → ... │   │  IndustryInsight)│
                                    └──────────────────┘   └──────────────────┘
```

### Request flow — "Improve with AI"

1. User clicks **Improve with AI** in the resume builder client component.
2. Client invokes the `improveWithAI({ current, type })` server action.
3. Server action calls `auth()` → resolves Clerk userId.
4. Prisma fetches the user + their `industryInsight` from Postgres.
5. `buildPrompt()` constructs a type-specific prompt (`summary`, `skills`, or `experience`).
6. `withGemini(runner)` walks the model fallback chain (`gemini-2.0-flash` →
   `gemini-2.5-flash-lite` → ...) until one returns successfully or all are
   exhausted.
7. The improved text streams back; `setValue()` patches the form; toast confirms.

### Request flow — Dashboard load

1. User hits `/dashboard`.
2. `(main)/layout.jsx` runs `checkUser()` (creates DB row on first visit).
3. `dashboard/page.jsx` runs `getUserOnboardingStatus()` → redirect to
   `/onboarding` if industry is null.
4. `getIndustryInsights()` returns cached `IndustryInsight` if present;
   otherwise calls Gemini once and persists the row for the whole industry
   (shared across users).
5. `currentUser()` + `db.user.findUnique()` resolve the greeting name.
6. RSC streams the dashboard HTML with personalized greeting and metrics.
7. The Inngest cron job (`generateIndustryInsights`, Sundays at 00:00 UTC)
   walks every `IndustryInsight` row and refreshes it.

---

## 5. Data Model (Prisma)

```
User ────┬── Resume          (1-to-1, markdown content)
         ├── CoverLetter[]   (per company application)
         ├── Assessment[]    (mock-interview attempts + scores)
         └── IndustryInsight (FK on industry slug; many users share one row)

IndustryInsight
   - salaryRanges: Json[]       (role / min / max / median / location)
   - growthRate, demandLevel
   - topSkills[], recommendedSkills[]
   - marketOutlook, keyTrends[]
   - lastUpdated, nextUpdate
```

Industry insights are **shared** across users in the same industry. This keeps
Gemini calls O(industries) instead of O(users), and is the reason a single
cron job can keep the entire dashboard fresh.

---

## 6. How the AI Layer Works

All Gemini calls flow through `lib/gemini.js`:

```js
withGemini(async (model) => {
  const result = await model.generateContent(prompt);
  return result.response.text().trim();
});
```

`withGemini()`:

1. Reads the model chain from `GEMINI_MODELS` env var (or uses defaults).
2. Tries each model in order.
3. If a call throws an error matching `503 / 429 / overloaded / quota / rate
   limit / high demand / unavailable`, it falls through to the next model.
4. If all models are exhausted, it surfaces a clear error naming every model
   tried.

**Default fallback chain** (free-tier safe):

```
gemini-2.0-flash         ← reliable, high RPM
gemini-2.5-flash-lite    ← fast + smart, low throttling
gemini-2.5-flash         ← smartest, often overloaded
gemini-2.0-flash-lite    ← extreme quota, last resort
```

Override in `.env`:

```bash
GEMINI_MODELS=gemini-2.0-flash,gemini-2.5-flash-lite
# or:
GEMINI_MODEL=gemini-2.0-flash   # single model, no fallback
```

---

## 7. Performance Notes

- **Landing page**: 14 kB / 132 kB First Load JS (App Router code-split).
- **Three.js & GSAP** are dynamically imported, kept out of the critical path.
- **`checkUser()`** runs in `(main)/layout.jsx` — landing page makes zero DB
  calls (warm TTFB ~35 ms locally).
- **Recharts** & **html2pdf.js** are lazy on the dashboard / resume routes.
- **`prefers-reduced-motion`** disables all CSS animations.

---

## 8. Limitations

| Area | Limitation |
|------|------------|
| AI accuracy | Gemini occasionally hallucinates salary numbers or rare framework names. Insights row is cached for a week, so any error sticks until the next cron tick. |
| Free tier | Free Gemini quotas are per-key per-minute; very high simultaneous load can exhaust the entire fallback chain. |
| Single resume | Schema enforces one `Resume` per user (`@unique` on `userId`). No version history or multi-variant resumes yet. |
| ATS scoring | The "ATS score" shown in the landing mock is illustrative; the production builder ships keyword alignment heuristics, not a true ATS simulator. |
| Quiz scope | Mock interviews are MCQ-only — no whiteboard / system-design free-form mode. |
| Cover letter | Tailored to a single job description; no campaign mode for batch applications. |
| Industry granularity | Industries are a flat slug (`tech-software-development`). No nested taxonomy or geo-segmentation in the data model. |
| i18n | English only. |
| Mobile | Layouts are responsive but the markdown editor and chart UX are best on ≥ md screens. |

---

## 9. Future Scope

### Near-term (next few sprints)

- **Resume version history** — drop the `@unique` constraint on `Resume.userId`,
  add a `version` int + `label` so users can A/B test resumes per role.
- **Job-description targeting in resume builder** — paste a JD, get bullet-level
  rewrites that align to it (not just generic polish).
- **Real ATS scoring** — integrate an open-source ATS parser (e.g. PyResparser
  via a Python micro-service) and surface a true score with explanations.
- **Behavioral interview mode** — STAR-format free-text answers graded on
  clarity, structure, and signal (replaces the MCQ-only flow).
- **Multi-LLM router** — let users plug in OpenAI / Anthropic keys; route by
  task (cover letters → Claude, quiz JSON → Gemini, etc.).

### Medium-term

- **Job board integration** — scrape or pull (via official APIs where possible)
  Greenhouse / Lever / Workday postings; one-click "tailor my resume to this".
- **LinkedIn import** — onboarding via OAuth + profile parsing.
- **Calendly-style mock-interview scheduling** with peer-to-peer matching.
- **Browser extension** — autofill applications with the active resume +
  generate cover letters in-place.
- **Recruiter side** — invite-only company portal: post a JD, get a ranked,
  consenting candidate shortlist from the SkillSync user base.

### Long-term

- **Team/Org plan** — career-mobility analytics for L&D teams (skill gaps,
  internal-mobility heatmaps, cohort progression).
- **Live skill-market index** — public read-only dashboards (think Levels.fyi
  meets Stack Overflow trends), monetized via a data API.
- **Voice-mode mock interviews** — real-time spoken interview with a
  Gemini Live audio model; transcript + scoring after each round.
- **Localization** — i18n + region-specific salary data + locale-aware
  resume templates (US / EU / India / SEA conventions).

---

## 10. Likely Technical Questions (and Answers)

### Architecture

**Q: Why server actions instead of a separate REST/GraphQL API?**
A: All clients are first-party (the SkillSync web app). Server actions give
us type-safe RPC with zero serialization boilerplate, automatic CSRF
protection, and they piggyback on Clerk's session cookie — no token plumbing.
If we ever ship a mobile app or open a partner API, we add a `/api/` route
that calls the same action functions.

**Q: Why share `IndustryInsight` rows across users?**
A: The data is industry-level, not user-level. Sharing makes Gemini calls
O(industries) instead of O(users), keeps the cron job cheap, and means
two PMs in tech see identical (and consistent) market data.

**Q: How do you handle Gemini being down or rate-limited?**
A: Every call goes through `withGemini()`, which walks a configurable model
fallback chain and only surfaces an error after exhausting all models. This
turned a hard failure into a soft degradation — peak-hour 503s on
`gemini-2.5-flash` now silently fall back to `gemini-2.0-flash`.

**Q: Why Inngest instead of a Vercel cron + queue?**
A: Inngest gives us durable retries, a visual run history, and step-level
parallelism for free. Vercel cron would still need us to build the retry
ledger ourselves.

**Q: How do you avoid hammering the DB on the landing page?**
A: `checkUser()` (the user-provisioning call) lives in `(main)/layout.jsx`
only — the marketing route group has no layout DB calls. Warm TTFB is
~35 ms locally.

### Frontend

**Q: Why GSAP over Framer Motion?**
A: GSAP's timeline + ScrollTrigger model is more expressive for the staggered
hero sequence, and we already needed it for the marquee. We dynamically
import it so it doesn't ship to users who never scroll past the fold.

**Q: Why Three.js instead of `@react-three/fiber`?**
A: We use one decorative scene with a static set of objects. R3F adds ~40 kB
of reconciler code; a hand-written Three.js mount is smaller and easier to
dispose cleanly.

**Q: Why Tailwind + HSL CSS variables instead of CSS-in-JS?**
A: Tailwind keeps the bundle small (no runtime), HSL variables let us swap
the entire palette by re-defining four `--primary`/`--accent` tokens, and
shadcn/ui ships with this exact convention.

**Q: How is the resume Markdown preview kept in sync with the form?**
A: `react-hook-form`'s `watch()` returns the live form values; a `useEffect`
re-stringifies them into Markdown on every change. The Markdown editor is
controlled by that string, so editing the form updates the preview and vice
versa (with a one-way warning when the user diverges in the markdown view).

**Q: How does PDF export work without a server?**
A: `html2pdf.js` is dynamically imported on click, snapshots the rendered
preview DOM into a canvas via `html2canvas`, and pipes that into `jsPDF`.
Zero server round-trips, zero PDF dependencies in the initial bundle.

### Backend

**Q: How is auth enforced on server actions?**
A: Every action begins with `const { userId } = await auth();` and throws
if it's null. Middleware (`middleware.js`) additionally redirects
unauthenticated browser navigation away from `/dashboard`, `/resume`, etc.

**Q: What happens on first login?**
A: Clerk's session cookie is set; the next route hit by the user runs
through `(main)/layout.jsx` → `checkUser()` → Prisma `upsert` provisions
a `User` row keyed by `clerkUserId`.

**Q: How do you parse Gemini's JSON responses?**
A: `parseJsonObject()` strips ```` ```json ```` fences, tries `JSON.parse`,
then falls back to slicing between the first `{` and the last `}`. We never
trust the model to return clean JSON — the parser is defensive by design.

**Q: How are quiz "improvement tips" generated?**
A: After scoring, we collect every wrong question + the user's answer + the
correct answer, hand all of them to Gemini in a single prompt, and ask for
one short, encouraging tip framed around what to learn next — never a
recap of the mistakes.

### Database / Data

**Q: Why one `Resume` per user?**
A: Current scope: a single living resume the user iterates on. Multi-resume
is in the future-scope list and only needs dropping the `@unique` on
`Resume.userId` plus a UI list view.

**Q: How do you schedule the next industry-insight refresh?**
A: On creation we set `nextUpdate = now + 7 days`. The Inngest cron runs
weekly, walks every row, regenerates with Gemini, and updates `lastUpdated`
+ `nextUpdate` in a single transaction.

**Q: Why store `salaryRanges` as `Json[]` instead of a relational table?**
A: The schema is heterogeneous per industry (some rows include `location`,
some don't), it's read-only from the dashboard, and we never query into it.
Embedded JSON beats five joins for this access pattern.

### Security & Ops

**Q: Where do API keys live?**
A: `.env` (gitignored). Server-only keys (`GEMINI_API_KEY`, `CLERK_SECRET_KEY`,
`DATABASE_URL`) never reach the client; only `NEXT_PUBLIC_*` keys are
inlined.

**Q: How do you prevent prompt-injection from a user's resume content?**
A: Improvement prompts wrap user content in `"""…"""` delimiters and ask
for "plain text — no commentary". User content never overrides the system
instruction. (Defense-in-depth: we don't auto-execute or persist anything
the model returns beyond the field it was asked to improve.)

**Q: Rate limiting?**
A: Today we lean on Clerk's per-session limits and Gemini's per-key quota.
Adding a Redis-backed sliding window per user is on the future-scope list.

---

## 11. Local Setup (TL;DR)

```bash
git clone <repo>
cd SkillSync
cp .env.example .env       # fill in DATABASE_URL, Clerk keys, GEMINI_API_KEY
npm install
npx prisma migrate dev     # provision schema
npm run dev                # → http://localhost:3000
```

See [.env.example](.env.example) for the full list of env vars and the
recommended free-tier Gemini fallback chain.
