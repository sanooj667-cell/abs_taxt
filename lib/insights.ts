export type InsightArticle = {
  id: string;
  slug: string;
  category: string;
  title: string;
  description: string;
  image: { src: string; alt: string };
  status: "draft" | "published";
  publishedAt: string | null;
};

/** Static article previews. Sample publication dates establish display order only. */
export const insights: readonly InsightArticle[] = [
  {
    id: "smart-tax-planning-for-businesses",
    slug: "smart-tax-planning-for-businesses",
    category: "Tax Planning",
    title: "Smart tax planning for businesses",
    description: "Practical strategies to reduce your tax burden, improve cash flow and support long-term growth.",
    image: {
      src: "/images/insights-tax-planning.webp",
      alt: "Professional reviewing financial paperwork with a calculator at an office desk",
    },
    status: "published",
    publishedAt: "2026-01-03T00:00:00.000Z",
  },
  {
    id: "understanding-your-business-finances",
    slug: "understanding-your-business-finances",
    category: "Bookkeeping",
    title: "Understanding your business finances",
    description: "A clear look at the key financials every business owner should know, and how to keep them in check.",
    image: {
      src: "/images/insights-bookkeeping.webp",
      alt: "Hands taking bookkeeping notes beside a laptop and calculator",
    },
    status: "published",
    publishedAt: "2026-01-02T00:00:00.000Z",
  },
  {
    id: "building-a-strong-financial-future",
    slug: "building-a-strong-financial-future",
    category: "Business Finance",
    title: "Building a strong financial future",
    description: "How to make confident, tax-smart decisions today that create long-term stability for your business.",
    image: {
      src: "/images/insights-business-finance.webp",
      alt: "Three business professionals discussing financial plans at a conference table",
    },
    status: "published",
    publishedAt: "2026-01-01T00:00:00.000Z",
  },
];

function publishedTimestamp(article: InsightArticle): number {
  const timestamp = Date.parse(article.publishedAt ?? "");
  return Number.isFinite(timestamp) ? timestamp : Number.MIN_SAFE_INTEGER;
}

export function getPublishedInsights(items: readonly InsightArticle[] = insights): InsightArticle[] {
  return items
    .filter((article) => article.status === "published")
    .sort((first, second) => publishedTimestamp(second) - publishedTimestamp(first));
}
