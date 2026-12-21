import { insights } from "./insights";

export const categories = ["All Insights", "Taxation", "Accounting", "Business", "Compliance"] as const;
export type Category = (typeof categories)[number];

type Section = { heading: string; text: string };
export type EditorialArticle = {
  slug: string;
  title: string;
  description: string;
  category: Exclude<Category, "All Insights">;
  sampleDate: string;
  layout: "featured" | "photo" | "split" | "cyan" | "navy" | "paper";
  image?: { src: string; alt: string };
  sections: Section[];
  source: "records" | "finance" | "planning";
};

export const sources = {
  records: { title: "IRS guidance on business recordkeeping", href: "https://www.irs.gov/businesses/small-businesses-self-employed/recordkeeping" },
  finance: { title: "SBA guide to managing business finances", href: "https://www.sba.gov/counseling/manage-your-business/" },
  planning: { title: "SBA guide to lean business planning", href: "https://www.sba.gov/blog/2016/2016-07/5-things-business-owners-do-better-with-lean-business-planning/" },
};

function fromHomepage(index: number) {
  const { slug, title, description, image } = insights[index];
  return { slug, title, description, image: { ...image, src: image.src.replace("/images/", "/images/insights/") } };
}

export const editorialArticles: EditorialArticle[] = [
  {
    ...fromHomepage(0), category: "Taxation", sampleDate: "2026-01-03", layout: "featured", source: "records",
    sections: [
      { heading: "Build a reliable record of the year", text: "Capture transactions as they happen and keep the supporting invoices, receipts and statements together. Note what each expense was for while the details are fresh. A complete record gives your adviser a clearer picture of business activity and makes it easier to trace the figures used in a return." },
      { heading: "Review plans before committing", text: "Bring your sales forecast, expected expenses and planned purchases to your next tax review. Discuss how those changes could affect cash needs and which documents your adviser will need. Set a date to revisit the forecast when the assumptions change." },
    ],
  },
  {
    ...fromHomepage(1), category: "Accounting", sampleDate: "2026-01-02", layout: "photo", source: "finance",
    sections: [
      { heading: "Start with the balance sheet", text: "A balance sheet shows assets, liabilities and equity at a specific date. Read it alongside the income statement, which shows revenue and expenses over a period. Comparing the same reports month to month can help you spot changes that deserve a closer look." },
      { heading: "Ask what changed", text: "Pick the largest movements and connect them to what happened in the business. Growing receivables may point to slower collections or higher sales on credit. Review the underlying invoices to understand which explanation applies." },
    ],
  },
  {
    ...fromHomepage(2), category: "Business", sampleDate: "2026-01-01", layout: "split", source: "planning",
    sections: [
      { heading: "Put timing into the plan", text: "Forecast when customers are likely to pay and when payroll, suppliers and other commitments are due. A sale can contribute to profit before the customer pays, so model cash receipts separately from sales." },
      { heading: "Review the assumptions", text: "Compare the forecast with actual receipts and spending each month. If collections are consistently later than expected, update the forecast before making a new commitment. Share the revised outlook with whoever approves spending." },
    ],
  },
  {
    slug: "build-an-audit-ready-record", title: "Build an audit-ready record", description: "Make it easier to trace every figure to the document that supports it.", category: "Compliance", sampleDate: "2025-12-30", layout: "cyan", source: "records",
    sections: [
      { heading: "Keep evidence with the entry", text: "File sales invoices, purchase receipts and payroll documents consistently. Make each entry easy to locate by date and reference number. Record adjustments alongside a brief explanation and the supporting documentation." },
      { heading: "Check access before you need it", text: "Choose a sample of transactions and ask a teammate to find the source records. Use missing files, broken links or unclear names to improve the filing process. Confirm any applicable retention rules with your adviser." },
    ],
  },
  {
    slug: "make-cash-flow-a-monthly-habit", title: "Make cash flow a monthly habit", description: "A simple review can help you see upcoming payment gaps earlier.", category: "Business", sampleDate: "2025-12-29", layout: "navy", source: "planning",
    sections: [
      { heading: "Map the next few weeks", text: "Start with cash available today. Add the payments you expect to receive and subtract bills as they fall due. Include occasional costs such as equipment servicing so the forecast reflects the timing of actual payments." },
      { heading: "Test a slower collection month", text: "Move a large expected receipt into the following month and see what happens to the projected balance. That exercise gives you time to follow up with customers or review the timing of planned spending." },
    ],
  },
  {
    slug: "close-your-books-with-confidence", title: "Close your books with confidence", description: "Build a repeatable routine for reviewing your month-end figures.", category: "Accounting", sampleDate: "2025-12-28", layout: "paper", source: "finance",
    sections: [
      { heading: "Reconcile the accounts", text: "Compare bank and card statements with the ledger. Investigate duplicate entries, missing transactions and timing differences. Keep a short list of open items with an owner and a follow-up date." },
      { heading: "Review the reports together", text: "Read the income statement and balance sheet after reconciliation. Compare them with the prior month and ask about unexpected changes before sharing the reports with the team." },
    ],
  },
  {
    slug: "organise-your-tax-documents", title: "Organise your tax documents", description: "Give your adviser a clear starting point for the next tax review.", category: "Taxation", sampleDate: "2025-12-27", layout: "paper", source: "records",
    sections: [
      { heading: "Gather the supporting documents", text: "Group invoices, receipts and statements by reporting period. Cross-reference each document to its entry in your bookkeeping system so a reviewer can trace the amounts quickly." },
      { heading: "Keep a list of open questions", text: "Flag unusual receipts, major purchases and transactions with missing paperwork. Bring that list to your tax review so you can resolve uncertainties before preparing the return." },
    ],
  },
];

const dateFormat = new Intl.DateTimeFormat("en", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

export function articleDate(article: EditorialArticle) {
  return dateFormat.format(new Date(article.sampleDate));
}

export function readingTime(article: EditorialArticle) {
  const copy = [article.description, ...article.sections.flatMap(({ heading, text }) => [heading, text])].join(" ");
  return Math.ceil(copy.trim().split(/\s+/).length / 200);
}
