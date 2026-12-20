"use client";

import { ArrowRight, BriefcaseBusiness, ChartNoAxesCombined, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { audiences } from "@/lib/audiences";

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
    <ul className="mt-8 flex flex-col gap-3 [container-type:inline-size] md:mt-10 lg:h-[19.5rem] lg:flex-row lg:items-stretch lg:gap-4 xl:h-[20.5rem]">
      {audiences.map(({ id, icon, title, description, image }, index) => {
        const Icon = audienceIcons[icon];
        const isActive = index === activeIndex;
        const panelId = `who-we-help-panel-${id}`;
        const titleId = `who-we-help-card-title-${id}`;

        return (
          <li
            key={id}
            className={`group min-w-0 lg:flex ${
              isActive ? "lg:flex-[2.6_1_0%]" : "lg:flex-[1_1_0%]"
            } motion-safe:transition-[flex-grow] motion-safe:duration-[700ms] motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)]`}
            data-help-card
          >
            <article
              onMouseEnter={() => setActiveIndex(index)}
              onClick={(event) => {
                if (event.target instanceof Element && event.target.closest("a, button")) {
                  return;
                }
                setActiveIndex(index);
              }}
              className={`relative flex h-full w-full flex-col overflow-hidden rounded-2xl border bg-[#EAF3FC] p-4 text-brand-navy motion-safe:transition-colors motion-safe:duration-[700ms] motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] sm:p-5 lg:flex-row lg:items-stretch lg:p-5 xl:p-6 ${
                isActive
                  ? "border-brand-cyan/70"
                  : "cursor-pointer border-[#D4E3F3] hover:border-brand-cyan/45"
              }`}
            >
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 top-0 h-0.5 origin-left bg-brand-cyan motion-safe:transition-transform motion-safe:duration-[700ms] motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isActive ? "scale-x-100" : "scale-x-0"
                }`}
              />

              <span
                aria-hidden="true"
                className={`pointer-events-none absolute top-1/2 right-[5%] -translate-y-1/2 select-none text-[clamp(5rem,13cqw,11rem)] leading-none font-extrabold tracking-[-0.09em] text-[#10263D]/[0.07] motion-safe:transition-opacity motion-safe:duration-500 ${
                  isActive ? "opacity-0" : "opacity-100"
                }`}
              >
                {String(index + 1).padStart(2, "0")}
              </span>

              <div className="relative flex min-w-0 flex-1 flex-col justify-between">
                <div>
                  <button
                    type="button"
                    aria-expanded={isActive}
                    aria-controls={panelId}
                    onClick={() => setActiveIndex(index)}
                    onFocus={() => setActiveIndex(index)}
                    className="group/trigger flex w-full cursor-pointer items-center gap-3 rounded-sm text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan lg:block"
                  >
                    <span
                      className={`inline-grid size-10 shrink-0 place-items-center rounded-xl border motion-safe:transition-colors motion-safe:duration-[650ms] motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isActive
                          ? "border-brand-cyan/45 bg-white text-[#007B94]"
                          : "border-[#CCE0F5] bg-white/80 text-brand-navy group-hover/trigger:border-brand-cyan/40 group-hover/trigger:text-[#007B94]"
                      }`}
                      data-help-icon
                    >
                      <Icon aria-hidden="true" className="size-[1.125rem]" strokeWidth={1.75} />
                    </span>

                    <h3
                      id={titleId}
                      className="text-[clamp(1.125rem,1.25vw,1.25rem)] leading-snug font-extrabold tracking-[-0.03em] text-brand-navy lg:mt-3.5"
                    >
                      {title}
                    </h3>
                  </button>
                </div>

                <div className="mt-3 grid lg:my-auto">
                  <p
                    aria-hidden={isActive}
                    className={`pointer-events-none col-start-1 row-start-1 self-start text-sm leading-relaxed font-medium text-[#475569] motion-safe:transition-opacity motion-safe:duration-500 lg:w-[calc((100cqw-2rem)/4.6-2.625rem)] xl:w-[calc((100cqw-2rem)/4.6-3.125rem)] ${
                      isActive ? "opacity-0" : "opacity-100"
                    }`}
                  >
                    {shortDescriptions[id]}
                  </p>
                  <div
                    id={panelId}
                    aria-labelledby={titleId}
                    aria-hidden={!isActive}
                    className={`grid motion-safe:transition-[grid-template-rows,opacity] motion-safe:duration-[700ms] motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] col-start-1 row-start-1 min-w-0 lg:block lg:overflow-hidden ${
                      isActive
                        ? "grid-rows-[1fr] opacity-100"
                        : "pointer-events-none grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden lg:overflow-visible">
                      <div className="grid gap-3.5 sm:grid-cols-[1fr_11.5rem] sm:items-center sm:gap-5 lg:block">
                        <p className="text-sm leading-relaxed font-medium text-[#475569] lg:w-[14.5rem] xl:w-[16.5rem]">
                          {description}
                        </p>

                        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-[#D6E5F5] sm:aspect-[4/3] lg:hidden">
                          <Image
                            src={image.src}
                            alt={image.alt}
                            fill
                            sizes="(min-width: 640px) 224px, calc(100vw - 5.5rem)"
                            className={`object-cover motion-safe:transition-transform motion-safe:duration-[700ms] motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] ${
                              isActive ? "scale-100" : "scale-105"
                            }`}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-2.5 lg:pt-3">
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

              <div
                aria-hidden={!isActive}
                className={`relative hidden shrink-0 overflow-hidden rounded-xl bg-[#D6E5F5] lg:block motion-safe:transition-[width,margin-left,opacity] motion-safe:duration-[700ms] motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isActive ? "lg:ml-4 lg:w-[40%] lg:opacity-100 xl:ml-5 xl:w-[42%]" : "lg:ml-0 lg:w-0 lg:opacity-0"
                }`}
              >
                <div className="relative h-full w-full min-w-[11.5rem]">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(min-width: 1280px) 320px, (min-width: 1024px) 260px, 100vw"
                    className={`object-cover motion-safe:transition-[transform,opacity] motion-safe:duration-[700ms] motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive ? "scale-100 opacity-100" : "scale-105 opacity-0"
                    }`}
                  />
                </div>
              </div>
            </article>
          </li>
        );
      })}
    </ul>
  );
}
