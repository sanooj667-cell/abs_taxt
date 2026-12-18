import BackgroundTypography from "@/components/BackgroundTypography";
import OurServicesMotion from "@/components/OurServicesMotion";
import ServiceRelay from "@/components/ServiceRelay";
import { type ServiceItem, services } from "@/lib/services";

export default function OurServices({ items = services }: { items?: readonly ServiceItem[] }) {
  return (
    <section
      id="our-services"
      aria-labelledby="our-services-title"
      className="scroll-mt-[var(--header-height)] overflow-x-clip border-t border-[#DCE5F0] bg-[#F7FAFF] px-5 py-16 text-brand-navy sm:px-8 sm:py-20 lg:px-[clamp(2rem,4vw,4rem)] lg:py-24"
    >
      <OurServicesMotion>
        <div className="mx-auto max-w-[78rem]">
          <header className="relative isolate [container-type:inline-size]">
            <BackgroundTypography
              text="EXPERTISE"
              containerClassName="bottom-auto! h-20 items-center justify-start overflow-visible! md:h-36"
              colorClassName="text-[rgb(16_38_61/0.055)]"
              className="-translate-x-[0.08em] text-[clamp(2.75rem,16.5cqw,12rem)]"
            />

            <p>
              <span
                aria-hidden="true"
                className="block h-1 w-12 origin-left bg-brand-cyan md:w-14"
                data-services-line
              />
              <span className="sr-only">OUR SERVICES</span>
            </p>
            <h2
              id="our-services-title"
              className="mt-2.5 overflow-hidden text-[clamp(1.875rem,4vw,3.125rem)] leading-[1.08] font-extrabold tracking-[-0.05em] md:mt-4"
            >
              <span className="block" data-services-title>
                Expert solutions. Real business impact.
              </span>
            </h2>
            <p
              className="mt-4 max-w-2xl text-base leading-relaxed font-medium text-[#64748B] sm:text-lg"
              data-services-description
            >
              Comprehensive accounting, tax and advisory services designed to simplify your
              finances and support your growth.
            </p>
          </header>

          <ServiceRelay items={items} />
        </div>
      </OurServicesMotion>
    </section>
  );
}