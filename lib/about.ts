export type AboutValueIconKey =
  | "integrity"
  | "excellence"
  | "commitment"
  | "growth";

export interface CoreValueItem {
  id: string;
  title: string;
  icon: AboutValueIconKey;
  description: string;
}

export const missionVision = [
  {
    id: "mission",
    number: "01",
    title: "Our Mission",
    description:
      "Make accounting and tax easier to understand. We deliver practical, reliable, and personalized financial solutions that help our clients stay compliant, make informed decisions, and grow with confidence.",
  },
  {
    id: "vision",
    number: "02",
    title: "Our Vision",
    description:
      "Give every business the confidence to plan ahead. We aspire to be the financial advisory firm that businesses and families rely on at every stage of growth, recognized for precision, integrity, and dependable long-term counsel.",
  },
] as const;

export const coreValues: readonly CoreValueItem[] = [
  {
    id: "integrity",
    title: "Integrity",
    icon: "integrity",
    description: "Clear standards, honest guidance, and full transparency in every interaction.",
  },
  {
    id: "excellence",
    title: "Excellence",
    icon: "excellence",
    description: "Disciplined attention to accuracy, compliance readiness, and dependable reporting.",
  },
  {
    id: "client-commitment",
    title: "Client Commitment",
    icon: "commitment",
    description: "Responsive, tailored support shaped around the real priorities of your business or family.",
  },
  {
    id: "continuous-growth",
    title: "Continuous Growth",
    icon: "growth",
    description: "Forward-looking planning and evolving financial insights that help you adapt and scale.",
  },
];

export const whyAbsBenefits = [
  "Advice that fits",
  "Clear answers",
  "Ongoing support",
] as const;
