"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { type ReactNode, useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);
// Keep skipped once-only triggers from removing themselves during the initial refresh of a deep-linked page.
ScrollTrigger.config({ limitCallbacks: true });

export default function TaxInsightsMotion({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const wrapper = scope.current;
    if (!wrapper) return;

    const watermark = wrapper.querySelector("[data-bg-text]");
    const label = wrapper.querySelector("[data-insights-label]");
    const title = wrapper.querySelector("[data-insights-title]");
    const viewAll = wrapper.querySelector("[data-insights-view-all]");
    const articles = Array.from(wrapper.querySelectorAll("[data-insight-article]"));
    const revealed = new Set<Element>();
    const media = gsap.matchMedia(wrapper);

    media.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        tablet: "(min-width: 40rem)",
        desktop: "(min-width: 64rem)",
      },
      ({ conditions }) => {
        if (!conditions?.motion) return;

        const entrances = new Map<Element, gsap.core.Timeline>();

        function reveal(trigger: Element, targets: Element[]) {
          const timeline = gsap.timeline({
            defaults: { ease: "power3.out", clearProps: "opacity,transform" },
            onStart: () => targets.forEach((target) => revealed.add(target)),
            scrollTrigger: { trigger, start: "clamp(top 88%)", once: true },
          });

          targets.forEach((target) => entrances.set(target, timeline));
          return timeline;
        }

        if (watermark) {
          gsap.timeline({
            scrollTrigger: {
              trigger: wrapper,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.2,
            },
          }).fromTo(watermark, { y: -18 }, { y: 18, ease: "none", duration: 1 });
        }

        const headingTargets = [label, title].filter(
          (target): target is Element => target !== null && !revealed.has(target),
        );

        if (headingTargets.length) {
          const timeline = reveal(title?.parentElement ?? wrapper, headingTargets);
          if (label && !revealed.has(label)) {
            timeline.from(label, { y: 8, opacity: 0, duration: 0.45 });
          }
          if (title && !revealed.has(title)) {
            timeline.from(title, { yPercent: 105, duration: 0.75 }, 0.08);
          }
        }

        if (viewAll && !revealed.has(viewAll)) {
          reveal(viewAll, [viewAll]).from(viewAll, { y: 10, opacity: 0, duration: 0.55 });
        }

        const pendingArticles = articles.filter((article) => !revealed.has(article));
        const columnCount = conditions.desktop ? 3 : conditions.tablet ? 2 : 1;

        for (let index = 0; index < pendingArticles.length; index += columnCount) {
          const group = pendingArticles.slice(index, index + columnCount);
          const firstArticle = group[0];
          if (!firstArticle) continue;

          const images = group.flatMap((article) => Array.from(article.querySelectorAll("[data-insight-image]")));
          const timeline = reveal(firstArticle, group).from(group, {
            y: 18,
            opacity: 0,
            duration: 0.65,
            stagger: 0.1,
          });

          if (images.length) {
            timeline.fromTo(
              images,
              { clipPath: "inset(100% 0% 0% 0%)" },
              {
                clipPath: "inset(0% 0% 0% 0%)",
                duration: 0.85,
                stagger: 0.1,
                clearProps: "clipPath",
              },
              0.08,
            );
          }
        }

        function revealOnInteraction(event: Event) {
          if (!(event.target instanceof Element)) return;
          const target = event.target.closest("[data-insight-article], [data-insights-view-all]");
          if (target) entrances.get(target)?.progress(1);
        }

        wrapper.addEventListener("focusin", revealOnInteraction);
        wrapper.addEventListener("pointerdown", revealOnInteraction);

        return () => {
          wrapper.removeEventListener("focusin", revealOnInteraction);
          wrapper.removeEventListener("pointerdown", revealOnInteraction);
        };
      },
    );

    return () => media.revert();
  }, { scope });

  return <div ref={scope} className="relative">{children}</div>;
}
