"use client";

// Adapted from React Bits Scroll Float (TypeScript), see REACT-BITS-LICENSE.md.
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function ScrollFloat({ text, className }: { text: string; className: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const element = ref.current;
    if (!element) return;

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(element.children, { y: 10 }, {
        y: -12,
        ease: "none",
        stagger: 0.04,
        scrollTrigger: { trigger: element, start: "clamp(top bottom)", end: "bottom top", scrub: true },
      });
    });

    return () => media.revert();
  }, { scope: ref });

  return (
    <div ref={ref} aria-hidden="true" className={className}>
      {Array.from(text, (letter, index) => <span className="inline-block" key={index}>{letter}</span>)}
    </div>
  );
}
