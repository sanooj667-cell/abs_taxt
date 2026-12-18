export interface WhyChooseItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  details: string;
}

export const whyChooseItems: readonly WhyChooseItem[] = [
  {
    id: "professional-expertise",
    number: "01",
    title: "Professional Expertise",
    summary: "Dedicated accounting and tax specialists focused on practical clarity.",
    details:
      "We combine disciplined technical accounting with up-to-date regulatory knowledge so every return, report, and financial decision rests on solid ground.",
  },
  {
    id: "personalized-financial-solutions",
    number: "02",
    title: "Personalized Financial Solutions",
    summary: "Advice and workflows shaped around your specific goals and structure.",
    details:
      "Rather than applying generic templates, we tailor bookkeeping, tax planning, and advisory support to fit your business stage or personal circumstances.",
  },
  {
    id: "accuracy-and-compliance",
    number: "03",
    title: "Accuracy & Compliance",
    summary: "Thorough documentation and timely filings you can rely on.",
    details:
      "Every ledger entry, reconciliation, and statutory submission goes through structured checks to reduce errors, avoid surprises, and keep you audit-ready.",
  },
  {
    id: "transparent-communication",
    number: "04",
    title: "Transparent Communication",
    summary: "Straightforward guidance in plain language, with clear expectations.",
    details:
      "We explain your numbers, obligations, and options without unnecessary jargon, keeping you informed at every milestone with clear scopes and timelines.",
  },
  {
    id: "timely-and-reliable-support",
    number: "05",
    title: "Timely & Reliable Support",
    summary: "Responsive day-to-day assistance before deadlines become urgent.",
    details:
      "From routine queries to period-end close and statutory schedules, our team works proactively so you always have dependable support when you need it.",
  },
  {
    id: "growth-focused-approach",
    number: "06",
    title: "Growth-focused Approach",
    summary: "Forward-looking insights that turn financial records into direction.",
    details:
      "Beyond compliance, we help you read cash flow trends, structure operations sensibly, and build a resilient financial foundation for long-term growth.",
  },
];
