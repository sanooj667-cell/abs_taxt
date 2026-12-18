"use client";

import { Plus } from "lucide-react";
import { useState } from "react";
import { whyChooseItems } from "@/lib/whyChoose";

export default function WhyChooseAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="border-t border-brand-navy/65">
      {whyChooseItems.map(({ id, number, title, summary, details }, index) => {
        const isOpen = openIndex === index;
        const triggerId = `why-choose-trigger-${id}`;
        const panelId = `why-choose-panel-${id}`;

        return (
          <div
            key={id}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") setOpenIndex(index);
            }}
            className="relative border-b border-[#DCE5F0]"
            data-why-row
          >
            <button
              id={triggerId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex((current) => (current === index ? null : index))}
              className="group flex w-full cursor-pointer items-center justify-between gap-4 py-3.5 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan sm:gap-5 sm:py-4"
            >
              <span className="flex min-w-0 items-start gap-3.5 sm:gap-5">
                <span className="mt-1 shrink-0 font-mono text-xs font-bold tracking-[0.14em] text-brand-cyan tabular-nums">
                  {number}
                </span>

                <span className="min-w-0">
                  <span
                    className={`block text-[0.9375rem] leading-snug font-extrabold tracking-[-0.02em] uppercase motion-safe:transition-colors motion-safe:duration-300 sm:text-[1.0625rem] ${
                      isOpen
                        ? "text-[color-mix(in_srgb,var(--cyan)_87%,var(--navy))]"
                        : "text-brand-navy group-hover:text-[color-mix(in_srgb,var(--cyan)_87%,var(--navy))]"
                    }`}
                  >
                    {title}
                  </span>
                  <span className="mt-0.5 block text-xs leading-relaxed font-medium text-[#64748B] sm:text-[0.8125rem]">
                    {summary}
                  </span>
                </span>
              </span>

              <span
                aria-hidden="true"
                className={`inline-grid size-8 shrink-0 place-items-center rounded-full border motion-safe:transition-colors motion-safe:duration-300 ${
                  isOpen
                    ? "border-brand-cyan bg-brand-cyan text-brand-navy"
                    : "border-[#CBDCEB] bg-transparent text-[#64748B] group-hover:border-brand-cyan group-hover:text-[#007B94]"
                }`}
              >
                <Plus
                  className={`size-3.5 motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isOpen ? "rotate-45" : "rotate-0"
                  }`}
                  strokeWidth={2}
                />
              </span>
            </button>

            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              className={`grid motion-safe:transition-[grid-template-rows,opacity] motion-safe:duration-500 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="pb-4 pl-7 text-xs leading-relaxed font-medium text-[#475569] sm:pl-9 sm:text-[0.875rem]">
                  {details}
                </p>
              </div>
            </div>

            <span
              aria-hidden="true"
              className={`pointer-events-none absolute inset-x-0 -bottom-px h-0.5 origin-left bg-brand-cyan motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isOpen ? "scale-x-100" : "scale-x-0"
              }`}
            />
          </div>
        );
      })}
    </div>
  );
}
