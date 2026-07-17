"use client";

import { useEffect, useRef } from "react";

export default function Reveal({
  children,
  as: Tag = "div",
  className = "",
  y = 24,
  delay = 0,
  duration = 0.9,
  stagger = 0,
  selector,
  once = true,
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let ctx;
    let gsap, ScrollTrigger;

    (async () => {
      const mod = await import("gsap");
      const stMod = await import("gsap/ScrollTrigger");
      gsap = mod.gsap || mod.default;
      ScrollTrigger = stMod.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);

      const targets = selector
        ? el.querySelectorAll(selector)
        : el;

      ctx = gsap.context(() => {
        gsap.fromTo(
          targets,
          { opacity: 0, y },
          {
            opacity: 1,
            y: 0,
            duration,
            delay,
            ease: "power3.out",
            stagger: stagger || 0,
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              toggleActions: once
                ? "play none none none"
                : "play none none reverse",
            },
          }
        );
      }, el);
    })();

    return () => {
      if (ctx) ctx.revert();
    };
  }, [y, delay, duration, stagger, selector, once]);

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
