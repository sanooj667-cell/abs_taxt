"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { useRef } from "react";
import styles from "./ServicesHero.module.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function ServicesHero() {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const hero = scope.current;
      if (!hero) return;

      const media = gsap.matchMedia(hero);

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const eyebrow = hero.querySelector("[data-service-hero-eyebrow]");
        const lines = Array.from(hero.querySelectorAll("[data-service-hero-heading]"));
        const description = hero.querySelector("[data-service-hero-description]");
        const watermark = hero.querySelector("[data-service-hero-watermark]");

        const entrance = gsap.timeline({
          defaults: { ease: "power3.out", clearProps: "opacity,transform" },
        });

        if (eyebrow) entrance.from(eyebrow, { opacity: 0, y: 8, duration: 0.45 });
        entrance.from(lines, { yPercent: 110, duration: 0.8, stagger: 0.1 }, 0.08);
        if (description) {
          entrance.from(description, { opacity: 0, y: 14, duration: 0.65 }, 0.38);
        }

        if (watermark) {
          gsap.to(watermark, {
            y: 32,
            ease: "none",
            scrollTrigger: {
              trigger: hero,
              start: "clamp(top bottom)",
              end: "bottom top",
              scrub: 1.1,
            },
          });
        }
      });

      return () => media.revert();
    },
    { scope },
  );

  return (
    <section id="services-hero" aria-labelledby="services-hero-title" className={`inner-hero ${styles.hero}`} ref={scope}>
      <div aria-hidden="true" className={`inner-watermark ${styles.watermark}`}>
        <span data-service-hero-watermark>SERVICES</span>
      </div>
      <header className="inner-container">
        <p className="inner-eyebrow" data-service-hero-eyebrow>
          Our services
        </p>
        <h1 id="services-hero-title" className={`hero__title ${styles.heading}`}>
          <span className={styles.mask}>
            <span data-service-hero-heading>Expertise that moves</span>
          </span>{" "}
          <span className={`${styles.mask} ${styles.accent}`}>
            <span data-service-hero-heading>you forward.</span>
          </span>
        </h1>
        <p className="hero__description" data-service-hero-description>
          Comprehensive accounting, tax and advisory services designed to simplify your finances and support your growth.
        </p>
      </header>
    </section>
  );
}
