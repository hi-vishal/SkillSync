"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, Sparkles, Star } from "lucide-react";

const ThreeScene = dynamic(() => import("./three-scene"), { ssr: false });

const HeroSection = () => {
  const rootRef = useRef(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    let ctx;
    (async () => {
      const { gsap } = await import("gsap");
      ctx = gsap.context(() => {
        const tl = gsap.timeline({
          defaults: { ease: "power3.out", duration: 0.9 },
        });
        tl.from(".hero-pill", { y: 14, opacity: 0 })
          .from(".hero-title > span, .hero-title > br", { y: 30, opacity: 0, stagger: 0.08 }, "-=0.55")
          .from(".hero-sub", { y: 14, opacity: 0 }, "-=0.5")
          .from(".hero-cta", { y: 14, opacity: 0, stagger: 0.08 }, "-=0.5")
          .from(".hero-trust > *", { y: 10, opacity: 0, stagger: 0.06 }, "-=0.5")
          .from(".hero-canvas", { opacity: 0, scale: 0.92, duration: 1.2 }, "-=1");
      }, el);
    })();

    return () => {
      if (ctx) ctx.revert();
    };
  }, []);

  return (
    <section
      ref={rootRef}
      className="relative w-full min-h-[92vh] pt-28 md:pt-32 pb-16 overflow-hidden flex items-center"
    >
      {/* 3D Scene — background */}
      <div className="hero-canvas absolute inset-0 -z-0">
        <ThreeScene className="absolute inset-0" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/0 via-background/30 to-background" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto space-y-7">
          <Link
            href="#features"
            className="hero-pill group inline-flex items-center gap-2 rounded-full border border-border/80 bg-background/70 backdrop-blur px-4 py-1.5 text-xs md:text-sm"
          >
            <span className="flex items-center gap-1 rounded-full bg-primary/15 text-primary px-2 py-0.5 font-medium">
              <Sparkles className="h-3 w-3" /> New
            </span>
            <span className="text-muted-foreground">
              Mock Interviews 2.0 — adaptive, scored, real
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
          </Link>

          <h1 className="hero-title text-balance text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.02]">
            <span className="block">Your career,</span>
            <span className="block gradient-text">synced with AI.</span>
          </h1>

          <p className="hero-sub max-w-xl text-base md:text-lg text-muted-foreground text-balance">
            The AI career workspace for ambitious professionals. Resumes,
            interviews, and market intel — one minimal surface.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-3">
            <Link href="/dashboard" className="hero-cta">
              <Button
                size="lg"
                className="h-12 px-7 text-base gradient-brand text-white border-0 glow-primary hover:opacity-95 transition-transform hover:-translate-y-0.5"
              >
                Start free
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="#how-it-works" className="hero-cta">
              <Button
                size="lg"
                variant="outline"
                className="h-12 px-7 text-base backdrop-blur bg-background/50"
              >
                See how it works
              </Button>
            </Link>
          </div>

          <div className="hero-trust flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-2 text-sm text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-amber-400 text-amber-400"
                  />
                ))}
              </div>
              <span className="font-medium text-foreground">4.9</span>
              <span>· 2,400+ reviews</span>
            </div>
            <div className="hidden sm:block h-4 w-px bg-border" />
            <span>
              <span className="font-medium text-foreground">50,000+</span>{" "}
              professionals
            </span>
            <div className="hidden sm:block h-4 w-px bg-border" />
            <span>SOC 2 aligned</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
