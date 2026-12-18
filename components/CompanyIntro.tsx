import { ArrowLeft, ArrowUpRight, Handshake, ShieldCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import BackgroundTypography from "@/components/BackgroundTypography";

const introduction = {
  label: "WHO WE ARE",
  heading: ["More than accountants.", "Partners in your growth."],
  subheading: "Financial clarity. Confident decisions.",
  paragraphs: [
    "At ABS Tax Innovations, we help individuals and businesses navigate the complexities of accounting and taxation with clarity and confidence.",
    "Our approach combines practical financial insights with personalized solutions, helping businesses focus on what matters most — sustainable growth.",
  ],
  image: {
    src: "/images/company-intro-placeholder.webp",
    alt: "Two professionals discussing paperwork in a sunlit conference room",
  },
};

const values = [
  { label: "Integrity & Transparency", Icon: ShieldCheck },
  { label: "Client-focused Approach", Icon: Handshake },
];

export default function CompanyIntro({ standalone = false }: { standalone?: boolean }) {
  const Heading = standalone ? "h1" : "h2";
  const Subheading = standalone ? "h2" : "h3";
  const LinkIcon = standalone ? ArrowLeft : ArrowUpRight;
  const sectionSpacing = standalone
    ? "min-h-svh px-4 py-6 sm:px-8 lg:px-12"
    : "min-h-[calc(100svh-var(--header-height)-0.75rem)] scroll-mt-[var(--header-height)] px-5 pt-4 pb-4 sm:px-8 md:pt-8 md:pb-8 lg:px-[clamp(2rem,4vw,4rem)]";
  const desktopColumns = standalone
    ? "max-w-[68rem]"
    : "max-w-[78rem] lg:grid-cols-[minmax(0,min(25rem,46svh))_minmax(0,1fr)] lg:gap-x-[clamp(3rem,7vw,6.5rem)]";
  const mobileImageSizes = standalone
    ? "(min-width: 640px) calc(100vw - 64px), calc(100vw - 32px)"
    : "(min-width: 640px) calc(100vw - 64px), calc(100vw - 40px)";

  return (
    <section
      id="about"
      aria-labelledby="company-intro-title"
      className={`relative isolate grid items-center overflow-x-clip bg-[#F7FAFF] text-brand-navy ${sectionSpacing}`}
    >
      <div className={`relative z-10 mx-auto grid w-full gap-y-3 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:gap-x-[clamp(2rem,5vw,4.5rem)] md:gap-y-4 ${desktopColumns}`}>
        <BackgroundTypography
          text="ABOUT"
          containerClassName="col-start-1 col-end-2 row-start-3 row-end-4 items-center justify-start overflow-visible! [container-type:inline-size] md:col-start-2 md:col-end-3 md:row-start-1 md:row-end-3"
          colorClassName="text-[rgb(16_38_61/0.055)]"
          className="-translate-x-[0.08em] text-[clamp(4rem,27cqw,16rem)]"
        />

        <header className="md:col-start-2 md:row-start-1 md:self-end">
          <p>
            <span aria-hidden="true" className="block h-1 w-12 bg-brand-cyan md:w-14" />
            <span className="sr-only">{introduction.label}</span>
          </p>
          <Heading
            id="company-intro-title"
            className="mt-2.5 text-[clamp(1.5rem,7.35vw,2.125rem)] leading-[1.08] font-extrabold tracking-[-0.05em] md:mt-4 md:text-[clamp(1.875rem,3.7vw,3.125rem)]"
          >
            <span className="block">{introduction.heading[0]}</span>{" "}
            <span className="block text-[color-mix(in_srgb,var(--cyan)_87%,var(--navy))]">
              {introduction.heading[1]}
            </span>
          </Heading>
        </header>

        <div className="relative h-[clamp(5.25rem,16svh,9.25rem)] overflow-hidden rounded-sm bg-[#DCE5F0] md:col-start-1 md:row-span-2 md:row-start-1 md:aspect-[4/5] md:h-auto md:w-full md:max-w-[min(100%,25rem,46svh)] md:self-center">
          <Image
            src={introduction.image.src}
            alt={introduction.image.alt}
            fill
            sizes={`(min-width: 1024px) 368px, (min-width: 768px) 38vw, ${mobileImageSizes}`}
            className="object-cover object-[center_24%] md:object-center"
          />
        </div>

        <div className="max-w-[34rem] md:col-start-2 md:row-start-2 md:self-start">
          <Subheading className="text-[clamp(1.125rem,1rem+0.9vw,1.625rem)] leading-[1.2] font-extrabold tracking-[-0.035em]">
            {introduction.subheading}
          </Subheading>
          {introduction.paragraphs.map((paragraph) => (
            <p
              key={paragraph}
              className="mt-2 text-sm leading-[1.45] font-medium text-[#64748B] md:mt-2.5 md:text-[0.9375rem] md:leading-[1.6]"
            >
              {paragraph}
            </p>
          ))}
          <hr className="mt-3 border-[#DCE5F0] md:mt-4" />
          <ul className="mt-2.5 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:gap-x-5 md:mt-3">
            {values.map(({ label, Icon }) => (
              <li key={label} className="flex items-start gap-1.5 text-xs leading-snug font-bold md:text-sm">
                <Icon aria-hidden="true" className="size-4 shrink-0" strokeWidth={1.5} />
                {label}
              </li>
            ))}
          </ul>
          <Link
            className="mt-3.5 inline-flex min-h-11 items-center gap-2.5 rounded-sm bg-brand-navy px-4 text-sm font-bold text-white hover:bg-[#20415F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-navy md:mt-5"
            href={standalone ? "/#about" : "/about"}
          >
            {standalone ? "Back to Home" : "Discover Our Story"}
            <LinkIcon aria-hidden="true" className="size-4 text-brand-cyan" />
          </Link>
        </div>
      </div>
    </section>
  );
}
