"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import AgentRelay from "@/components/AgentRelay";
import ServiceRelayIcon from "@/components/ServiceRelayIcon";
import type { ServiceItem } from "@/lib/services";

const AUTOPLAY_MS = 4000;

export default function ServiceRelay({ items }: { items: readonly ServiceItem[] }) {
  const root = useRef<HTMLDivElement>(null);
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

  const agents = items.map((item) => ({
    id: item.id,
    name: item.title,
    color: "#00ACCD",
    icon: (
      <ServiceRelayIcon
        icon={item.icon}
        active={item.id === selected.id && canAnimate}
      />
    ),
  }));

  return (
    <div
      ref={root}
      data-relay-root
      data-animate={canAnimate}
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
      <AgentRelay
        agents={agents}
        value={selected.id}
        onChange={setSelectedId}
        label=""
        ariaLabel="Explore our services"
        width="100%"
        rowHeight={52}
        spacing={14}
        duration={1800}
        animateSignal={canAnimate}
        showTasks={false}
        hubIcon={
          <Image
            src="/images/logo.png"
            alt="ABS TAX INNOVATIONS"
            width={1312}
            height={1199}
            sizes="(max-width: 767px) 18vw, (max-width: 1672px) 19vw, 310px"
          />
        }
      />
      <Link
        href={`/services#${selected.slug}`}
        aria-label={`View selected service: ${selected.title}`}
        className="mt-4 inline-flex min-h-11 items-center justify-center gap-2 rounded-sm text-sm font-bold text-[#006C81] hover:text-brand-navy focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan motion-safe:transition-colors sm:text-base"
      >
        View selected service
        <ArrowUpRight aria-hidden="true" className="size-4" strokeWidth={2} />
      </Link>
    </div>
  );
}
