"use client";

import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { type TestimonialItem, testimonials } from "@/lib/testimonials";

const BUFFER = 4;
const AUTOPLAY_MS = 5000;

export default function TestimonialsCarousel({
  items = testimonials,
}: {
  items?: readonly TestimonialItem[];
}) {
  const total = items.length;
  const slides =
    total > 0
      ? [...items.slice(-BUFFER), ...items, ...items.slice(0, BUFFER)]
      : [];

  const [trackIndex, setTrackIndex] = useState(BUFFER);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const swipeStartRef = useRef<{ x: number; y: number } | null>(null);

  const activeLogicalIndex = total > 0 ? (((trackIndex - BUFFER) % total) + total) % total : 0;

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPreference = () => setPrefersReducedMotion(query.matches);
    syncPreference();
    query.addEventListener("change", syncPreference);
    return () => query.removeEventListener("change", syncPreference);
  }, []);

  useEffect(() => {
    if (isTransitioning) return;
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => setIsTransitioning(true));
    });
    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, [isTransitioning]);

  const goNext = useCallback(() => {
    if (!total) return;
    setIsTransitioning(true);
    setTrackIndex((current) => (current >= BUFFER + total ? BUFFER + total : current + 1));
  }, [total]);

  const goPrev = useCallback(() => {
    if (!total) return;
    setIsTransitioning(true);
    setTrackIndex((current) => (current <= 1 ? 1 : current - 1));
  }, [total]);

  const goTo = useCallback((index: number) => {
    setIsTransitioning(true);
    setTrackIndex(BUFFER + index);
  }, []);

  useEffect(() => {
    if (total <= 1 || isHovered || isFocused || prefersReducedMotion) return;
    const timer = window.setInterval(goNext, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [total, isHovered, isFocused, prefersReducedMotion, goNext]);

  const handleTransitionEnd = (event: React.TransitionEvent<HTMLUListElement>) => {
    if (event.target !== event.currentTarget || !total) return;
    if (trackIndex >= BUFFER + total) {
      setIsTransitioning(false);
      setTrackIndex(trackIndex - total);
    } else if (trackIndex < BUFFER) {
      setIsTransitioning(false);
      setTrackIndex(trackIndex + total);
    }
  };

  if (!total) return null;

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Client testimonials"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setIsFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsFocused(false);
        }
      }}
      className="relative mt-6 sm:mt-8"
    >
      <div className="relative md:px-14">
        <button
          type="button"
          aria-label="Previous testimonial"
          onClick={goPrev}
          className="absolute top-1/2 left-0 z-30 hidden size-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-[#DCE5F0] bg-white text-brand-navy shadow-[0_4px_14px_-8px_rgb(16_38_61/18%)] hover:border-brand-cyan hover:text-[#007B94] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan motion-safe:transition-colors motion-safe:duration-200 md:inline-grid"
        >
          <ChevronLeft aria-hidden="true" className="size-4" />
        </button>

        <div
          className="touch-pan-y overflow-hidden pt-4 pb-10 lg:pt-5 lg:pb-12"
          onPointerDown={(event) => {
            if (event.pointerType === "mouse") return;
            swipeStartRef.current = { x: event.clientX, y: event.clientY };
          }}
          onPointerUp={(event) => {
            const start = swipeStartRef.current;
            swipeStartRef.current = null;
            if (!start || event.pointerType === "mouse") return;
            const dx = event.clientX - start.x;
            const dy = event.clientY - start.y;
            if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
              if (dx < 0) goNext();
              else goPrev();
            }
          }}
          onPointerCancel={() => {
            swipeStartRef.current = null;
          }}
        >
          <div className="-mx-2 lg:-mx-1">
            <ul
              onTransitionEnd={handleTransitionEnd}
              style={{
                transform: `translateX(calc(-1 * (${trackIndex} - var(--track-offset)) * 100% / var(--visible-cards)))`,
              }}
              className={`flex [--track-offset:0] [--visible-cards:1] sm:[--visible-cards:2] lg:[--track-offset:1] lg:[--visible-cards:3] ${
                isTransitioning
                  ? "motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)]"
                  : "transition-none"
              }`}
            >
              {slides.map((item, slideIdx) => {
                const isInitialVisible = slideIdx >= BUFFER - 1 && slideIdx <= BUFFER + 1;
                const isActive = slideIdx === trackIndex;

                return (
                  <li
                    key={`${item.id}-${slideIdx}`}
                    className={`relative w-[calc(100%/var(--visible-cards))] shrink-0 px-2 lg:px-1 ${
                      isActive ? "z-20" : "z-10"
                    }`}
                    {...(isInitialVisible ? { "data-testimonial-visible": "" } : {})}
                  >
                    <article
                      onClick={() => {
                        if (!isActive) {
                          setIsTransitioning(true);
                          setTrackIndex(slideIdx);
                        }
                      }}
                      className={`flex h-full flex-col rounded-xl border bg-white p-6 text-brand-navy ${
                        isTransitioning
                          ? "motion-safe:transition-[translate,scale,border-color,box-shadow] motion-safe:duration-500 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)]"
                          : "transition-none"
                      } ${
                        isActive
                          ? "border-brand-cyan shadow-[0_14px_30px_-20px_rgb(16_38_61/18%)] lg:translate-y-0 lg:scale-[1.06]"
                          : "cursor-pointer border-[#DCE5F0] shadow-[0_8px_20px_-18px_rgb(16_38_61/12%)] hover:border-brand-cyan/45 lg:translate-y-6 lg:scale-[0.95]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div
                          className="flex items-center gap-1"
                          aria-label={`${item.rating} out of 5 stars`}
                        >
                          {Array.from({ length: item.rating }).map((_, starIdx) => (
                            <Star
                              key={starIdx}
                              aria-hidden="true"
                              className="size-4 fill-brand-cyan text-brand-cyan"
                            />
                          ))}
                        </div>

                        {item.isSample && (
                          <span className="rounded-sm bg-[#EAF3FC] px-2 py-0.5 text-[0.6875rem] font-bold tracking-wide text-[#475569] uppercase">
                            Sample
                          </span>
                        )}
                      </div>

                      <blockquote className="mt-4 flex-1 text-sm leading-relaxed font-medium text-[#334155] sm:text-[0.9375rem]">
                        &ldquo;{item.quote}&rdquo;
                      </blockquote>

                      <footer className="mt-5 flex items-center gap-3.5 border-t border-[#E6EEF6] pt-4">
                        <span
                          aria-hidden="true"
                          className="inline-grid size-10 shrink-0 place-items-center rounded-full border border-[#CCE0F5] bg-[#EAF3FC] text-xs font-extrabold tracking-wide text-brand-navy"
                        >
                          {item.initials}
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-extrabold tracking-[-0.015em] text-brand-navy">
                            {item.name}
                          </p>
                          <p className="truncate text-xs font-medium text-[#64748B]">
                            {item.designation}, {item.company}
                          </p>
                        </div>
                      </footer>
                    </article>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <button
          type="button"
          aria-label="Next testimonial"
          onClick={goNext}
          className="absolute top-1/2 right-0 z-30 hidden size-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-[#DCE5F0] bg-white text-brand-navy shadow-[0_4px_14px_-8px_rgb(16_38_61/18%)] hover:border-brand-cyan hover:text-[#007B94] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan motion-safe:transition-colors motion-safe:duration-200 md:inline-grid"
        >
          <ChevronRight aria-hidden="true" className="size-4" />
        </button>
      </div>

      <div data-testimonials-controls className="mt-1 flex flex-col items-center gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Previous testimonial"
            onClick={goPrev}
            className="inline-grid size-9 cursor-pointer place-items-center rounded-full border border-[#DCE5F0] bg-white text-brand-navy hover:border-brand-cyan hover:text-[#007B94] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan md:hidden"
          >
            <ChevronLeft aria-hidden="true" className="size-4" />
          </button>

          <div className="flex items-center gap-2" role="tablist" aria-label="Choose testimonial">
            {items.map((item, idx) => {
              const isCurrent = idx === activeLogicalIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={`Show testimonial ${idx + 1} of ${total}`}
                  onClick={() => goTo(idx)}
                  className={`h-2 cursor-pointer rounded-full motion-safe:transition-[width,background-color] motion-safe:duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan ${
                    isCurrent
                      ? "w-5 bg-brand-cyan"
                      : "w-2 bg-[#CBDCEB] hover:bg-[#9CB9D4]"
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            aria-label="Next testimonial"
            onClick={goNext}
            className="inline-grid size-9 cursor-pointer place-items-center rounded-full border border-[#DCE5F0] bg-white text-brand-navy hover:border-brand-cyan hover:text-[#007B94] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan md:hidden"
          >
            <ChevronRight aria-hidden="true" className="size-4" />
          </button>
        </div>

        <p className="text-center text-xs font-medium text-[#64748B]">
          Sample reviews shown during development
        </p>
      </div>
    </div>
  );
}
