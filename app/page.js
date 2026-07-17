import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Quote,
  Sparkles,
  TrendingUp,
  Target,
} from "lucide-react";
import HeroSection from "@/components/hero";
import Reveal from "@/components/reveal";
import LogoMarquee from "@/components/logo-marquee";
import {
  ResumeMock,
  InterviewMock,
  InsightsMock,
} from "@/components/showcase-mockups";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { features } from "@/data/features";
import { testimonial } from "@/data/testimonial";
import { faqs } from "@/data/faqs";
import { howItWorks } from "@/data/howItWorks";

const pricing = [
  {
    name: "Starter",
    price: "$0",
    cadence: "forever",
    description: "Everything to land the next interview.",
    features: [
      "ATS resume builder",
      "3 cover letters / month",
      "10 mock questions / week",
      "Basic insights",
    ],
    cta: "Start free",
  },
  {
    name: "Pro",
    price: "$19",
    cadence: "per month",
    description: "For professionals on the market.",
    features: [
      "Unlimited resumes & letters",
      "Unlimited mock interviews",
      "Weekly market reports",
      "Priority AI models",
      "Senior recruiter reviews",
    ],
    cta: "Start 14-day trial",
    highlighted: true,
  },
  {
    name: "Teams",
    price: "Custom",
    cadence: "org-wide",
    description: "Career mobility at scale.",
    features: [
      "Everything in Pro",
      "Cohort analytics",
      "SSO + SCIM",
      "Success manager",
      "Custom data pipelines",
    ],
    cta: "Talk to sales",
  },
];

export default function LandingPage() {
  return (
    <div className="relative">
      <HeroSection />

      {/* Logo cloud */}
      <section className="w-full py-10 border-y border-border/60 bg-background/60 backdrop-blur">
        <div className="container mx-auto px-4 md:px-6">
          <p className="text-center text-xs uppercase tracking-[0.22em] text-muted-foreground mb-6">
            Trusted by professionals hired at
          </p>
          <LogoMarquee />
        </div>
      </section>

      {/* Features */}
      <section id="features" className="w-full py-28 md:py-36">
        <div className="container mx-auto px-4 md:px-6">
          <Reveal className="max-w-2xl mx-auto text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-balance">
              One workspace. <span className="gradient-text">Every career move.</span>
            </h2>
            <p className="mt-4 text-lg text-muted-foreground text-balance">
              Six surfaces, one copilot. Grounded in live market data.
            </p>
          </Reveal>

          <Reveal
            selector="[data-feature]"
            stagger={0.08}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {features.map((feature, index) => (
              <Card
                key={index}
                data-feature
                className="group relative overflow-hidden border-border/60 bg-card/40 backdrop-blur hover:border-primary/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10"
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${feature.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                />
                <CardContent className="p-7 relative">
                  <div className="inline-flex items-center justify-center h-11 w-11 rounded-xl bg-primary/10 text-primary mb-5 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Product showcase */}
      <section className="w-full py-28 md:py-36 bg-muted/20 border-y border-border/60">
        <div className="container mx-auto px-4 md:px-6 space-y-28">
          <ShowcaseRow
            badge={{ icon: Target, label: "Resume Studio" }}
            title="Resumes that beat the bots — and the bar."
            body="Real-time ATS scoring, keyword alignment, and recruiter-grade bullet rewrites. Export to PDF in one click."
            bullets={[
              "Live ATS score with actionable fixes",
              "Markdown editor, instant preview",
              "Role-specific impact bullets",
            ]}
            cta={{ label: "Open the studio", href: "/resume" }}
            mock={<ResumeMock />}
          />
          <ShowcaseRow
            reverse
            badge={{ icon: Sparkles, label: "Mock Interviews" }}
            title="Rehearse until the real thing feels routine."
            body="Adaptive rounds that escalate like a real interviewer. Every answer scored on clarity, structure, and signal."
            bullets={[
              "50+ industries, every seniority level",
              "Follow-ups that adapt to your answer",
              "Performance analytics you can act on",
            ]}
            cta={{ label: "Start a mock round", href: "/interview" }}
            mock={<InterviewMock />}
          />
          <ShowcaseRow
            badge={{ icon: TrendingUp, label: "Market Intelligence" }}
            title="Read the market before it moves."
            body="Weekly-refreshed salary bands, demand curves, and skill signals across 50+ industries."
            bullets={[
              "P25–P90 salary ranges by role & city",
              "Rising skills with hiring velocity",
              "Growth outlook with confidence bands",
            ]}
            cta={{ label: "View live insights", href: "/dashboard" }}
            mock={<InsightsMock />}
          />
        </div>
      </section>

      {/* Stats */}
      <section className="w-full py-20 md:py-28">
        <div className="container mx-auto px-4 md:px-6">
          <Reveal>
            <div className="rounded-3xl gradient-brand p-10 md:p-14 relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.25),_transparent_50%)]" />
              <div className="relative grid grid-cols-2 md:grid-cols-4 gap-8 text-white">
                {[
                  { n: "50+", l: "Industries" },
                  { n: "1,000+", l: "Questions" },
                  { n: "94%", l: "ATS uplift" },
                  { n: "24/7", l: "AI copilot" },
                ].map((s) => (
                  <div key={s.l} className="text-center">
                    <p className="text-4xl md:text-5xl font-semibold tracking-tight">
                      {s.n}
                    </p>
                    <p className="text-sm md:text-base text-white/80 mt-1">
                      {s.l}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="w-full py-28 md:py-36">
        <div className="container mx-auto px-4 md:px-6">
          <Reveal className="max-w-2xl mx-auto text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-balance">
              Sign-up to signed offer.
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Four steps. Most users land the first interview in under three
              weeks.
            </p>
          </Reveal>

          <Reveal
            selector="[data-step]"
            stagger={0.1}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative"
          >
            <div className="hidden lg:block absolute top-6 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-border to-transparent" />
            {howItWorks.map((item, i) => (
              <div
                key={i}
                data-step
                className="relative bg-card/40 backdrop-blur border border-border/60 rounded-2xl p-6 hover:border-primary/40 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10 transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-xs font-mono text-muted-foreground">
                    {item.step}
                  </span>
                  <div className="h-px flex-1 bg-border" />
                </div>
                <div className="inline-flex items-center justify-center h-11 w-11 rounded-xl bg-primary/10 text-primary mb-4">
                  {item.icon}
                </div>
                <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Testimonials */}
      <section className="w-full py-28 md:py-36 bg-muted/20 border-y border-border/60">
        <div className="container mx-auto px-4 md:px-6">
          <Reveal className="max-w-2xl mx-auto text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-balance">
              50,000+ professionals. <span className="gradient-text">Countless offers.</span>
            </h2>
          </Reveal>

          <Reveal
            selector="[data-t]"
            stagger={0.08}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {testimonial.map((t, index) => (
              <Card
                key={index}
                data-t
                className="bg-card/60 backdrop-blur border-border/60 hover:border-primary/40 hover:-translate-y-1 transition-all duration-300"
              >
                <CardContent className="p-6">
                  <Quote className="h-6 w-6 text-primary/60 mb-4" />
                  <p className="text-sm leading-relaxed mb-6">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="flex items-center gap-3 pt-4 border-t border-border/60">
                    <Image
                      width={40}
                      height={40}
                      src={t.image}
                      alt={t.author}
                      className="rounded-full object-cover h-10 w-10"
                      loading="lazy"
                    />
                    <div>
                      <p className="font-semibold text-sm">{t.author}</p>
                      <p className="text-xs text-muted-foreground">
                        {t.role} · {t.company}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="w-full py-28 md:py-36">
        <div className="container mx-auto px-4 md:px-6">
          <Reveal className="max-w-2xl mx-auto text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-balance">
              Pricing that grows with you.
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Free forever. Upgrade when you're ready.
            </p>
          </Reveal>

          <Reveal
            selector="[data-tier]"
            stagger={0.1}
            className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl mx-auto"
          >
            {pricing.map((tier) => (
              <Card
                key={tier.name}
                data-tier
                className={
                  tier.highlighted
                    ? "relative border-primary/60 bg-card shadow-xl shadow-primary/10 md:-translate-y-4 hover:-translate-y-5 transition-transform duration-300"
                    : "border-border/60 bg-card/40 backdrop-blur hover:-translate-y-1 transition-transform duration-300"
                }
              >
                {tier.highlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full gradient-brand text-white text-xs font-semibold px-3 py-1">
                    Most popular
                  </div>
                )}
                <CardContent className="p-8">
                  <h3 className="text-lg font-semibold mb-1">{tier.name}</h3>
                  <p className="text-sm text-muted-foreground mb-6">
                    {tier.description}
                  </p>
                  <div className="flex items-baseline gap-2 mb-6">
                    <span className="text-4xl font-semibold tracking-tight">
                      {tier.price}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      {tier.cadence}
                    </span>
                  </div>
                  <Link href="/dashboard">
                    <Button
                      className={
                        tier.highlighted
                          ? "w-full gradient-brand text-white border-0 glow-primary"
                          : "w-full"
                      }
                      variant={tier.highlighted ? "default" : "outline"}
                    >
                      {tier.cta}
                    </Button>
                  </Link>
                  <ul className="mt-6 space-y-3">
                    {tier.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm">
                        <Check className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section
        id="faq"
        className="w-full py-28 md:py-36 bg-muted/20 border-y border-border/60"
      >
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-[1fr_1.5fr] gap-12 max-w-6xl mx-auto">
            <Reveal>
              <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-balance mb-4">
                Questions, answered.
              </h2>
              <p className="text-muted-foreground mb-6">
                Can't find what you're looking for? We reply within a business
                day.
              </p>
              <Link href="/dashboard">
                <Button variant="outline">Talk to the team</Button>
              </Link>
            </Reveal>
            <Reveal>
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, index) => (
                  <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger className="text-left text-base">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground leading-relaxed">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="w-full py-28 md:py-36">
        <div className="container mx-auto px-4 md:px-6">
          <Reveal>
            <div className="relative rounded-3xl overflow-hidden">
              <div className="absolute inset-0 gradient-brand" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,_rgba(255,255,255,0.3),_transparent_60%)]" />
              <div className="relative p-10 md:p-20 text-center text-white">
                <h2 className="text-4xl md:text-6xl font-semibold tracking-tight text-balance mb-4">
                  Your next role is waiting.
                </h2>
                <p className="max-w-xl mx-auto text-white/85 text-lg md:text-xl mb-8">
                  Join 50,000+ professionals turning job hunts into offers.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                  <Link href="/dashboard">
                    <Button
                      size="lg"
                      variant="secondary"
                      className="h-12 px-8 text-base font-semibold"
                    >
                      Start free <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                  <Link href="#pricing">
                    <Button
                      size="lg"
                      variant="outline"
                      className="h-12 px-8 text-base bg-transparent text-white border-white/40 hover:bg-white/10 hover:text-white"
                    >
                      Compare plans
                    </Button>
                  </Link>
                </div>
                <p className="mt-6 text-xs text-white/70">
                  Free forever · No credit card · Cancel anytime
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

function ShowcaseRow({ badge, title, body, bullets, cta, mock, reverse }) {
  const Icon = badge.icon;

  return (
    <Reveal>
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div className={reverse ? "lg:order-2" : ""}>
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 text-primary px-3 py-1 text-xs font-medium mb-4">
            <Icon className="h-3.5 w-3.5" />
            {badge.label}
          </div>
          <h3 className="text-3xl md:text-4xl font-semibold tracking-tight mb-4 text-balance">
            {title}
          </h3>
          <p className="text-muted-foreground text-lg mb-6">{body}</p>
          <ul className="space-y-3 mb-8">
            {bullets.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                <span className="text-sm">{item}</span>
              </li>
            ))}
          </ul>
          <Link href={cta.href}>
            <Button variant="outline" className="gap-2 group">
              {cta.label}{" "}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Button>
          </Link>
        </div>
        <div className={reverse ? "lg:order-1" : ""}>{mock}</div>
      </div>
    </Reveal>
  );
}
