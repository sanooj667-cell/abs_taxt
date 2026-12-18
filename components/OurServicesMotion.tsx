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

      const watermark = wrapper.querySelector("[data-bg-text]");
      const line = wrapper.querySelector("[data-services-line]");
      const title = wrapper.querySelector("[data-services-title]");
      const description = wrapper.querySelector("[data-services-description]");
      const relay = wrapper.querySelector("[data-relay-root]");
      const logo = relay?.querySelector("[data-relay-logo]");
      const services = relay ? Array.from(relay.querySelectorAll("[data-relay-service]")) : [];
      const wires = relay ? Array.from(relay.querySelectorAll("[data-relay-wire]")) : [];
      const panel = relay?.querySelector("[data-relay-panel]");
      const media = gsap.matchMedia(wrapper);

      media.add("(prefers-reduced-motion: no-preference)", () => {
        if (watermark) {
          gsap.fromTo(
            watermark,
            { y: -18 },
            {
              y: 18,
              ease: "none",
              scrollTrigger: {
                trigger: wrapper,
                start: "top bottom",
                end: "bottom top",
                scrub: 1.2,
              },
            },
          );
        }

        const headingEntrance = gsap.timeline({
          defaults: { ease: "power3.out", clearProps: "opacity,transform" },
          scrollTrigger: { trigger: wrapper, start: "clamp(top 88%)", once: true },
        });

        if (line) headingEntrance.from(line, { scaleX: 0, duration: 0.45 });
        if (title) headingEntrance.from(title, { yPercent: 105, duration: 0.8 }, 0.08);
        if (description) {
          headingEntrance.from(description, { y: 14, opacity: 0, duration: 0.6 }, 0.28);
        }

        if (!relay) return;

        const relayEntrance = gsap.timeline({
          defaults: { ease: "power3.out", clearProps: "opacity,transform" },
          scrollTrigger: { trigger: relay, start: "clamp(top 88%)", once: true },
        });

        if (logo) {
          relayEntrance.from(logo, { scale: 0.92, x: -12, opacity: 0, duration: 0.65 });
        }

        wires.forEach((wire, index) => {
          const start = 0.16 + index * 0.04;
          const length = wire instanceof SVGPathElement && wire.getAttribute("d")
            ? Number(wire.getAttribute("pathLength")) || wire.getTotalLength()
            : 0;

          if (length > 0) {
            relayEntrance.fromTo(
              wire,
              { strokeDasharray: `${length} ${length}`, strokeDashoffset: length },
              {
                strokeDasharray: `${length} ${length}`,
                strokeDashoffset: 0,
                duration: 0.75,
                clearProps: "strokeDasharray,strokeDashoffset",
              },
              start,
            );
          } else {
            relayEntrance.from(wire, { opacity: 0, duration: 0.6 }, start);
          }
        });

        if (services.length) {
          relayEntrance.from(services, { y: 12, opacity: 0, duration: 0.55, stagger: 0.08 }, 0.26);
        }

        if (panel) {
          relayEntrance.from(panel, { y: 14, opacity: 0, duration: 0.65 }, 0.36);
        }

        function revealOnInteraction() {
          headingEntrance.progress(1);
          relayEntrance.progress(1);
        }

        relay.addEventListener("focusin", revealOnInteraction);
        relay.addEventListener("pointerdown", revealOnInteraction);

        return () => {
          relay.removeEventListener("focusin", revealOnInteraction);
          relay.removeEventListener("pointerdown", revealOnInteraction);
        };
      });

      return () => media.revert();
    },
    { scope },
  );

  return <div ref={scope}>{children}</div>;
}
