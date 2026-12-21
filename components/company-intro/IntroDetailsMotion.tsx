"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { useRef, type ReactNode } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function IntroDetailsMotion({ children, className }: { children: ReactNode; className: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const played = useRef(false);

  useGSAP(() => {
    const wrapper = ref.current;
    if (!wrapper || played.current) return;

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(wrapper.querySelectorAll("[data-intro-detail]"), { y: 10, opacity: 0.55 }, {
        y: 0, opacity: 1, duration: 0.6, stagger: 0.055, ease: "power2.out",
        immediateRender: false, clearProps: "transform,opacity",
        scrollTrigger: { trigger: wrapper, start: "clamp(top 88%)", once: true },
        onStart: () => { played.current = true; },
      });
    });
    return () => media.revert();
  }, { scope: ref });

  return <div ref={ref} className={className}>{children}</div>;
}
