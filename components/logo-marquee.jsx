"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

const logos = [
  { name: "Google", domain: "google.com" },
  { name: "Stripe", domain: "stripe.com" },
  { name: "Airbnb", domain: "airbnb.com" },
  { name: "Notion", domain: "notion.so" },
  { name: "Shopify", domain: "shopify.com" },
  { name: "Meta", domain: "meta.com" },
  { name: "Linear", domain: "linear.app" },
  { name: "Figma", domain: "figma.com" },
  { name: "HubSpot", domain: "hubspot.com" },
  { name: "Vercel", domain: "vercel.com" },
  { name: "Intercom", domain: "intercom.com" },
  { name: "GitHub", domain: "github.com" },
];

export default function LogoMarquee() {
  const trackRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let tween;
    (async () => {
      const { gsap } = await import("gsap");
      const half = track.scrollWidth / 2;
      gsap.set(track, { x: 0 });
      tween = gsap.to(track, {
        x: -half,
        duration: 35,
        ease: "none",
        repeat: -1,
      });
    })();

    return () => {
      if (tween) tween.kill();
    };
  }, []);

  return (
    <div className="relative overflow-hidden">
      <div
        ref={trackRef}
        className="flex gap-12 items-center whitespace-nowrap will-change-transform"
      >
        {[...logos, ...logos].map((logo, i) => (
          <div
            key={i}
            className="flex items-center gap-2.5 shrink-0 opacity-60 hover:opacity-100 transition-opacity grayscale hover:grayscale-0"
          >
            <Image
              src={`https://logo.clearbit.com/${logo.domain}`}
              alt={logo.name}
              width={24}
              height={24}
              className="h-6 w-6 object-contain"
              unoptimized
            />
            <span className="text-lg md:text-xl font-semibold text-muted-foreground">
              {logo.name}
            </span>
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent" />
    </div>
  );
}
