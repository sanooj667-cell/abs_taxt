import {
  ArrowRight,
  Building2,
  Calculator,
  ClipboardCheck,
  FileCheck2,
  TrendingUp,
  Wallet,
} from "lucide-react";
import Link from "next/link";
import OurServicesMotion from "@/components/OurServicesMotion";
import { type ServiceIconKey, type ServiceItem, services } from "@/lib/services";

const serviceIcons: Record<ServiceIconKey, typeof Calculator> = {
  accounting: Calculator,
  taxation: FileCheck2,
  advisory: TrendingUp,
  payroll: Wallet,
  registration: Building2,
  audit: ClipboardCheck,
};

function ServiceCard({ title, description, icon }: ServiceItem) {
  const Icon = serviceIcons[icon];

  return (
    <li className="min-w-0" data-service-card>
      <article className="group flex h-full flex-col items-start rounded-xl border border-[#DCE5F0] bg-white p-7 text-left text-brand-navy focus-within:border-brand-cyan hover:border-brand-cyan motion-safe:transition-[translate,border-color,box-shadow] motion-safe:duration-300 motion-safe:ease-out motion-safe:hover:-translate-y-1 motion-safe:hover:shadow-[0_10px_24px_-18px_rgb(16_38_61/14%)] sm:p-8">
        <span
          className="inline-grid size-11 shrink-0 place-items-center rounded-lg border border-[#D8ECF4] bg-[#F2FAFD] text-[#007B94] motion-safe:transition-[translate,scale,background-color,border-color] motion-safe:duration-300 motion-safe:ease-out motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:scale-105 motion-safe:group-hover:border-brand-cyan/45 motion-safe:group-hover:bg-[#E4F6FC]"
          data-service-icon
        >
          <Icon aria-hidden="true" className="size-5" strokeWidth={1.75} />
        </span>

        <h3 className="mt-5 text-[1.1875rem] leading-snug font-extrabold tracking-[-0.03em] text-brand-navy sm:text-xl">
          {title}
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed font-medium text-[#64748B] sm:text-[0.9375rem]">
          {description}
        </p>

        <div className="mt-auto pt-6">
          <Link
            aria-label={`Learn more about ${title}`}
            className="inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-bold text-[#006C81] hover:text-brand-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan motion-safe:transition-colors motion-safe:duration-200"
            href="/services"
          >
            Learn More
            <ArrowRight
              aria-hidden="true"
              className="size-4 shrink-0 text-brand-cyan motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out motion-safe:group-hover:translate-x-1.5"
            />
          </Link>
        </div>
      </article>
    </li>
  );
}

export default function OurServices({ items = services }: { items?: readonly ServiceItem[] }) {
  return (
    <section
      id="our-services"
      aria-labelledby="our-services-title"
      className="scroll-mt-[var(--header-height)] border-t border-[#DCE5F0] bg-[#F3F7FC] px-5 py-16 text-brand-navy sm:px-8 sm:py-20 lg:px-[clamp(2rem,4vw,4rem)] lg:py-24"
    >
      <OurServicesMotion>
        <div className="mx-auto max-w-[78rem]">
          <header className="max-w-2xl">
            <p className="flex items-center gap-2.5 text-[0.6875rem] font-extrabold tracking-[0.18em]">
              <span
                aria-hidden="true"
                className="h-0.5 w-7 origin-left bg-brand-cyan"
                data-services-line
              />
              <span data-services-label>OUR SERVICES</span>
            </p>
            <h2
              id="our-services-title"
              className="mt-3 overflow-hidden text-[clamp(1.875rem,4vw,3.125rem)] leading-[1.08] font-extrabold tracking-[-0.05em]"
            >
              <span className="block" data-services-title>
                Expert solutions.{" "}
                <span className="text-[color-mix(in_srgb,var(--cyan)_87%,var(--navy))]">
                  Real business impact.
                </span>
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

          <ul className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 md:mt-12 lg:grid-cols-3 lg:gap-6">
            {items.map((service) => (
              <ServiceCard key={service.id} {...service} />
            ))}
          </ul>

          <div className="mt-10 text-center sm:mt-12" data-services-cta>
            <Link
              className="group inline-flex min-h-12 w-full max-w-xs items-center justify-center gap-2.5 rounded-sm bg-brand-navy px-6 text-sm font-bold text-white hover:bg-[#20415F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-navy motion-safe:transition-colors motion-safe:duration-200 sm:w-auto sm:text-[0.9375rem]"
              href="/services"
            >
              Explore All Services
              <ArrowRight
                aria-hidden="true"
                className="size-4 shrink-0 text-brand-cyan motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out motion-safe:group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </OurServicesMotion>
    </section>
  );
}
