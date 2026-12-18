"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { type ReactNode, useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function OurServicesMotion({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const wrapper = scope.current;
      if (!wrapper) return;

      const line = wrapper.querySelector("[data-services-line]");
      const label = wrapper.querySelector("[data-services-label]");
      const title = wrapper.querySelector("[data-services-title]");
      const description = wrapper.querySelector("[data-services-description]");
      const cards = Array.from(wrapper.querySelectorAll("[data-service-card]"));
      const cta = wrapper.querySelector("[data-services-cta]");
      const revealed = new Set<Element>();
      const media = gsap.matchMedia(wrapper);

      media.add(
        {
          motion: "(prefers-reduced-motion: no-preference)",
          grid: "(min-width: 40rem)",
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

          if (line && label && title?.parentElement && description && !revealed.has(title)) {
            reveal(title.parentElement, [title])
              .from(line, { scaleX: 0, duration: 0.45 })
              .from(label, { opacity: 0, x: -8, duration: 0.45 }, 0.05)
              .from(title, { yPercent: 105, duration: 0.8 }, 0.1)
              .from(description, { y: 14, opacity: 0, duration: 0.6 }, 0.28);
          }

          const pendingCards = cards.filter((card) => !revealed.has(card));
          const pendingCTA = cta && !revealed.has(cta) ? cta : null;
          const groups = conditions.grid ? [pendingCards] : pendingCards.map((card) => [card]);

          for (const group of groups) {
            const firstCard = group[0];
            if (!firstCard) continue;

            const groupCTA = conditions.grid ? pendingCTA : null;
            const trigger = conditions.grid ? firstCard.parentElement ?? firstCard : firstCard;
            const icons = group.flatMap((card) =>
              Array.from(card.querySelectorAll("[data-service-icon]")),
            );

            const timeline = reveal(trigger, groupCTA ? [...group, groupCTA] : group).from(
              group,
              {
                y: 28,
                opacity: 0,
                duration: 0.65,
                stagger: 0.08,
              },
            );

            if (icons.length) {
              timeline.from(
                icons,
                { scale: 0.88, opacity: 0, duration: 0.45, stagger: 0.08 },
                0.1,
              );
            }

            if (groupCTA) {
              timeline.from(groupCTA, { y: 14, opacity: 0, duration: 0.55 }, "-=0.25");
            }
          }

          if (pendingCTA && (!conditions.grid || !pendingCards.length)) {
            reveal(pendingCTA, [pendingCTA]).from(pendingCTA, { y: 14, opacity: 0, duration: 0.55 });
          }

          function revealOnFocus(event: FocusEvent) {
            if (!(event.target instanceof Element)) return;
            const target = event.target.closest("[data-service-card], [data-services-cta]");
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

  return <div ref={scope}>{children}</div>;
}
