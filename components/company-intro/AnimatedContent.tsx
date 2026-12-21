"use client";

// Adapted from React Bits Animated Content (TypeScript), see REACT-BITS-LICENSE.md.
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { useRef, type ReactNode } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function AnimatedContent({ children, className }: { children: ReactNode; className: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const played = useRef(false);

  useGSAP(() => {
    const element = ref.current;
    if (!element || played.current) return;

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const timeline = gsap.timeline({
        paused: true,
        onStart: () => { played.current = true; },
      });
      timeline.fromTo(element, { x: -24, opacity: 0.55 }, {
        x: 0, opacity: 1, duration: 0.72, ease: "power3.out", immediateRender: false, clearProps: "transform,opacity",
      });

      ScrollTrigger.create({
        trigger: element,
        start: "clamp(top 88%)",
        once: true,
        onEnter: () => { if (!played.current) timeline.play(); },
      });
    });

    return () => media.revert();
  }, { scope: ref });

  return <div ref={ref} className={className}>{children}</div>;
}
