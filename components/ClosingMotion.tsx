"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { type ReactNode, useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function ClosingMotion({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const root = scope.current;
    if (!root) return;
    const heading = root.querySelector("[data-contact-heading]");
    const watermark = root.querySelector("[data-contact-watermark]");
    const columns = root.querySelectorAll("[data-footer-column]");
    const brand = root.querySelector("[data-footer-brand]");
    const media = gsap.matchMedia(root);

    media.add("(prefers-reduced-motion: no-preference)", () => {
      if (watermark) {
        gsap.fromTo(watermark, { y: -16 }, {
          y: 16,
          ease: "none",
          scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: 1 },
        });
      }

      if (heading) {
        gsap.from(heading, {
          yPercent: 105,
          duration: 0.8,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: { trigger: heading.parentElement, start: "clamp(top 90%)", once: true },
        });
      }

      const columnEntrance = columns.length ? gsap.from(columns, {
        y: 18,
        opacity: 0,
        duration: 0.65,
        stagger: 0.09,
        ease: "power3.out",
        clearProps: "opacity,transform",
        scrollTrigger: { trigger: columns[0], start: "clamp(top 92%)", once: true },
      }) : undefined;

      if (brand) {
        gsap.from(brand, {
          yPercent: 75,
          duration: 0.9,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: { trigger: brand.parentElement, start: "clamp(top 96%)", once: true },
        });
      }

      const revealColumns = () => columnEntrance?.progress(1);
      root.addEventListener("focusin", revealColumns);
      return () => root.removeEventListener("focusin", revealColumns);
    });

    media.add("(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)", () => {
      const cleanup = Array.from(root.querySelectorAll<HTMLElement>("[data-magnet]"), (area) => {
        const link = area.firstElementChild;
        const moveX = gsap.quickTo(link, "x", { duration: 0.35, ease: "power3.out" });
        const moveY = gsap.quickTo(link, "y", { duration: 0.35, ease: "power3.out" });

        function move(event: PointerEvent) {
          const bounds = area.getBoundingClientRect();
          moveX((event.clientX - bounds.left - bounds.width / 2) * 0.12);
          moveY((event.clientY - bounds.top - bounds.height / 2) * 0.2);
        }

        function reset() {
          moveX(0);
          moveY(0);
        }

        area.addEventListener("pointermove", move);
        area.addEventListener("pointerleave", reset);
        return () => {
          area.removeEventListener("pointermove", move);
          area.removeEventListener("pointerleave", reset);
        };
      });
      return () => cleanup.forEach((remove) => remove());
    });

    return () => media.revert();
  }, { scope });

  return <div ref={scope}>{children}</div>;
}
