"use client";

import { gsap } from "gsap";
import { type ReactNode, useLayoutEffect, useRef } from "react";

export default function IntroMotion({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const motion = gsap.matchMedia();
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const video = scope.current?.querySelector<HTMLVideoElement>("[data-hero-video]");

    function syncVideoPlayback() {
      if (!video) return;

      video.autoplay = !preference.matches;

      if (preference.matches) {
        video.pause();
      } else if (video.paused) {
        void video.play().catch(() => {
          // The poster remains visible if autoplay is unavailable.
        });
      }
    }

    syncVideoPlayback();
    preference.addEventListener("change", syncVideoPlayback);

    motion.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        gsap
          .timeline({ defaults: { ease: "power2.out", clearProps: "opacity,transform" } })
          .from("[data-header-entrance]", { opacity: 0, y: -12, duration: 0.6 })
          .from("[data-hero-line]", { opacity: 0, y: 22, duration: 0.65, stagger: 0.12 }, 0.14)
          .from("[data-hero-description]", { opacity: 0, y: 14, duration: 0.55 }, 0.46)
          .from("[data-hero-cta]", { opacity: 0, y: 12, duration: 0.5, stagger: 0.08 }, 0.61);
      },
      scope,
    );

    return () => {
      motion.revert();
      preference.removeEventListener("change", syncVideoPlayback);
    };
  }, []);

  return <div ref={scope}>{children}</div>;
}
