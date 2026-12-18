export type ServiceIconKey =
  | "accounting"
  | "taxation"
  | "advisory"
  | "payroll"
  | "registration"
  | "audit";

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  description: string;
  icon: ServiceIconKey;
  sortOrder: number;
}

/**
 * Temporary static service catalog structured for future Supabase table mapping.
 */
export const services: readonly ServiceItem[] = [
  {
    id: "accounting-bookkeeping",
    slug: "accounting-bookkeeping",
    title: "Accounting & Bookkeeping",
    description:
      "Accurate day-to-day bookkeeping, financial reporting, and reconciliations to keep your records clear and decision-ready.",
    icon: "accounting",
    sortOrder: 1,
  },
  {
    id: "taxation-compliance",
    slug: "taxation-compliance",
    title: "Taxation & Compliance",
    description:
      "Structured tax preparation, timely filings, and proactive compliance support tailored to your obligations.",
    icon: "taxation",
    sortOrder: 2,
  },
  {
    id: "business-advisory",
    slug: "business-advisory",
    title: "Business Advisory",
    description:
      "Practical budgeting, cash flow planning, and strategic financial insights to support sustainable business growth.",
    icon: "advisory",
    sortOrder: 3,
  },
  {
    id: "payroll-services",
    slug: "payroll-services",
    title: "Payroll Services",
    description:
      "Reliable end-to-end payroll processing, deductions, and statutory reporting handled accurately on schedule.",
    icon: "payroll",
    sortOrder: 4,
  },
  {
    id: "business-registration",
    slug: "business-registration",
    title: "Business Registration",
    description:
      "Guided entity setup, tax registrations, and foundational structuring to launch your business with confidence.",
    icon: "registration",
    sortOrder: 5,
  },
  {
    id: "audit-support",
    slug: "audit-support",
    title: "Audit Support",
    description:
      "Organized documentation, financial review preparation, and responsive support throughout external audits and reviews.",
    icon: "audit",
    sortOrder: 6,
  },
];
