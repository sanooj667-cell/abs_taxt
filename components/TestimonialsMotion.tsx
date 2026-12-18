"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { type ReactNode, useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function TestimonialsMotion({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const wrapper = scope.current;
      if (!wrapper) return;

      const watermark = wrapper.querySelector("[data-bg-text]");
      const line = wrapper.querySelector("[data-testimonials-line]");
      const title = wrapper.querySelector("[data-testimonials-title]");
      const subtitle = wrapper.querySelector("[data-testimonials-subtitle]");
      const cards = Array.from(wrapper.querySelectorAll("[data-testimonial-visible]"));
      const controls = wrapper.querySelector("[data-testimonials-controls]");
      const media = gsap.matchMedia(wrapper);

      media.add("(prefers-reduced-motion: no-preference)", () => {
        if (watermark) {
          gsap.fromTo(
            watermark,
            { x: -32 },
            {
              x: 32,
              ease: "none",
              scrollTrigger: {
                trigger: wrapper,
                start: "top bottom",
                end: "bottom top",
                scrub: 1,
              },
            },
          );
        }

        const timeline = gsap.timeline({
          defaults: { ease: "power3.out", clearProps: "opacity,transform" },
          scrollTrigger: { trigger: wrapper, start: "clamp(top 86%)", once: true },
        });

        if (line) timeline.from(line, { scaleX: 0, duration: 0.45 });
        if (title) timeline.from(title, { yPercent: 108, duration: 0.75 }, 0.06);
        if (subtitle) timeline.from(subtitle, { y: 12, opacity: 0, duration: 0.55 }, 0.16);
        if (cards.length) {
          timeline.from(cards, { y: 24, opacity: 0, duration: 0.65, stagger: 0.1 }, 0.22);
        }
        if (controls) {
          timeline.from(controls, { y: 12, opacity: 0, duration: 0.5 }, "-=0.3");
        }

        function revealOnFocus(event: FocusEvent) {
          if (!(event.target instanceof Element)) return;
          if (wrapper?.contains(event.target)) {
            timeline.progress(1);
          }
        }

        wrapper?.addEventListener("focusin", revealOnFocus, { once: true });
        return () => wrapper?.removeEventListener("focusin", revealOnFocus);
      });

      return () => media.revert();
    },
    { scope },
  );

  return (
    <div ref={scope} className="relative">
      {children}
    </div>
  );
}
