import BackgroundTypography from "@/components/BackgroundTypography";
import TestimonialsCarousel from "@/components/TestimonialsCarousel";
import TestimonialsMotion from "@/components/TestimonialsMotion";
import { testimonials } from "@/lib/testimonials";

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="relative isolate scroll-mt-[var(--header-height)] overflow-x-clip border-t border-[#DCE5F0] bg-[#F7FAFF] px-5 py-[4.5rem] text-brand-navy sm:px-8 lg:px-[clamp(2rem,4vw,4rem)] lg:py-[5rem]"
    >
      <TestimonialsMotion>
        <BackgroundTypography
          text="TRUST"
          containerClassName="items-start justify-center pt-[3.75rem] sm:pt-[4.25rem] lg:pt-[4rem]"
          colorClassName="text-[rgb(16_38_61/0.06)]"
          className="text-[clamp(6.5rem,20vw,18rem)]"
        />

        <div className="relative z-10 mx-auto max-w-[78rem]">
          <header className="text-center">
            <span
              aria-hidden="true"
              data-testimonials-line
              className="mx-auto mb-3 block h-0.5 w-10 origin-center bg-brand-cyan"
            />
            <h2
              id="testimonials-heading"
              className="overflow-hidden text-[clamp(2rem,4vw,3.125rem)] leading-[1.08] font-extrabold tracking-[-0.05em]"
            >
              <span className="block" data-testimonials-title>
                Client{" "}
                <span className="text-[color-mix(in_srgb,var(--cyan)_87%,var(--navy))]">
                  Testimonials
                </span>
              </span>
            </h2>
            <p
              data-testimonials-subtitle
              className="mx-auto mt-2.5 max-w-xl text-sm leading-relaxed font-medium text-[#64748B] sm:text-base"
            >
              Trusted by businesses and professionals across industries.
            </p>
          </header>

          <TestimonialsCarousel items={testimonials} />
        </div>
      </TestimonialsMotion>
    </section>
  );
}
