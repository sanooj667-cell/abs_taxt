"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import AgentRelay from "@/components/AgentRelay";
import ServiceRelayIcon from "@/components/ServiceRelayIcon";
import type { ServiceIconKey, ServiceItem } from "@/lib/services";
import styles from "./ServiceRelay.module.css";

const AUTOPLAY_MS = 4000;

const serviceImages: Record<ServiceIconKey, { src: string; alt: string; position?: string }> = {
  accounting: {
    src: "/images/industry-it-tech.jpg",
    alt: "Computer monitors displaying financial charts and reports in an office",
  },
  taxation: {
    src: "/images/who-we-help-families.jpg",
    alt: "A couple reviewing financial paperwork with an adviser",
  },
  advisory: {
    src: "/images/who-we-help-startups.jpg",
    alt: "Business partners discussing a growth forecast on a laptop",
  },
  payroll: {
    src: "/images/who-we-help-business.jpg",
    alt: "Two professionals reviewing business records at a meeting table",
  },
  registration: {
    src: "/images/industry-construction.jpg",
    alt: "Exterior of a modern corporate office building",
  },
  audit: {
    src: "/images/company-intro-placeholder.webp",
    alt: "Two business professionals seated at a table with documents",
    position: "center 36%",
  },
};

export default function ServiceRelay({ items }: { items: readonly ServiceItem[] }) {
  const root = useRef<HTMLDivElement>(null);
  const panelId = useId();
  const titleId = `${panelId}-title`;
  const [selectedId, setSelectedId] = useState<string | undefined>(items[0]?.id);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isInteracting, setIsInteracting] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isPageVisible, setIsPageVisible] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const selectedIndex = Math.max(0, items.findIndex((item) => item.id === selectedId));
  const selected = items[selectedIndex];
  const hasItems = items.length > 0;

  useEffect(() => {
    const element = root.current;
    if (!element) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setPrefersReducedMotion(motion.matches);
    const syncVisibility = () => setIsPageVisible(document.visibilityState === "visible");
    const releasePointer = () => setIsInteracting(false);

    syncMotion();
    syncVisibility();
    motion.addEventListener("change", syncMotion);
    document.addEventListener("visibilitychange", syncVisibility);
    window.addEventListener("pointerup", releasePointer);
    window.addEventListener("pointercancel", releasePointer);
    window.addEventListener("blur", releasePointer);

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.15 },
    );
    observer.observe(element);

    return () => {
      observer.disconnect();
      motion.removeEventListener("change", syncMotion);
      document.removeEventListener("visibilitychange", syncVisibility);
      window.removeEventListener("pointerup", releasePointer);
      window.removeEventListener("pointercancel", releasePointer);
      window.removeEventListener("blur", releasePointer);
    };
  }, [hasItems]);

  const canAnimate = isVisible && isPageVisible && !prefersReducedMotion;
  const canRotate = canAnimate && !isHovered && !isFocused && !isInteracting;

  useEffect(() => {
    if (items.length <= 1 || !canRotate) return;

    const timer = window.setTimeout(() => {
      const next = items[(selectedIndex + 1) % items.length];
      setSelectedId(next.id);
    }, AUTOPLAY_MS);

    return () => window.clearTimeout(timer);
  }, [items, selectedIndex, canRotate]);

  if (!selected) return null;

  const photo = serviceImages[selected.icon];
  const agents = items.map((item) => ({
    id: item.id,
    name: item.title,
    color: "#00ACCD",
    icon: (
      <ServiceRelayIcon
        icon={item.icon}
        active={item.id === selected.id && canAnimate}
        className="size-8 sm:size-9"
      />
    ),
  }));

  return (
    <div
      ref={root}
      data-relay-root
      data-animate={canAnimate}
      className={`mt-10 grid min-w-0 items-center gap-8 sm:mt-12 sm:gap-10 lg:grid-cols-[minmax(0,1.18fr)_minmax(0,1fr)] lg:gap-[clamp(1.75rem,4vw,3.5rem)] ${styles.relay}`}
      onPointerEnter={(event) => {
        if (event.pointerType !== "touch") setIsHovered(true);
      }}
      onPointerLeave={() => setIsHovered(false)}
      onPointerDownCapture={() => setIsInteracting(true)}
      onFocusCapture={() => setIsFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsFocused(false);
      }}
    >
      <div className="mx-auto w-full min-w-0 max-w-[46rem] lg:max-w-none">
        <AgentRelay
          agents={agents}
          value={selected.id}
          onChange={setSelectedId}
          label=""
          ariaLabel="Explore our services"
          controls={panelId}
          width="100%"
          rowHeight={60}
          spacing={8}
          duration={900}
          animateSignal={canAnimate}
          showTasks={false}
          hubIcon={
            <Image
              src="/images/logo.png"
              alt="ABS TAX INNOVATIONS"
              width={1312}
              height={1199}
              sizes="(max-width: 639px) 72px, 180px"
              className="h-auto w-full scale-[1.18] object-contain"
            />
          }
        />
      </div>

      <article
        data-relay-panel
        id={panelId}
        aria-labelledby={titleId}
        aria-live={isFocused || isInteracting ? "polite" : "off"}
        className="mx-auto w-full min-w-0 max-w-[46rem] self-stretch overflow-hidden rounded-[1.125rem] border border-[#DCE5F0] bg-white lg:min-h-[25rem] lg:max-w-none"
      >
        <div key={selected.id} className="flex h-full flex-col">
          <div className="relative h-[clamp(11.25rem,19vw,13rem)] shrink-0 overflow-hidden bg-[#E7EFF7] sm:h-64 lg:h-[clamp(11.25rem,16vw,13.25rem)]">
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(min-width: 1024px) 42vw, (min-width: 768px) 680px, 100vw"
              className={`object-cover ${styles.panelImage}`}
              style={{ objectPosition: photo.position }}
              loading="eager"
            />
          </div>

          <div className="flex min-h-[14rem] flex-1 flex-col items-start px-5 pt-5 pb-4 sm:min-h-[12.5rem] sm:px-7 sm:pt-6 sm:pb-5">
            <h3 id={titleId} className={`text-xl leading-snug font-extrabold tracking-[-0.035em] text-brand-navy sm:text-2xl ${styles.panelTitle}`}>
              {selected.title}
            </h3>
            <p className={`mt-3 max-w-prose text-sm leading-relaxed font-medium text-[#64748B] sm:text-[0.9375rem] ${styles.panelDescription}`}>
              {selected.description}
            </p>
            <Link
              href="/services"
              aria-label={`Learn more about ${selected.title}`}
              className={`group mt-auto inline-flex min-h-11 items-center gap-2 rounded-sm pt-3 text-sm font-bold text-brand-navy hover:text-[#007B94] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan ${styles.panelLink}`}
            >
              Learn More
              <ArrowRight aria-hidden="true" className="size-4 text-brand-cyan motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
}
