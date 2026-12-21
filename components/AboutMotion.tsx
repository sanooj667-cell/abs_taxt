"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { type ReactNode, useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function AboutMotion({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;

      const media = gsap.matchMedia(root);

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const heroLine = root.querySelector("[data-about-hero-line]");
        const heroEyebrow = root.querySelector("[data-about-hero-eyebrow]");
        const heroMasks = Array.from(root.querySelectorAll("[data-about-hero-mask]"));
        const heroFades = Array.from(root.querySelectorAll("[data-about-hero-fade]"));

        const heroTl = gsap.timeline({
          defaults: { ease: "power3.out", clearProps: "opacity,transform" },
        });

        if (heroLine) heroTl.from(heroLine, { scaleX: 0, duration: 0.45 });
        if (heroEyebrow) heroTl.from(heroEyebrow, { opacity: 0, x: -8, duration: 0.45 }, 0.05);
        if (heroMasks.length) {
          heroTl.from(heroMasks, { yPercent: 108, duration: 0.8, stagger: 0.09 }, 0.1);
        }
        if (heroFades.length) {
          heroTl.from(heroFades, { y: 16, opacity: 0, duration: 0.65, stagger: 0.1 }, 0.34);
        }
        const watermarks = Array.from(
          root.querySelectorAll("[data-about-watermark], [data-about-number]"),
        );
        watermarks.forEach((mark) => {
          const section = mark.closest("section") ?? mark.parentElement;
          if (!section) return;
          gsap.to(mark, {
            y: 24,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "clamp(top bottom)",
              end: "bottom top",
              scrub: 1.1,
            },
          });
        });

        const parallaxImages = Array.from(root.querySelectorAll("[data-about-parallax-image]"));
        parallaxImages.forEach((img) => {
          const container = img.parentElement;
          if (!container) return;
          gsap.fromTo(
            img,
            { yPercent: -2.5 },
            {
              yPercent: 2.5,
              ease: "none",
              scrollTrigger: {
                trigger: container,
                start: "top bottom",
                end: "bottom top",
                scrub: 1,
              },
            },
          );
        });

        const sections = Array.from(root.querySelectorAll("[data-about-section]"));
        const timelines = new Map<Element, gsap.core.Timeline>();

        sections.forEach((section) => {
          const line = section.querySelector("[data-about-line]");
          const masks = Array.from(section.querySelectorAll("[data-about-mask]"));
          const staggers = Array.from(section.querySelectorAll("[data-about-stagger]"));
          const tl = gsap.timeline({
            defaults: {
              ease: "power3.out",
              clearProps: "opacity,transform",
              immediateRender: false,
            },
            scrollTrigger: { trigger: section, start: "clamp(top 86%)", once: true },
          });

          if (line) tl.from(line, { scaleX: 0, duration: 0.45 });
          if (masks.length) {
            tl.from(masks, { yPercent: 108, duration: 0.78, stagger: 0.09 }, 0.08);
          }
          if (staggers.length) {
            tl.from(staggers, { y: 18, opacity: 0, duration: 0.6, stagger: 0.08 }, 0.16);
          }
          timelines.set(section, tl);
        });

        const revealImages = Array.from(root.querySelectorAll("[data-about-reveal-image]"));
        revealImages.forEach((container) => {
          const tl = gsap.timeline({
            defaults: { clearProps: "clipPath", immediateRender: false },
            scrollTrigger: { trigger: container, start: "clamp(top 86%)", once: true },
          });

          tl.fromTo(
            container,
            { clipPath: "inset(0% 100% 0% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, ease: "power3.inOut" },
          );

          timelines.set(container, tl);
        });

        function revealFocusedContent(event: FocusEvent) {
          const target = event.target;
          if (!(target instanceof Element)) return;

          if (target.closest("#about-hero")) heroTl.progress(1);
          for (const [section, timeline] of timelines) {
            if (section.contains(target)) timeline.progress(1);
          }
        }

        root.addEventListener("focusin", revealFocusedContent);
        return () => root.removeEventListener("focusin", revealFocusedContent);
      });

      return () => media.revert();
    },
    { scope },
  );

  return <div ref={scope}>{children}</div>;
}
