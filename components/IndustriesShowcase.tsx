"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { useRef, useState } from "react";
import InfiniteMenu from "@/components/InfiniteMenu";
import { industries } from "@/lib/industries";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function IndustriesShowcase() {
  const scope = useRef<HTMLDivElement>(null);
  const [hasEntered, setHasEntered] = useState(false);

  useGSAP(
    () => {
      const wrapper = scope.current;
      if (!wrapper) return;

      const line = wrapper.querySelector("[data-industries-line]");
      const title = wrapper.querySelector("[data-industries-title]");
      const stage = wrapper.querySelector("[data-industries-stage]");
      const media = gsap.matchMedia(wrapper);

      media.add("(prefers-reduced-motion: no-preference)", () => {
        if (!line || !title || !stage) return;

        const timeline = gsap.timeline({
          defaults: { ease: "power3.out", clearProps: "opacity,transform" },
          scrollTrigger: {
            trigger: wrapper,
            start: "clamp(top 82%)",
            once: true,
          },
        });

        timeline
          .from(line, { scaleX: 0, duration: 0.5 })
          .from(title, { yPercent: 108, duration: 0.75 }, 0.08)
          .from(stage, { x: "60vw", opacity: 0, duration: 1.05 }, 0.16)
          .call(() => setHasEntered(true), [], 0.65);

        function revealOnFocus() {
          timeline.progress(1);
        }

        stage.addEventListener("focusin", revealOnFocus, { once: true });
        return () => stage.removeEventListener("focusin", revealOnFocus);
      });

      return () => media.revert();
    },
    { scope },
  );

  return (
    <div ref={scope} className="relative z-10 mx-auto max-w-[78rem]">
      <header className="text-center">
        <span
          aria-hidden="true"
          data-industries-line
          className="mx-auto mb-3.5 block h-0.5 w-10 origin-center bg-brand-cyan"
        />
        <h2
          id="industries-heading"
          className="overflow-hidden text-[clamp(2rem,4vw,3.125rem)] leading-[1.08] font-extrabold tracking-[-0.05em] text-brand-navy"
        >
          <span className="block" data-industries-title>
            Industries{" "}
            <span className="text-[color-mix(in_srgb,var(--cyan)_87%,var(--navy))]">
              We Serve
            </span>
          </span>
        </h2>
      </header>

      <div
        data-industries-stage
        className="mx-auto mt-6 h-[26rem] w-full max-w-[68rem] sm:mt-8 sm:h-[31rem] lg:h-[35rem]"
      >
        <InfiniteMenu
          items={industries}
          theme="light"
          textColor="#10263D"
          accentColor="#00ACCD"
          backgroundColor="transparent"
          intro={false}
          introSpin={hasEntered}
          autoplay={2.8}
          grayscale
          dim={0.32}
          roundness={0.22}
          zoom={1.6}
          tileSize={0.62}
        />
      </div>
    </div>
  );
}
