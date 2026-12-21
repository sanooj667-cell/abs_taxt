"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { useRef, type ReactNode } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function ContactMotion({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.timeline({ defaults: { ease: "power3.out", clearProps: "transform,opacity" } })
        .from("[data-contact-heading]", { yPercent: 110, duration: 0.7, stagger: 0.09 })
        .from("[data-contact-option]", { y: 12, opacity: 0, duration: 0.42, stagger: 0.07 }, "-=0.28");
      gsap.to("[data-contact-watermark]", {
        y: 30,
        ease: "none",
        scrollTrigger: { trigger: "[data-contact-hero]", start: "clamp(top top)", end: "bottom top", scrub: true },
      });

      for (const group of gsap.utils.toArray<HTMLElement>("[data-contact-group]")) {
        gsap.from(group.querySelectorAll("[data-contact-reveal]"), {
          y: 18, opacity: 0.4, duration: 0.55, stagger: 0.09, ease: "power2.out", clearProps: "transform,opacity",
          scrollTrigger: { trigger: group, start: "top 85%", once: true },
        });
      }
    });
    return () => media.revert();
  }, { scope });

  return <div ref={scope}>{children}</div>;
}
