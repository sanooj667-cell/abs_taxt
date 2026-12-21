import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import AnimatedContent from "./company-intro/AnimatedContent";
import IntroDetailsMotion from "./company-intro/IntroDetailsMotion";
import ScrollFloat from "./company-intro/ScrollFloat";
import SplitText from "./company-intro/SplitText";
import styles from "./CompanyIntro.module.css";

const introduction = {
  label: "WHO WE ARE",
  heading: ["More than accountants.", "Partners in your growth."] as const,
  subheading: "Financial clarity. Confident decisions.",
  paragraphs: [
    "At ABS Tax Innovations, we help individuals and businesses navigate the complexities of accounting and taxation with clarity and confidence.",
    "Our approach combines practical financial insights with personalized solutions, helping businesses focus on what matters most — sustainable growth.",
  ],
};

function ValueIcon({ integrity }: { integrity: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 32 32" width="27" height="27" fill="none" stroke="#10263D" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      {integrity ? (
        <>
          <path d="M16 3 6 7v8c0 6 3.9 10.8 10 14 6.1-3.2 10-8 10-14V7L16 3Z" fill="#DBF3FA" />
          <path d="m11.4 15.6 3.2 3.2 6.3-6.4" stroke="#00ACCD" strokeWidth="2.2" />
        </>
      ) : (
        <>
          <path d="M3 8h4l3 3-3 12-4-1zM29 8h-4l-3 3 3 12 4-1z" fill="#DBF3FA" />
          <path d="m10 12 4-2.7c1.5-1 3.2-.8 4.5.4L22 13m-7.5-2.5-3 4.5a2 2 0 0 0 2.8 2.6l3.1-2.5 6.5 5.6" stroke="#00ACCD" />
          <path d="m7.4 20.7 5.4 5.7a3 3 0 0 0 4.3.1l6.8-5.8M13 22l4.2 4m0-5.2 3.7 3.3" />
        </>
      )}
    </svg>
  );
}

export default function CompanyIntro({ standalone = false }: { standalone?: boolean }) {
  const Subheading = standalone ? "h2" : "h3";
  const LinkIcon = standalone ? ArrowLeft : ArrowUpRight;
  const sectionSpacing = standalone
    ? "min-h-svh px-4 py-6 sm:px-8 lg:px-12"
    : "min-h-[calc(100svh-var(--header-height)-0.75rem)] scroll-mt-[var(--header-height)] px-5 pt-4 pb-4 sm:px-8 md:pt-8 md:pb-8 lg:px-[clamp(2rem,4vw,4rem)]";

  return (
    <section
      id="about"
      aria-labelledby="company-intro-title"
      className={`relative isolate grid items-center overflow-x-clip bg-[#F7FAFF] text-brand-navy ${sectionSpacing}`}
    >
      <div className={`${styles.layout} mx-auto w-full ${standalone ? "max-w-[68rem]" : "max-w-[78rem]"}`}>
        <AnimatedContent className={styles.photo}>
          <Image
            src="/images/company-intro-team.webp"
            alt="Three professionals reviewing financial documents in a sunlit conference room"
            fill
            sizes={`(min-width: 1360px) 570px, (min-width: 768px) 46vw, (min-width: 640px) calc(100vw - 64px), calc(100vw - ${standalone ? "32px" : "40px"})`}
            className="object-cover"
          />
        </AnimatedContent>

        <div className={styles.content}>
          <ScrollFloat text="ABOUT" className={styles.watermark} />
          <header>
            <span aria-hidden="true" className="block h-1 w-12 bg-brand-cyan md:w-14" />
            <span className="sr-only">{introduction.label}</span>
            <SplitText
              tag={standalone ? "h1" : "h2"}
              id="company-intro-title"
              lines={introduction.heading}
              className="mt-2.5 text-[clamp(1.5rem,7.35vw,2.125rem)] leading-[1.08] font-extrabold tracking-[-0.05em] md:mt-4 md:text-[clamp(1.875rem,3.7vw,3.125rem)]"
            />
          </header>

          <IntroDetailsMotion className={styles.details}>
            <Subheading data-intro-detail className="text-[clamp(1.125rem,1rem+0.9vw,1.625rem)] leading-[1.2] font-extrabold tracking-[-0.035em]">
              {introduction.subheading}
            </Subheading>
            {introduction.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                data-intro-detail
                className="mt-2 max-w-[34rem] text-sm leading-[1.45] font-medium text-[#64748B] md:mt-2.5 md:text-[0.9375rem] md:leading-[1.6]"
              >
                {paragraph}
              </p>
            ))}
            <div className={styles.actions}>
              <ul className={styles.values}>
                <li data-intro-detail><ValueIcon integrity /> Integrity &amp; Transparency</li>
                <li data-intro-detail><ValueIcon integrity={false} /> Client-focused Approach</li>
              </ul>
              <Link
                data-intro-detail
                className="inline-flex min-h-11 shrink-0 items-center gap-2.5 rounded-sm bg-brand-navy px-4 text-sm font-bold text-white hover:bg-[#20415F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-navy motion-safe:transition-colors"
                href={standalone ? "/#about" : "/about"}
              >
                {standalone ? "Back to Home" : "Discover Our Story"}
                <LinkIcon aria-hidden="true" className="size-4 text-brand-cyan" />
              </Link>
            </div>
          </IntroDetailsMotion>
        </div>
      </div>
    </section>
  );
}
