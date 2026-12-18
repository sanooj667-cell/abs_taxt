export interface TestimonialItem {
  id: string;
  name: string;
  designation: string;
  company: string;
  initials: string;
  rating: number;
  quote: string;
  isSample: true;
}

/**
 * Sample testimonial entries structured for future CMS / Supabase integration.
 * Replace with verified client reviews before production deployment.
 */
export const testimonials: readonly TestimonialItem[] = [
  {
    id: "sample-review-1",
    name: "Arjun Menon",
    designation: "Managing Director",
    company: "Sample Retail Group",
    initials: "AM",
    rating: 5,
    quote:
      "ABS Tax Innovations brought real structure to our monthly bookkeeping and tax filings. Everything is explained clearly and delivered on schedule.",
    isSample: true,
  },
  {
    id: "sample-review-2",
    name: "Priya Nair",
    designation: "Co-Founder",
    company: "Sample Tech Solutions",
    initials: "PN",
    rating: 5,
    quote:
      "Having one responsive team handle our compliance, payroll, and cash flow reporting freed us up to focus on scaling our product.",
    isSample: true,
  },
  {
    id: "sample-review-3",
    name: "David Thomas",
    designation: "Principal",
    company: "Sample BuildCo",
    initials: "DT",
    rating: 5,
    quote:
      "Their practical approach to project cost tracking and statutory compliance gave us full confidence ahead of every financial review.",
    isSample: true,
  },
  {
    id: "sample-review-4",
    name: "Neha Kapoor",
    designation: "Clinic Director",
    company: "Sample Care Clinic",
    initials: "NK",
    rating: 5,
    quote:
      "From day-to-day reconciliations to year-end tax planning, their communication is straightforward, proactive, and dependable.",
    isSample: true,
  },
  {
    id: "sample-review-5",
    name: "Rohan Varma",
    designation: "Operations Head",
    company: "Sample Manufacturing",
    initials: "RV",
    rating: 5,
    quote:
      "They translated complex reporting requirements into clean workflows that our finance and operations teams use every week.",
    isSample: true,
  },
  {
    id: "sample-review-6",
    name: "Meera Krishnan",
    designation: "Owner",
    company: "Sample Hospitality Co.",
    initials: "MK",
    rating: 5,
    quote:
      "Consistent payroll accuracy and clear seasonal planning support have made a measurable difference to how we run our venues.",
    isSample: true,
  },
];
