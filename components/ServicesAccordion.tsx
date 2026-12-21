"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { ArrowUpRight, Check, ChevronDown } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import ServiceRelayIcon from "@/components/ServiceRelayIcon";
import type { ServiceItem } from "@/lib/services";
import styles from "./ServicesAccordion.module.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const audienceServiceIds: Record<string, string> = {
  "business-owners": "accounting-bookkeeping",
  "individuals-and-families": "taxation-compliance",
  "startups-and-smes": "business-registration",
};

function resolveServiceId(items: readonly ServiceItem[], hash: string) {
  const fragment = hash.slice(1);
  let key: string;

  try {
    key = decodeURIComponent(fragment);
  } catch {
    return undefined;
  }

  const serviceKey = audienceServiceIds[key] ?? key;
  return items.find(({ id, slug }) => id === serviceKey || slug === serviceKey)?.id;
}

type Selection = {
  id: string | null;
  animate: boolean;
};

type ScrollMode = "always" | "reveal";

export default function ServicesAccordion({ items }: { items: readonly ServiceItem[] }) {
  const root = useRef<HTMLDivElement>(null);
  const instanceId = useId();
  const [selection, setSelection] = useState<Selection>({ id: null, animate: false });
  const selectedId = useRef<string | null>(null);
  const timeline = useRef<gsap.core.Timeline | null>(null);
  const pendingScroll = useRef<{ id: string; mode: ScrollMode } | null>(null);
  const scrollFrame = useRef<number | null>(null);

  const scrollToService = useCallback((id: string, mode: ScrollMode) => {
    if (scrollFrame.current !== null) cancelAnimationFrame(scrollFrame.current);

    scrollFrame.current = requestAnimationFrame(() => {
      scrollFrame.current = null;
      if (selectedId.current !== id) return;

      const row = Array.from(root.current?.querySelectorAll<HTMLElement>("[data-service-row]") ?? [])
        .find((element) => element.dataset.serviceRow === id);
      if (!row) return;

      // Closing the previous panel can move a clicked header behind the fixed navbar.
      // Keep its position when it remains visible and reveal it only when necessary.
      const scrollMargin = Number.parseFloat(getComputedStyle(row).scrollMarginTop);
      if (mode === "reveal" && row.getBoundingClientRect().top >= scrollMargin) return;
      row.scrollIntoView({ block: "start", behavior: "instant" });
    });
  }, []);

  const select = useCallback((id: string | null, scroll: ScrollMode | null, animate = true) => {
    pendingScroll.current = scroll && id ? { id, mode: scroll } : null;

    if (scrollFrame.current !== null) {
      cancelAnimationFrame(scrollFrame.current);
      scrollFrame.current = null;
    }

    if (selectedId.current === id) {
      if (scroll && id && !timeline.current) scrollToService(id, scroll);
      return;
    }

    timeline.current?.kill();
    timeline.current = null;

    const shouldAnimate = animate && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const panels = root.current?.querySelectorAll<HTMLElement>("[data-service-panel]");

    // Preserve the visible height and opacity before React changes the expanded state.
    // This also allows a new selection to continue smoothly from an interrupted animation.
    panels?.forEach((panel) => {
      if (shouldAnimate) {
        panel.style.height = `${panel.getBoundingClientRect().height}px`;
        panel.style.opacity = getComputedStyle(panel).opacity;
      } else {
        panel.style.removeProperty("height");
        panel.style.removeProperty("opacity");
      }
    });

    selectedId.current = id;
    setSelection({ id, animate: shouldAnimate });
  }, [scrollToService]);

  useGSAP(() => {
    const panels = Array.from(root.current?.querySelectorAll<HTMLElement>("[data-service-panel]") ?? []);

    function finish() {
      if (selectedId.current !== selection.id) return;

      panels.forEach((panel) => {
        panel.style.removeProperty("height");
        panel.style.removeProperty("opacity");
      });
      timeline.current = null;
      ScrollTrigger.refresh(true);

      const target = pendingScroll.current;
      pendingScroll.current = null;
      if (target) scrollToService(target.id, target.mode);
    }

    if (!selection.animate) {
      finish();
      return;
    }

    const animation = gsap.timeline({
      defaults: { duration: 0.44, ease: "power2.inOut" },
      onComplete: finish,
    });
    timeline.current = animation;

    panels.forEach((panel) => {
      const isOpen = panel.dataset.servicePanel === selection.id;
      const body = panel.firstElementChild;
      const height = isOpen && body instanceof HTMLElement ? body.offsetHeight : 0;

      animation.to(panel, { height, opacity: isOpen ? 1 : 0 }, 0);
    });
  }, { scope: root, dependencies: [selection, scrollToService] });

  useEffect(() => {
    function synchronizeHash(animate = true) {
      const id = resolveServiceId(items, window.location.hash);
      if (id) {
        select(id, "always", animate);
      } else if (!window.location.hash) {
        select(null, null, animate);
      }
    }

    // Next.js can navigate to a same-page fragment with history.pushState, which
    // does not emit hashchange. Recognize those links alongside browser hash events.
    function onSamePageLink(event: MouseEvent) {
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      if (!(event.target instanceof Element)) return;

      const anchor = event.target.closest("a[href]");
      if (
        !(anchor instanceof HTMLAnchorElement) ||
        anchor.hasAttribute("download") ||
        (anchor.target && anchor.target !== "_self")
      ) return;

      const url = new URL(anchor.href);
      if (url.origin !== location.origin || url.pathname !== location.pathname || url.search !== location.search) return;

      const id = resolveServiceId(items, url.hash);
      if (id) select(id, "always");
      else if (!url.hash) select(null, null);
    }

    const onHashChange = () => synchronizeHash();
    const initialFrame = requestAnimationFrame(() => synchronizeHash(false));
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMotionChange = () => {
      if (motion.matches && timeline.current) timeline.current.progress(1);
    };

    window.addEventListener("hashchange", onHashChange);
    window.addEventListener("popstate", onHashChange);
    document.addEventListener("click", onSamePageLink);
    motion.addEventListener("change", onMotionChange);

    return () => {
      cancelAnimationFrame(initialFrame);
      window.removeEventListener("hashchange", onHashChange);
      window.removeEventListener("popstate", onHashChange);
      document.removeEventListener("click", onSamePageLink);
      motion.removeEventListener("change", onMotionChange);
    };
  }, [items, select]);

  // A same-route navigation can replace the catalog props while a panel is
  // animating. Keep the transition alive until completion or actual unmount.
  useEffect(() => () => {
    if (scrollFrame.current !== null) cancelAnimationFrame(scrollFrame.current);
    timeline.current?.kill();
  }, []);

  function toggle(item: ServiceItem) {
    const id = selectedId.current === item.id ? null : item.id;
    const url = new URL(window.location.href);
    url.hash = id ? item.slug : "";

    window.history.replaceState(window.history.state, "", url);
    select(id, id ? "reveal" : null);
  }

  return (
    <div ref={root} className={styles.accordion} data-services-accordion>
      {items.map((item) => {
        const { id, slug, title, description, icon, offerings, sortOrder } = item;
        const isOpen = selection.id === id;
        const triggerId = `${instanceId}-${id}-trigger`;
        const panelId = `${instanceId}-${id}-panel`;

        return (
          <section key={id} id={slug} className={styles.row} data-service-row={id} data-open={isOpen}>
            <h2 className={styles.heading}>
              <button
                type="button"
                id={triggerId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className={styles.trigger}
                onClick={() => toggle(item)}
              >
                <span className={styles.number} aria-hidden="true">
                  {String(sortOrder).padStart(2, "0")}
                </span>
                <ServiceRelayIcon icon={icon} active={isOpen} className={styles.icon} />
                <span className={styles.title}>{title}</span>
                <ChevronDown className={styles.chevron} strokeWidth={1.8} aria-hidden="true" />
              </button>
            </h2>

            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              aria-hidden={!isOpen}
              inert={!isOpen}
              className={styles.panel}
              data-service-panel={id}
              data-open={isOpen}
              onFocusCapture={() => timeline.current?.progress(1)}
            >
              <div className={styles.panelBody}>
                <p className={styles.description}>{description}</p>
                <ul className={styles.offerings} aria-label={`${title} offerings`}>
                  {offerings.map((offering) => (
                    <li key={offering}>
                      <Check aria-hidden="true" strokeWidth={2.5} />
                      <span>{offering}</span>
                    </li>
                  ))}
                </ul>
                <Link className={styles.consultation} href={`/contact?service=${encodeURIComponent(slug)}#enquiry`}>
                  Get Consultation <ArrowUpRight aria-hidden="true" strokeWidth={2} />
                </Link>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
