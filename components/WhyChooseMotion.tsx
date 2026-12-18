"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { type ReactNode, useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function WhyChooseMotion({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const wrapper = scope.current;
      if (!wrapper) return;

      const lines = Array.from(wrapper.querySelectorAll("[data-why-line]"));
      const description = wrapper.querySelector("[data-why-description]");
      const rows = Array.from(wrapper.querySelectorAll("[data-why-row]"));
      const revealed = new Set<Element>();
      const media = gsap.matchMedia(wrapper);

      media.add(
        {
          motion: "(prefers-reduced-motion: no-preference)",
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

          const firstLine = lines[0];
          if (firstLine?.parentElement && description && !revealed.has(firstLine)) {
            reveal(firstLine.parentElement, lines)
              .from(lines, { yPercent: 108, duration: 0.75, stagger: 0.09 })
              .from(description, { y: 14, opacity: 0, duration: 0.6 }, 0.32);
          }

          const pendingRows = rows.filter((row) => !revealed.has(row));
          if (pendingRows.length) {
            const groups = conditions.desktop ? [pendingRows] : pendingRows.map((row) => [row]);

            for (const group of groups) {
              const firstRow = group[0];
              if (!firstRow) continue;

              const trigger = conditions.desktop ? firstRow.parentElement ?? firstRow : firstRow;
              reveal(trigger, group).from(group, {
                y: 22,
                opacity: 0,
                duration: 0.6,
                stagger: 0.08,
              });
            }
          }

          function revealOnFocus(event: FocusEvent) {
            if (!(event.target instanceof Element)) return;
            const target = event.target.closest("[data-why-row]");
            if (target) entrances.get(target)?.progress(1);
          }

          wrapper.addEventListener("focusin", revealOnFocus);
          return () => wrapper.removeEventListener("focusin", revealOnFocus);
        },
      );

      return () => media.revert();
    },
    { scope },
  );

  return (
    <div ref={scope} className={className}>
      {children}
    </div>
  );
}
