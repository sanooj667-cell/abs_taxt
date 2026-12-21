"use client";

// Adapted from React Bits Split Text (TypeScript), see REACT-BITS-LICENSE.md.
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { SplitText as GSAPSplitText } from "gsap/dist/SplitText";
import { useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger, GSAPSplitText);

export default function SplitText({
  tag: Heading,
  id,
  lines,
  className,
}: {
  tag: "h1" | "h2";
  id: string;
  lines: readonly [string, string];
  className: string;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const played = useRef(false);

  useGSAP(() => {
    const element = ref.current;
    if (!element || played.current) return;

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", (context) => {
      let split: GSAPSplitText | undefined;

      context.add("reveal", () => {
        if (played.current) return;
        played.current = true;

        // Split each colored block so wrapping can never merge the two phrases.
        split = GSAPSplitText.create(element.querySelectorAll("[data-intro-line]"), {
          type: "lines", mask: "lines", tag: "span", aria: "none",
        });

        gsap.fromTo(split.lines, { yPercent: 88, opacity: 0.45 }, {
          yPercent: 0, opacity: 1, duration: 0.64, stagger: 0.105, ease: "power3.out",
          onComplete: () => split?.revert(),
        });
      });

      ScrollTrigger.create({
        trigger: element,
        start: "clamp(top 88%)",
        once: true,
        onEnter: () => context.reveal(),
      });

      return () => split?.revert();
    });

    return () => media.revert();
  }, { scope: ref });

  return (
    <Heading id={id} ref={ref} className={className} aria-label={lines.join(" ")}>
      <span className="block" data-intro-line>{lines[0]}</span>{" "}
      <span className="block text-[color-mix(in_srgb,var(--cyan)_87%,var(--navy))]" data-intro-line>{lines[1]}</span>
    </Heading>
  );
}
