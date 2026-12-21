import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { articleDate, readingTime, type EditorialArticle } from "@/lib/editorialInsights";
import styles from "./insights.module.css";

export function ArticleMeta({ article }: { article: EditorialArticle }) {
  return (
    <p className={styles.meta}>
      <time dateTime={article.sampleDate}>{articleDate(article)}</time>
      <span aria-hidden="true">&middot;</span>
      <span>{readingTime(article)} min read</span>
    </p>
  );
}

export default function ArticleCard({ article, featured }: { article: EditorialArticle; featured: boolean }) {
  const layout = featured && article.layout === "featured" ? "featured" : article.layout === "featured" ? "photo" : article.layout;
  return (
    <article className={`${styles.card} ${styles[layout]}`} data-insight-card>
      <Link href={`/insights/${article.slug}`} className={styles.panel}>
        {article.image && (
          <div className={styles.image}>
            <Image
              src={article.image.src} alt={article.image.alt}
              fill
              loading={featured ? "eager" : "lazy"}
              sizes={layout === "featured"
                ? "(min-width: 1360px) 760px, (min-width: 1024px) 58vw, (min-width: 640px) 46vw, 100vw"
                : layout === "split"
                  ? "(min-width: 1024px) 29vw, (min-width: 640px) 46vw, 100vw"
                  : "(min-width: 1360px) 490px, (min-width: 1024px) 40vw, (min-width: 640px) 46vw, 100vw"}
            />
          </div>
        )}
        <div className={styles.cardCopy}>
          <p className={`inner-eyebrow ${styles.category}`}>{article.category}</p>
          <h2>{article.title}</h2>
          <p className={styles.summary}>{article.description}</p>
          <div className={styles.cardBottom}>
            <ArticleMeta article={article} />
            <ArrowUpRight className={styles.arrow} aria-hidden="true" size={22} />
          </div>
        </div>
      </Link>
    </article>
  );
}
