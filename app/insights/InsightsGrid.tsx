"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { ArrowDown } from "lucide-react";
import { useRef, useState } from "react";
import { categories, editorialArticles, type Category } from "@/lib/editorialInsights";
import ArticleCard from "./ArticleCard";
import styles from "./insights.module.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const pageSize = 6;

export default function InsightsGrid() {
  const scope = useRef<HTMLDivElement>(null);
  const loadMore = useRef<HTMLButtonElement>(null);
  const nextArticle = useRef<number | null>(null);
  const [category, setCategory] = useState<Category>("All Insights");
  const [limit, setLimit] = useState(pageSize);
  const matching = editorialArticles.filter((article) => category === "All Insights" || article.category === category);
  const visible = matching.slice(0, limit);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.to("[data-insights-watermark]", {
        y: 30,
        ease: "none",
        scrollTrigger: { trigger: "[data-insights-hero]", start: "clamp(top top)", end: "bottom top", scrub: true },
      });
    });
    return () => media.revert();
  }, { scope });

  useGSAP(() => {
    const cards = gsap.utils.toArray<HTMLElement>("[data-insight-card]");
    const firstNew = nextArticle.current;
    nextArticle.current = null;
    if (firstNew !== null) cards[firstNew]?.querySelector("a")?.focus();

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      if (category !== "All Insights" || firstNew !== null) {
        gsap.from(cards.slice(firstNew ?? 0), { opacity: 0.35, y: 10, duration: 0.32, stagger: 0.045, clearProps: "opacity,transform" });
        return;
      }
      ScrollTrigger.batch(cards, {
        start: "top 95%",
        once: true,
        onEnter: (batch) => gsap.fromTo(batch, { opacity: 0.55, y: 14 }, {
          opacity: 1, y: 0, duration: 0.5, stagger: 0.075, overwrite: true, clearProps: "opacity,transform",
        }),
      });
    });
    return () => media.revert();
  }, { scope, dependencies: [category, limit], revertOnUpdate: true });

  return (
    <div ref={scope}>
      <section className={`inner-hero ${styles.hero}`} data-insights-hero aria-labelledby="insights-title">
        <div className={`inner-watermark ${styles.watermark}`} aria-hidden="true">
          <span data-insights-watermark>INSIGHTS</span>
        </div>
        <header className="inner-container">
          <p className="inner-eyebrow">Tax Insights</p>
          <h1 className={`hero__title ${styles.heading}`} id="insights-title">
            Financial clarity starts <span className="hero__line hero__accent">with knowledge.</span>
          </h1>
          <p className="hero__description">Practical perspectives on tax, accounting and business to help you make informed financial decisions.</p>
        </header>
      </section>
      <section className={`inner-container ${styles.collection}`} aria-label="Insight articles">
        <div className={styles.filters} role="group" aria-label="Filter articles by category">
          {categories.map((item) => (
            <button key={item} type="button" aria-pressed={category === item} onClick={() => {
              setCategory(item);
              setLimit(pageSize);
            }}>
              {item}
            </button>
          ))}
        </div>
        <p className={styles.previewNote}>Development preview. Articles and dates are provisional.</p>
        <p role="status" className="sr-only">Showing {visible.length} of {matching.length} articles in {category}.</p>
        <div className={`${styles.grid} ${category === "All Insights" ? styles.bento : ""}`}>
          {visible.map((article, index) => <ArticleCard key={article.slug} article={article} featured={index === 0 && category === "All Insights"} />)}
        </div>
        {visible.length < matching.length && (
          <div className={styles.loadRow}>
            <button ref={loadMore} className={styles.load} type="button" onClick={() => {
              if (document.activeElement === loadMore.current) nextArticle.current = visible.length;
              setLimit(limit + pageSize);
            }}>
              Load More Articles <ArrowDown aria-hidden="true" size={17} />
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
