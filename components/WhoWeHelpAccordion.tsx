"use client";

import { ArrowRight, BriefcaseBusiness, ChartNoAxesCombined, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { audiences } from "@/lib/audiences";
import styles from "./WhoWeHelpAccordion.module.css";

const audienceIcons = {
  business: BriefcaseBusiness,
  individual: Users,
  startup: ChartNoAxesCombined,
};

const shortDescriptions: Record<(typeof audiences)[number]["id"], string> = {
  "business-owners": "Solutions for growing businesses.",
  "individuals-and-families": "Plan, protect and build your future.",
  "startups-and-smes": "Financial planning and growth support.",
};

export default function WhoWeHelpAccordion() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <ul className="mt-8 flex flex-col gap-3 md:mt-10 lg:h-[19.5rem] lg:flex-row lg:items-stretch lg:gap-4 xl:h-[20.5rem]">
      {audiences.map(({ id, icon, title, description, illustration, image }, index) => {
        const Icon = audienceIcons[icon];
        const isActive = index === activeIndex;
        const panelId = `who-we-help-panel-${id}`;

        return (
          <li key={id} className={styles.item} data-active={isActive} data-help-card>
            <article
              className={`${styles.card} relative h-full w-full overflow-hidden rounded-2xl border bg-[#EAF3FC] p-4 text-brand-navy sm:p-5 xl:p-6`}
              onMouseEnter={() => setActiveIndex(index)}
              onClick={(event) => {
                if (event.target instanceof Element && event.target.closest("a, button")) return;
                setActiveIndex(index);
              }}
            >
              <div className={styles.copy}>
                <h3 className="text-[clamp(1.125rem,1.25vw,1.25rem)] leading-snug font-extrabold tracking-[-0.03em]">
                  <button
                    type="button"
                    aria-expanded={isActive}
                    aria-controls={panelId}
                    onClick={() => setActiveIndex(index)}
                    onFocus={() => setActiveIndex(index)}
                    className="group/trigger flex w-full cursor-pointer items-center gap-3 rounded-sm text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan lg:block"
                  >
                    <span
                      className={`inline-grid size-10 shrink-0 place-items-center rounded-xl border motion-safe:transition-colors motion-safe:duration-300 ${
                        isActive
                          ? "border-brand-cyan/45 bg-white text-[#007B94]"
                          : "border-[#CCE0F5] bg-white/80 text-brand-navy group-hover/trigger:border-brand-cyan/40 group-hover/trigger:text-[#007B94]"
                      }`}
                      data-help-icon
                    >
                      <Icon aria-hidden="true" className="size-[1.125rem]" strokeWidth={1.75} />
                    </span>
                    <span className="lg:mt-3.5 lg:block">{title}</span>
                  </button>
                </h3>

                <div className={`${styles.descriptions} mt-3 text-sm leading-relaxed font-medium text-[#475569]`}>
                  <p className={styles.summary} aria-hidden={isActive}>{shortDescriptions[id]}</p>
                  <p className={styles.description} aria-hidden={!isActive}>{description}</p>
                </div>

                <div className={styles.illustration} aria-hidden="true">
                  <Image
                    src={illustration}
                    alt=""
                    fill
                    sizes="(min-width: 1280px) 218px, (min-width: 1024px) 200px, (min-width: 640px) 184px, 225px"
                  />
                </div>

                <div className={styles.cta}>
                  <Link
                    aria-label={`See how we help ${title}`}
                    onFocus={() => setActiveIndex(index)}
                    className="group/link inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-bold whitespace-nowrap text-[#006C81] hover:text-brand-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan motion-safe:transition-colors motion-safe:duration-200"
                    href={`/services#${id}`}
                  >
                    See how we help
                    <ArrowRight
                      aria-hidden="true"
                      className="size-4 shrink-0 text-brand-cyan motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out group-hover/link:translate-x-1.5"
                    />
                  </Link>
                </div>
              </div>

              <div id={panelId} className={styles.photo} aria-hidden={!isActive}>
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 1280px) 280px, (min-width: 1024px) 235px, (min-width: 640px) 184px, calc(100vw - 74px)"
                />
              </div>
            </article>
          </li>
        );
      })}
    </ul>
  );
}
