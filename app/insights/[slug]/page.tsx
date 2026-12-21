import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { editorialArticles, sources } from "@/lib/editorialInsights";
import { ArticleMeta } from "../ArticleCard";
import styles from "../insights.module.css";

export function generateStaticParams() {
  return editorialArticles.map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = editorialArticles.find((item) => item.slug === slug);
  if (!article) notFound();
  return { title: `${article.title} | ABS TAX INNOVATIONS`, description: article.description, robots: { index: false } };
}

export default async function InsightArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = editorialArticles.find((item) => item.slug === slug);
  if (!article) notFound();
  const source = sources[article.source];

  return (
    <div className={`inner-container ${styles.detail}`}>
      <Link className={styles.back} href="/insights"><ArrowLeft size={18} aria-hidden="true" /> All Insights</Link>
      <article>
        <header className={styles.detailHeader}>
          <p className={`inner-eyebrow ${styles.category}`}>{article.category}</p>
          <h1 className="hero__title">{article.title}</h1>
          <p className="inner-copy">{article.description}</p>
          <ArticleMeta article={article} />
          <p className={styles.previewNote}>Development preview. Article and publication date are provisional.</p>
        </header>
        {article.image && (
          <div className={`${styles.image} ${styles.detailImage}`}>
            <Image src={article.image.src} alt={article.image.alt} fill loading="eager" sizes="(min-width: 960px) 860px, 95vw" />
          </div>
        )}
        <div className={styles.prose}>
          {article.sections.map(({ heading, text }) => (
            <section key={heading}>
              <h2>{heading}</h2>
              <p className="inner-copy">{text}</p>
            </section>
          ))}
          <p className={styles.reference}><a href={source.href}>{source.title}</a></p>
        </div>
      </article>
    </div>
  );
}
