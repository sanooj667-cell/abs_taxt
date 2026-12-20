import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import BackgroundTypography from "@/components/BackgroundTypography";
import TaxInsightsMotion from "@/components/TaxInsightsMotion";
import { getPublishedInsights, insights, type InsightArticle } from "@/lib/insights";

const linkClass =
  "relative inline-flex w-fit items-center gap-1.5 border-b border-brand-navy pb-0.5 text-brand-navy font-extrabold whitespace-nowrap after:absolute after:inset-x-0 after:-bottom-px after:h-px after:origin-left after:scale-x-0 after:bg-brand-cyan group-hover:after:scale-x-100 group-focus-within:after:scale-x-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-navy motion-safe:after:transition-transform motion-safe:after:duration-300";

const arrowClass =
  "size-4 shrink-0 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-focus-within:translate-x-0.5 motion-safe:group-focus-within:-translate-y-0.5";

export default function TaxInsights({
  articles = insights,
  standalone = false,
}: {
  articles?: readonly InsightArticle[];
  standalone?: boolean;
}) {
  const published = getPublishedInsights(articles);
  const visibleArticles = standalone ? published : published.slice(0, 3);

  if (!standalone && !visibleArticles.length) return null;

  return (
    <section
      id="tax-insights"
      aria-labelledby="tax-insights-heading"
      className={`relative isolate scroll-mt-[var(--header-height)] overflow-x-clip bg-[#F7FAFF] px-5 text-brand-navy sm:px-8 lg:px-[clamp(2rem,4vw,4rem)] ${standalone ? "py-10 sm:py-12 lg:py-14" : "border-t border-[#DCE5F0] py-14 sm:py-16 lg:py-20"}`}
    >
      <TaxInsightsMotion>
        <div className="mx-auto max-w-[78rem]">
          <header className="relative isolate [container-type:inline-size]">
            <BackgroundTypography
              text="INSIGHTS"
              containerClassName={standalone
                ? "-top-[clamp(1rem,4vw,1.75rem)]! bottom-auto! items-start justify-end overflow-visible! md:-top-[clamp(2rem,5.8vw,5.25rem)]!"
                : "items-center justify-center overflow-visible!"
              }
              colorClassName="text-[rgb(16_38_61/0.05)]"
              className="text-[clamp(3.5rem,13.4cqw,12.5rem)]"
            />

            {standalone ? (
              <>
                <p
                  data-insights-label
                  className="text-xs font-extrabold tracking-[0.08em] text-brand-cyan uppercase sm:text-sm"
                >
                  Tax Insights
                </p>
                <h1
                  id="tax-insights-heading"
                  className="mt-3 overflow-hidden text-[clamp(1.875rem,4vw,3.125rem)] leading-[1.08] font-extrabold tracking-[-0.05em] sm:mt-4"
                >
                  <span className="block" data-insights-title>
                    Knowledge for better decisions.
                  </span>
                </h1>
              </>
            ) : (
              <>
                <div className="text-center">
                  <span aria-hidden="true" className="mx-auto mb-3 block h-0.5 w-10 bg-brand-cyan" />
                  <h2
                    id="tax-insights-heading"
                    className="overflow-hidden text-[clamp(2rem,4vw,3.125rem)] leading-[1.08] font-extrabold tracking-[-0.05em]"
                  >
                    <span className="block" data-insights-title>
                      Tax <span className="text-brand-cyan">Insights</span>
                    </span>
                  </h2>
                  <p
                    data-insights-label
                    className="mx-auto mt-2.5 max-w-xl text-sm leading-relaxed font-medium text-[#64748B] sm:text-base"
                  >
                    Knowledge for better decisions.
                  </p>
                </div>
                <div className="mt-4 text-center md:absolute md:right-0 md:bottom-0 md:mt-0">
                  <Link
                    href="/tax-insights"
                    data-insights-view-all
                    className={`group text-sm sm:text-base ${linkClass}`}
                  >
                    View All Insights
                    <ArrowUpRight aria-hidden="true" className={arrowClass} />
                  </Link>
                </div>
              </>
            )}
          </header>

          <div className="mt-8 grid grid-cols-1 gap-x-5 gap-y-10 sm:mt-10 sm:grid-cols-2 lg:mt-11 lg:grid-cols-3 lg:gap-x-6">
            {visibleArticles.map((article) => (
              <article key={article.id} data-insight-article className="group flex min-w-0 flex-col">
                <div
                  data-insight-image
                  className="relative aspect-[25/16] w-full overflow-hidden bg-[#E3EBF4]"
                >
                  <Image
                    src={article.image.src}
                    alt={article.image.alt}
                    fill
                    sizes="(min-width: 1280px) 400px, (min-width: 1024px) 32vw, (min-width: 640px) 48vw, 100vw"
                    className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out motion-safe:group-hover:scale-105 motion-safe:group-focus-within:scale-105"
                  />
                </div>
                <p className="mt-4 text-xs font-extrabold tracking-[0.035em] text-brand-cyan uppercase sm:text-sm">
                  {article.category}
                </p>
                <h3 className="mt-2 text-[clamp(1.25rem,1.85vw,1.65rem)] leading-tight font-extrabold tracking-tight group-hover:text-brand-cyan group-focus-within:text-brand-cyan motion-safe:transition-colors motion-safe:duration-300">
                  {article.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed font-medium text-[#64748B] sm:text-base">
                  {article.description}
                </p>
                <div className="mt-auto pt-4 sm:pt-5">
                  <Link
                    href={`/tax-insights/${article.slug}`}
                    prefetch={false}
                    aria-label={`Read the article: ${article.title}`}
                    className={`text-sm sm:text-[0.9375rem] lg:text-base ${linkClass}`}
                  >
                    Read the Article
                    <ArrowUpRight aria-hidden="true" className={arrowClass} />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {standalone && !visibleArticles.length && (
            <p className="mt-6 text-sm font-medium text-[#64748B]">No insights have been published yet.</p>
          )}
        </div>
      </TaxInsightsMotion>
    </section>
  );
}
