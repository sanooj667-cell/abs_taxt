import WhyChooseAccordion from "@/components/WhyChooseAccordion";
import WhyChooseMotion from "@/components/WhyChooseMotion";

const headingLines = [
  { text: "WHY", accent: false },
  { text: "CHOOSE", accent: false },
  { text: "ABS TAX", accent: true },
  { text: "INNOVATIONS?", accent: true },
] as const;

export default function WhyChoose() {
  return (
    <section
      id="why-choose-abs"
      aria-labelledby="why-choose-title"
      className="relative isolate flex scroll-mt-[var(--header-height)] items-center overflow-x-clip border-t border-[#DCE5F0] bg-[#F7FAFF] px-5 py-12 text-brand-navy sm:px-8 sm:py-14 lg:min-h-[calc(100svh-var(--header-height))] lg:px-[clamp(2rem,4vw,4rem)] lg:py-10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center overflow-hidden"
      >
        <span className="-translate-y-4 text-[clamp(11rem,29vw,26rem)] leading-none font-extrabold tracking-[-0.05em] whitespace-nowrap text-[rgb(16_38_61/0.055)] select-none">
          WHY?
        </span>
      </div>

      <WhyChooseMotion className="w-full">
        <div className="relative mx-auto max-w-[78rem]">
          <div className="relative z-10 grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:items-center lg:gap-14 xl:gap-20">
            <header className="lg:sticky lg:top-[calc(var(--header-height)+2rem)]">
              <p className="mb-4 flex items-center gap-3 text-[0.6875rem] font-extrabold tracking-[0.2em] text-[#475569] uppercase">
                <span aria-hidden="true" className="h-[1.5px] w-7 bg-brand-cyan" />
                WHY ABS
              </p>

              <h2
                id="why-choose-title"
                className="text-[clamp(2.5rem,4.5vw,4.375rem)] leading-[0.95] font-extrabold tracking-[-0.04em] uppercase"
              >
                {headingLines.map(({ text, accent }) => (
                  <span key={text} className="block overflow-hidden">
                    <span
                      data-why-line
                      className={`block ${accent ? "text-brand-cyan" : "text-brand-navy"}`}
                    >
                      {text}
                    </span>
                  </span>
                ))}
              </h2>

              <p
                data-why-description
                className="mt-6 max-w-[24rem] border-l-2 border-brand-cyan/75 pl-4 text-sm leading-relaxed font-medium text-[#64748B] sm:text-[0.9375rem]"
              >
                Clear advice, dependable compliance, and practical financial partnership built
                around what matters to you.
              </p>
            </header>

            <WhyChooseAccordion />
          </div>
        </div>
      </WhyChooseMotion>
    </section>
  );
}
