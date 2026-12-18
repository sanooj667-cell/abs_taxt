import BackgroundTypography from "@/components/BackgroundTypography";
import IndustriesShowcase from "@/components/IndustriesShowcase";

export default function IndustriesWeServe() {
  return (
    <section
      id="industries"
      aria-labelledby="industries-heading"
      className="relative isolate scroll-mt-[var(--header-height)] overflow-x-clip border-t border-[#DCE5F0] bg-[#F7FAFF] px-5 py-14 text-brand-navy sm:px-8 sm:py-16 lg:px-[clamp(2rem,4vw,4rem)] lg:py-20"
    >
      <BackgroundTypography
        text="INDUSTRIES"
        className="text-[clamp(4.5rem,16vw,15.5rem)]"
      />
      <IndustriesShowcase />
    </section>
  );
}
