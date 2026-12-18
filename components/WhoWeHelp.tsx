import { ArrowRight } from "lucide-react";
import Link from "next/link";
import WhoWeHelpAccordion from "@/components/WhoWeHelpAccordion";
import WhoWeHelpMotion from "@/components/WhoWeHelpMotion";

export default function WhoWeHelp() {
  return (
    <section
      id="services"
      aria-labelledby="who-we-help-title"
      className="scroll-mt-[var(--header-height)] border-t border-[#DCE5F0] bg-[#F7FAFF] px-5 py-14 text-brand-navy sm:px-8 sm:py-16 lg:px-[clamp(2rem,4vw,4rem)] lg:py-20"
    >
      <WhoWeHelpMotion>
        <div className="mx-auto max-w-[78rem]">
          <header className="max-w-2xl">
            <span
              aria-hidden="true"
              className="mb-4 block h-0.5 w-10 origin-left bg-brand-cyan"
              data-help-line
            />
            <h2
              id="who-we-help-title"
              className="overflow-hidden text-[clamp(1.875rem,4vw,3.125rem)] leading-[1.08] font-extrabold tracking-[-0.05em]"
            >
              <span className="block" data-help-title>
                Financial solutions{" "}
                <span className="whitespace-nowrap text-[color-mix(in_srgb,var(--cyan)_87%,var(--navy))]">
                  that fit.
                </span>
              </span>
            </h2>
            <p
              className="mt-4 max-w-xl text-base leading-relaxed font-medium text-[#64748B] sm:text-lg"
              data-help-description
            >
              Different needs. Different goals. Financial advice built around you.
            </p>
          </header>

          <WhoWeHelpAccordion />

          <div className="mt-10 text-center sm:mt-12" data-help-cta>
            <Link
              className="group inline-flex min-h-12 w-full max-w-xs items-center justify-center gap-2.5 rounded-sm bg-brand-navy px-6 text-sm font-bold text-white hover:bg-[#20415F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-navy motion-safe:transition-colors motion-safe:duration-200 sm:w-auto sm:text-[0.9375rem]"
              href="/services"
            >
              Explore Our Services
              <ArrowRight
                aria-hidden="true"
                className="size-4 shrink-0 text-brand-cyan motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out motion-safe:group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </WhoWeHelpMotion>
    </section>
  );
}
